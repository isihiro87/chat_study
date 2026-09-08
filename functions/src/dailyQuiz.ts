import * as functions from 'firebase-functions/v1';
import { selectAndSendQuestion, getLineClient } from './lineWebhook';
import { daysBetweenJst, shouldSkipCronPush } from './userStatus';
import { recordPushDelivery } from './deliveryStats';
import {
  shouldDeliverNow,
  reachesStop,
  unansweredLimit,
} from './deliveryEngagement';
import {
  NEW_USER_PUSH_DAYS,
  PUSH_PAUSE_NOTICE_INTRO,
  getRegisteredAt,
  isPushSuspended,
  isWithinNewUserWindow,
} from './pushSuspension';
import { canPush, notePushSent } from './pushQuota';
import { isPremiumActive } from './premiumAccess';

type ValidHour = 6 | 7 | 16 | 18 | 20;
type UserDocSnap = FirebaseFirestore.QueryDocumentSnapshot;

/**
 * 配信頻度モデル（2026-06 トライアル廃止・満足度優先への転換）:
 *
 * 無料/有料の区別なく全ユーザー共通で、登録（onboardingStartedAt）からの
 * JST 経過日数で自動配信の頻度を切り替える。
 *
 *   - 登録〜オンボ期間（新規7日 / 既存14日）: 毎日1問（手厚いオンボーディング）
 *   - 期間終了後: 週1（月）のみ自動配信
 *     （2026-08-03 に週3〔月水金〕→週2〔月木〕、2026-08-11 に週1〔月〕へ。
 *      いずれも配信枠の節約が理由。ユーザー指示）
 *
 * オンボ期間は登録時期で異なる。2026-06-22 のコスト対策で新規登録者は 7 日に
 * 短縮（ONBOARDING_SHORTEN_CUTOFF 以降）。既存登録者は 14 日のまま据え置き。
 *
 * それ以外の日は「1問解く」ボタン（extra_question / reply）で
 * オンデマンドに取得できる。reply は LINE 通数課金の対象外。
 *
 * ⚠️ 2026-07 の一時停止（`pushSuspension.ts`）:
 *   7月の配信枠がほぼ尽きたため、`PUSH_SUSPENSION_END`（JST 2026-08-01）までは
 *   **登録3日以内のユーザーにしか配信しない**（下の頻度モデルより優先）。
 *   期間を過ぎれば自動的に下記の通常モデルへ戻る。
 *
 * 送信通数（LINE 課金単位）コスト対策:
 *   LINE 公式アカウントの課金は push した通数だけにかかる。確立ユーザー
 *   （15日目以降）の自動配信を週1に絞ることで、スタンダードプラン枠
 *   （30,000通/月）の超過従量（~¥3/通）を抑える。
 */
// 登録から毎日配信する期間（暦日）。送信通数コスト対策で 2026-06-22 に
// 「新規登録者は 7 日」へ短縮した。ただし**既存の登録者は据え置き 14 日**
// （途中で毎日配信が急に減ると体験を損なうため）。判定は per-user で、
// onboardingStartedAt を ONBOARDING_SHORTEN_CUTOFF と比較して切り替える
// （getOnboardingPeriodDays 参照）。
const LEGACY_ONBOARDING_DAYS = 14; // カットオフ前に登録した既存ユーザー
const NEW_ONBOARDING_DAYS = 7; // カットオフ以降に登録した新規ユーザー
// このカットオフ以降に登録（onboardingStartedAt）したユーザーは 7 日、
// それより前の登録者は 14 日。変更デプロイ時刻を JST で固定する。
const ONBOARDING_SHORTEN_CUTOFF = new Date('2026-06-22T15:36:00+09:00');
// 曜日は JST の getUTCDay()（0=日 … 1=月）。
// 週3（月水金=[1,3,5]）→ 週2（月木=[1,4]）→ **週1（月=[1]）**（2026-08-11・枠節約）。
// ⚠️ 週1にすると「前回配信→次回配信」が7日空く。status の active は
// 最終回答から0〜3日なので、自分で「1問解く」をしない人は次の配信日には
// at-risk へ落ちて **dailyQuiz の対象（status=='active'）から外れる**。
// 週1を続けるなら、対象の広げ方（at-risk を含める / しきい値を延ばす）を
// 併せて決めること。詳細は docs/operations/line-message-system.md §2。
const REGULAR_DELIVERY_WEEKDAYS = new Set<number>([1]); // 月のみ
// 1 回の配信枠で selectAndSendQuestion を同時並列実行する最大件数。
// ピークメモリを抑えてメモリ超過クラッシュ（一部ユーザーに未配信）を防ぐため、
// eligibleDocs を本サイズで分割し、チャンク単位で順次処理する（2026-06-25）。
const DELIVERY_CHUNK_SIZE = 20;

/**
 * このユーザーの毎日配信期間（暦日）を返す。
 * - カットオフ以降の登録者 … NEW_ONBOARDING_DAYS（7日）
 * - カットオフ前の登録者 ……… LEGACY_ONBOARDING_DAYS（14日）
 * - 登録日不明（旧スキーマ）… LEGACY_ONBOARDING_DAYS（後段で週1に落ちる）
 */
function getOnboardingPeriodDays(registeredAt: Date | null): number {
  if (registeredAt === null) return LEGACY_ONBOARDING_DAYS;
  return registeredAt.getTime() >= ONBOARDING_SHORTEN_CUTOFF.getTime()
    ? NEW_ONBOARDING_DAYS
    : LEGACY_ONBOARDING_DAYS;
}

/**
 * 毎日配信の最終日（新規=登録7日目 / 既存=14日目）に、その日の1問と一緒に
 * 送る「明日からは週1（月曜）に変わるよ」案内 push。
 *
 * - dailyQuiz が status=active・未ブロック・preferredHour 一致のユーザーを
 *   1 日 1 回だけ処理するため、daysSince===13 のユーザーには 1 回だけ届く。
 * - 念のため `deliveryTransitionNotifiedAt` フラグで二重送信を防ぐ
 *   （cron 手動再実行・暦日計算の端境などの保険）。
 */
async function sendTransitionNotices(
  db: FirebaseFirestore.Firestore,
  FieldValue: typeof import('firebase-admin/firestore').FieldValue,
  cohort: UserDocSnap[]
): Promise<number> {
  if (cohort.length === 0) return 0;
  let sent = 0;
  let client: Awaited<ReturnType<typeof getLineClient>>;
  try {
    client = await getLineClient();
  } catch (error) {
    console.error('[dailyQuiz] transition notice getLineClient failed:', error);
    return 0;
  }

  const text =
    '📅 おしらせ\n' +
    '今日で「毎日配信」は最終日だよ！明日からは週1回（月曜）に1問お届けします。\n\n' +
    '配信がない日も、メニューの「1問解く」を押せばいつでも問題に挑戦できるよ。これからも一緒にコツコツ続けよう！';

  for (const doc of cohort) {
    const data = doc.data();
    const lineUserId =
      typeof data.lineUserId === 'string' ? data.lineUserId : null;
    if (!lineUserId) continue;
    try {
      // ⚠️ 月間 push 上限（30,000通）の関門（ユーザー指示 2026-08-17）。
      if (!(await canPush())) break;
      await client.pushMessage({
        to: lineUserId,
        // 文言で説明するだけでなく、その場で押せる pull 導線（reply 経路・枠ゼロ）を
        // 添えて「配信がない日も自分から解ける」ことを体験させる。
        messages: [
          {
            type: 'text',
            text,
            quickReply: {
              items: [
                {
                  type: 'action',
                  action: {
                    type: 'postback',
                    label: '✏️ 1問解く',
                    data: 'type=extra_question&src=transition_notice',
                    displayText: '1問解く',
                  },
                },
              ],
            },
          },
        ],
      });
      await doc.ref.set(
        { deliveryTransitionNotifiedAt: FieldValue.serverTimestamp() },
        { merge: true }
      );
      await recordPushDelivery('deliveryTransition');
      notePushSent();
      sent++;
    } catch (error) {
      console.error(
        `[dailyQuiz] transition notice push failed uid=${doc.id}:`,
        error
      );
    }
  }
  return sent;
}

/** 現在の JST 曜日（0=日 … 6=土）を返す。 */
function jstWeekday(): number {
  return new Date(Date.now() + 9 * 60 * 60 * 1000).getUTCDay();
}

// 登録日時の取得（onboardingStartedAt 優先 / createdAt フォールバック、どちらも
// 無い旧スキーマは null＝確立ユーザー扱い）は `pushSuspension.getRegisteredAt` に
// 共通化した。配信停止ガードと同じ判定を使うため。

/**
 * 離脱ユーザー除外（2026-08-12 に日数ベース→配信ベースへ置き換え）:
 *
 * 「配信したのに答えなかった連続回数」（`unansweredDeliveries`）がしきい値
 * （オンボ中5回 / 卒業後3回）未満のユーザーにだけ通常配信を送る。
 * しきい値に達した人は `deliveryStoppedAt` が付き、以降は Win-back
 * （`sendWinbackMessages`）が引き取る。
 *
 * `status`（active/at-risk/…）はダッシュボード用に残っているが、
 * **配信対象の判定にはもう使わない**。
 */
async function runDailyQuiz(hour: ValidHour): Promise<void> {
  const startedAt = Date.now();
  console.log(`[dailyQuiz${pad(hour)}] start`);

  const { initializeApp, getApps } = await import('firebase-admin/app');
  const { getFirestore, FieldValue } = await import('firebase-admin/firestore');
  if (getApps().length === 0) {
    initializeApp();
  }
  const db = getFirestore();

  // ⚠️ 2026-08-12: `status=='active'` の条件を**外した**。
  // 離脱判定は日数（status）ではなく「配信して答えなかった連続回数」
  // （`unansweredDeliveries`）で行う（deliveryEngagement.ts）。
  // 範囲クエリ（unansweredDeliveries < N）は使わない — フィールド未定義の
  // ドキュメントがヒットせず、新規ユーザーが**無言で配信対象から漏れる**ため。
  // その代わりこの時刻を選んだ全員を読み、メモリ側で絞る（read は増えるが、
  // 実測で1日あたり +約2,800 read＝月$0.05未満。無言の配信漏れより安い）。
  const snap = await db
    .collection('users')
    .where('preferredHour', '==', hour)
    .get();

  if (snap.empty) {
    console.log(`[dailyQuiz${pad(hour)}] no eligible users`);
    return;
  }

  // 公式 LINE をブロック中 (blocked === true) と、ユーザー自身が配信を一時停止中
  // (deliveryPaused === true、設定メニューの「配信をおやすみ」) のユーザーは除外する。
  // Firestore の where("blocked", "!=", true) はフィールド未定義のドキュメントを
  // 除外してしまうため、クエリには入れずアプリ側で filter する。
  // 移行案内（transitionCohort）もこのフィルタの下流なので停止中には送られない。
  const notBlocked = snap.docs.filter((d) => !shouldSkipCronPush(d.data()));
  const pausedSkipped = snap.docs.filter(
    (d) => d.data().blocked !== true && d.data().deliveryPaused === true
  ).length;
  const blockedSkipped = snap.size - notBlocked.length - pausedSkipped;

  // 配信頻度モデル（getOnboardingPeriodDays / REGULAR_DELIVERY_WEEKDAYS 参照）:
  // オンボーディング期間中（新規7日 / 既存14日）のユーザーは曜日を問わず毎日
  // 配信。期間を過ぎたユーザーは月曜のみ配信し、それ以外の曜日はスキップ。
  // user doc は既に取得済みのため追加 read は発生しない。
  const now = new Date();
  const isRegularDeliveryDay = REGULAR_DELIVERY_WEEKDAYS.has(jstWeekday());
  // 2026-07 配信枠ひっ迫による push 一時停止（pushSuspension.ts 参照）。
  // 停止中は「登録3日以内」のユーザーだけに配信し、それ以外は全員スキップする。
  const suspended = isPushSuspended(now);
  let scheduleSkipped = 0;
  // プレミアムだから毎日届いた人数（無料は週1）。超過ぶんの目安になる。
  let premiumDaily = 0;
  let suspendedSkipped = 0;
  // 連続無回答でもう自動配信を止めている人（＝Win-back の担当）。
  let unansweredSkipped = 0;
  // 今回の配信でしきい値に到達した人（＝今日から配信を止める）。
  let stoppedNow = 0;
  // 毎日配信の最終日（daysSince===13）かつ未通知のユーザー。今日の1問のあとに
  // 「明日から週1」案内を 1 回送る。停止中は週1配信自体が止まっているので集めない。
  const transitionCohort: UserDocSnap[] = [];
  // 停止中の新規ユーザーの最終配信日に、その日の1問カードへ「配信はいったん
  // おやすみ・1問解くで続けられる」案内を埋め込む（別メッセージにすると通数が
  // 増えるため、intro としてカードに同梱して 1 通に収める）。
  const pauseNoticeUids = new Set<string>();
  const suspendedTomorrow =
    suspended && isPushSuspended(new Date(now.getTime() + 24 * 60 * 60 * 1000));
  const eligibleDocs = notBlocked.filter((d) => {
    const data = d.data();
    const registeredAt = getRegisteredAt(data);
    // 毎日配信期間は登録時期で異なる（新規7日 / 既存14日）。
    const periodDays = getOnboardingPeriodDays(registeredAt);
    // 毎日配信の最終日（daysSince は 0 始まり＝登録当日0なので period-1）。
    const lastOnboardingDay = periodDays - 1;
    // 登録日不明（旧スキーマ）は確立ユーザー扱い（= 週1）。
    const daysSince =
      registeredAt === null ? periodDays : daysBetweenJst(registeredAt, now);

    if (suspended) {
      if (!isWithinNewUserWindow(registeredAt, now)) {
        suspendedSkipped++;
        return false;
      }
      // 明日から配信が途切れる新規ユーザーにだけ、今日の1問に案内を添える。
      if (daysSince === NEW_USER_PUSH_DAYS && suspendedTomorrow) {
        pauseNoticeUids.add(d.id);
      }
      return true;
    }

    // 曜日の前に「連続で無視されていないか」を見る。オンボ中は寛容（5回）、
    // 卒業後は3回。ここで落ちた人には Win-back 側が引き取る。
    const onboarding = daysSince < periodDays;
    if (!shouldDeliverNow(data.unansweredDeliveries, onboarding)) {
      unansweredSkipped++;
      return false;
    }

    if (
      daysSince === lastOnboardingDay &&
      data.deliveryTransitionNotifiedAt === undefined
    ) {
      transitionCohort.push(d);
    }
    // オンボーディング期間中（新規7日 / 既存14日）は毎日配信。
    if (onboarding) return true;
    // ⚠️ **プレミアム会員は毎日配信**（2026-08-17・有料の主役の1つ）。
    //    無料は週1（月曜）のまま。1人あたり月30通で、超過しても約¥90なので
    //    月額で十分回収できる（`pushQuota.canPush` でも上限の対象外にしている）。
    //    判定は取得済みの user doc だけ＝**追加 read ゼロ**。
    if (isPremiumActive(data, now.getTime())) {
      premiumDaily++;
      return true;
    }
    // 無料の確立ユーザーは月曜のみ。
    if (isRegularDeliveryDay) return true;
    scheduleSkipped++;
    return false;
  });

  // ピークメモリ対策（2026-06-25）: 全 eligibleDocs を一度に Promise.allSettled
  // で並列処理すると、人数の多い枠（朝6/7時で 90〜120 人）で
  // selectAndSendQuestion が読む questions / 画像つき問題データが同時にメモリへ
  // 載り、256→512MB に増やしてもピークが膨らむ。CHUNK_SIZE 件ずつ順次処理して
  // 並列度を抑え、メモリ超過クラッシュ（一部ユーザーに未配信）を防ぐ。
  const dailyQuizClient = await getLineClient();
  const results: PromiseSettledResult<unknown>[] = [];
  for (let i = 0; i < eligibleDocs.length; i += DELIVERY_CHUNK_SIZE) {
    const chunk = eligibleDocs.slice(i, i + DELIVERY_CHUNK_SIZE);
    const chunkResults = await Promise.allSettled(
      chunk.map((doc) => {
        // 「配信して答えなかった連続回数」を進める。回答時に 0 へ戻る
        // （onAnswerCreated）。cron の配信だけを数える＝「1問解く」で自分から
        // 取った問題は対象外。selectAndSendQuestion の既存 write に相乗りさせる
        // ので **追加 write は発生しない**。
        // increment() だと到達判定ができないため、読み込み済みの値から次を作る。
        const data = doc.data();
        const registeredAt = getRegisteredAt(data);
        const onboarding =
          registeredAt !== null &&
          daysBetweenJst(registeredAt, now) <
            getOnboardingPeriodDays(registeredAt);
        const current =
          typeof data.unansweredDeliveries === 'number'
            ? data.unansweredDeliveries
            : 0;
        const next = current + 1;
        const stopping =
          reachesStop(next, onboarding) && !data.deliveryStoppedAt;
        if (stopping) stoppedNow++;
        return selectAndSendQuestion(dailyQuizClient, doc.id, {
          ...(pauseNoticeUids.has(doc.id)
            ? { introText: PUSH_PAUSE_NOTICE_INTRO }
            : {}),
          extraUserFields: {
            unansweredDeliveries: next,
            // しきい値に達した瞬間だけ記録する。Win-back はここを起点に送る。
            ...(stopping
              ? { deliveryStoppedAt: FieldValue.serverTimestamp() }
              : {}),
          },
        });
      })
    );
    results.push(...chunkResults);
  }

  // 今日の1問を送ったあとに「明日から週1」案内を送る。
  const transitionSent = await sendTransitionNotices(
    db,
    FieldValue,
    transitionCohort
  );

  let success = 0;
  let failed = 0;
  for (const r of results) {
    if (r.status === 'fulfilled') success++;
    else failed++;
  }
  const elapsed = Date.now() - startedAt;
  console.log(
    `[dailyQuiz${pad(hour)}] done users=${eligibleDocs.length} success=${success} ` +
      `failed=${failed} blockedSkipped=${blockedSkipped} pausedSkipped=${pausedSkipped} ` +
      `scheduleSkipped=${scheduleSkipped} premiumDaily=${premiumDaily} suspended=${suspended} ` +
      `suspendedSkipped=${suspendedSkipped} pauseNoticeSent=${pauseNoticeUids.size} ` +
      `transitionSent=${transitionSent} regularDeliveryDay=${isRegularDeliveryDay} ` +
      // 配信ベース判定の監視用: read した総数 / 連続無回答で除外した数 /
      // 今日しきい値に到達して配信を止めた数。
      `read=${snap.size} unansweredSkipped=${unansweredSkipped} ` +
      `stoppedNow=${stoppedNow} limit=${unansweredLimit(false)}/${unansweredLimit(true)} ` +
      `elapsed=${elapsed}ms`
  );
}

function pad(hour: number): string {
  return hour.toString().padStart(2, '0');
}

export const dailyQuiz06 = functions
  .region('asia-northeast1')
  // メモリ超過クラッシュ対策（2026-06-25）: デフォルト 256MiB では人数の多い枠で
  // selectAndSendQuestion の並列処理がメモリを超過し途中クラッシュ＝一部ユーザー
  // 未配信になっていた。512MB へ引き上げ（DELIVERY_CHUNK_SIZE の逐次化と併用）。
  .runWith({ memory: '512MB' })
  .pubsub.schedule('0 6 * * *')
  .timeZone('Asia/Tokyo')
  .onRun(() => runDailyQuiz(6));

export const dailyQuiz07 = functions
  .region('asia-northeast1')
  // メモリ超過クラッシュ対策（2026-06-25）: デフォルト 256MiB では人数の多い枠で
  // selectAndSendQuestion の並列処理がメモリを超過し途中クラッシュ＝一部ユーザー
  // 未配信になっていた。512MB へ引き上げ（DELIVERY_CHUNK_SIZE の逐次化と併用）。
  .runWith({ memory: '512MB' })
  .pubsub.schedule('0 7 * * *')
  .timeZone('Asia/Tokyo')
  .onRun(() => runDailyQuiz(7));

export const dailyQuiz16 = functions
  .region('asia-northeast1')
  // メモリ超過クラッシュ対策（2026-06-25）: デフォルト 256MiB では人数の多い枠で
  // selectAndSendQuestion の並列処理がメモリを超過し途中クラッシュ＝一部ユーザー
  // 未配信になっていた。512MB へ引き上げ（DELIVERY_CHUNK_SIZE の逐次化と併用）。
  .runWith({ memory: '512MB' })
  .pubsub.schedule('0 16 * * *')
  .timeZone('Asia/Tokyo')
  .onRun(() => runDailyQuiz(16));

export const dailyQuiz18 = functions
  .region('asia-northeast1')
  // メモリ超過クラッシュ対策（2026-06-25）: デフォルト 256MiB では人数の多い枠で
  // selectAndSendQuestion の並列処理がメモリを超過し途中クラッシュ＝一部ユーザー
  // 未配信になっていた。512MB へ引き上げ（DELIVERY_CHUNK_SIZE の逐次化と併用）。
  .runWith({ memory: '512MB' })
  .pubsub.schedule('0 18 * * *')
  .timeZone('Asia/Tokyo')
  .onRun(() => runDailyQuiz(18));

export const dailyQuiz20 = functions
  .region('asia-northeast1')
  // メモリ超過クラッシュ対策（2026-06-25）: デフォルト 256MiB では人数の多い枠で
  // selectAndSendQuestion の並列処理がメモリを超過し途中クラッシュ＝一部ユーザー
  // 未配信になっていた。512MB へ引き上げ（DELIVERY_CHUNK_SIZE の逐次化と併用）。
  .runWith({ memory: '512MB' })
  .pubsub.schedule('0 20 * * *')
  .timeZone('Asia/Tokyo')
  .onRun(() => runDailyQuiz(20));
