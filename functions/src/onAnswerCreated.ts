import * as functions from 'firebase-functions/v1';

import {
  getJstDateString,
  nextStreakState,
  type StreakState,
} from './streakState';
import {
  buildPremiumNudgeFlexMessage,
  buildNextStepGuideFlex,
  buildScopeSetupNudgeFlexMessage,
  buildTrialStartedFlexMessage,
  getLineClient,
  getUserPlan,
  isPremiumEligibleGrade,
  pickScopeNudgeVariant,
  type PremiumNudgeReason,
} from './lineWebhook';
import { appendAiEvent } from './aiLearningContextCore';
import { linkRichMenuForUser } from './lineRichMenu';
import { recordPushDelivery } from './deliveryStats';
import { logServerFunnelEvent } from './funnelEvent';
import { computeTrialEndJst } from './trialDuration';
import { evaluateTsudumonAccess } from './tsudumonCore';
import {
  getRegisteredAt,
  shouldSuppressPushForRegisteredAt,
} from './pushSuspension';
import {
  buildTsudumonIntroNudgeText,
  shouldCountForOneOnOneTotal,
  shouldSendOneOnOneNudges,
  shouldSendTsudumonIntroNudge,
  type TsudumonIntroNudgeContext,
} from './onAnswerCreatedCore';
import { canPush, notePushSent } from './pushQuota';

// messageVariations.ts の DAY_STREAK_MILESTONES（3/7/14/30/100）と揃える
const STREAK_MILESTONES = [3, 7, 14, 30, 100] as const;
const VOLUME_MILESTONES = [10, 30, 100] as const;
const PREMIUM_NUDGE_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;
/**
 * 2026-06 トライアル廃止・課金導線停止フラグ。
 * false の間は自動トライアル開放・プレミアム nudge・trial 中の「じっくり学ぶ」
 * 60 秒遅延 push をすべて止める（本体ロジックは dormant 残置）。再開時は true に。
 * 型を boolean にして「常に return で本体が到達不能」と型解析されないようにしている
 * （到達不能だと本体の型ナローイングが失われビルドエラーになるため）。
 */
const TRIAL_FLOW_ENABLED: boolean = false;
/**
 * first_answer のトライアル案内 flex を push するまでの遅延 (ms)。
 * かつては 60 秒の間を置いていたが、ファネル分析（2026-05-25）で
 * 解説直後の即送信のほうが apply 到達率を稼ぎやすいと判断し 0 に変更。
 * 将来また遅延を入れたくなったらこの定数だけ戻せばよい。
 */
const FIRST_ANSWER_NUDGE_DELAY_MS = 0;
/**
 * テスト範囲未設定ユーザーへの「範囲を設定しよう」nudge を送る最大回数。
 * 設定すると以降は送られないが、ずっと未設定のままでもしつこくならないよう
 * 最初の数回で打ち切る。実際の送信タイミングは SCOPE_SETUP_NUDGE_MILESTONES
 * （累計回答数）で間隔をあける。
 */
const SCOPE_SETUP_NUDGE_MAX = 2;
/**
 * テスト範囲未設定 nudge を送る「累計回答数」の節目。
 *
 * 2026-07 見直し（計測分解の結果を反映）:
 *   - 旧 1/5/10問目・最大3回。計測で「3回全部受けて未設定=248人」＝3回目はほぼ
 *     効かず"ナッジ疲れ"と判明。→ 2回（3問目・8問目）に削減し、しつこさを回避。
 *   - 1問目はオンボ直後で多くが既に inline 設定済み＝送っても無駄打ちになりやすい。
 *     少し数をこなして「範囲外の問題」を体感し始める 3問目に後ろ倒し。
 *   - なお「まだ習ってない」タップ（handleNotLearnedApplyPostback）が痛点での
 *     範囲設定代行として別途機能しているため、push ナッジは最小限でよい。
 */
const SCOPE_SETUP_NUDGE_MILESTONES = [3, 8] as const;

/**
 * 「今回の回答で新たに到達したか」を判定する。
 * `prev < target && next === target` のときだけ true。
 * streak/totalAnswered の各 milestone をひとつだけ拾う想定。
 */
function detectNewlyReachedMilestone(
  prev: number,
  next: number,
  milestones: ReadonlyArray<number>
): number | null {
  for (const target of milestones) {
    if (prev < target && next === target) return target;
  }
  return null;
}

interface NudgeContext {
  uid: string;
  lineUserId: string;
  prevTotalAnswered: number;
  nextTotalAnswered: number;
  prevStreakCurrent: number;
  nextStreakCurrent: number;
  userPlan: 'free' | 'premium';
  lastPremiumNudgeAtMs: number | null;
  /**
   * first_answer flex を既に送信したかどうか。送信済みなら null 以外。
   * Firestore トリガは at-least-once 配信のため、`prevTotalAnswered === 0`
   * の判定だけでは同じ first_answer flex が重複送信される可能性がある。
   * このフラグで生涯 1 回限りを保証する。
   */
  firstAnswerNudgeSentAtMs: number | null;
  /** 公式 LINE をブロック中なら nudge / 自動トライアル push をスキップする */
  blocked: boolean;
  /** testScope.topics が 1 件以上設定済みなら true（範囲設定 nudge の停止条件） */
  hasTestScope: boolean;
  /** これまでに範囲設定 nudge を送った回数（SCOPE_SETUP_NUDGE_MAX で打ち切り） */
  scopeSetupNudgeCount: number;
  /**
   * answers.source（'workbook' ならつづもん経由）。一問一答固有のナッジは
   * source:'workbook' のとき送らない（shouldSendOneOnOneNudges 参照）。
   */
  source: string | null;
}

/**
 * 体験中ユーザーの「追加で解く」初回フォロー用コンテキスト。
 * - planSource === 'trial' のプレミアム会員のみ対象
 * - `firstExtraQuestionAt` (追加で解くを押した時刻) がセット済みで、
 *   `firstExtraFollowupSentAt` がまだセットされていなければ送信する
 * - 1問目を回答 → 即「じっくり学ぶ」案内 → 60秒後に「ずっと月¥680」案内
 */
interface FirstExtraFollowupContext {
  uid: string;
  lineUserId: string;
  userPlan: 'free' | 'premium';
  planSource: string;
  firstExtraQuestionAtMs: number | null;
  firstExtraFollowupSentAtMs: number | null;
  /** 公式 LINE をブロック中なら firstExtraFollowup の 2 通連続 push をスキップする */
  blocked: boolean;
  /** answers.source（'workbook' ならつづもん経由）。一問一答固有のため workbook では送らない。 */
  source: string | null;
}

type AutoTrialOutcome = 'started' | 'skipped' | 'failed';

/**
 * 1問目回答時に 7 日間の trial を自動開放する。
 *
 * onPremiumApplicationCreated と同じ書き込み内容で、申込フォームを
 * 通らずに同等の体験を提供する。
 * - lineUserId 不在 / 既プレミアム / trial 使用済み / 学年未登録 → 'skipped'
 *   （呼び出し側で従来の first_answer nudge flex を fallback として送る）
 * - LINE リッチメニュー切替 or Firestore 書き込み失敗 → 'failed'
 * - 成功 → 'started'（呼び出し側で trial 開始 flex を push）
 */
async function maybeAutoStartTrial(
  ctx: NudgeContext
): Promise<AutoTrialOutcome> {
  if (!ctx.lineUserId) return 'skipped';

  const { initializeApp, getApps } = await import('firebase-admin/app');
  const { getFirestore, FieldValue, Timestamp } =
    await import('firebase-admin/firestore');
  if (getApps().length === 0) initializeApp();
  const db = getFirestore();

  // NudgeContext は handleAnswer 直後のスナップショットなので、
  // 直近の plan 更新（並列 trigger 等）を取りこぼさないよう最新値を読み直す。
  const userSnap = await db.doc(`users/${ctx.uid}`).get();
  const userData = userSnap.data();
  const currentPlan = getUserPlan(userData);
  const currentPlanSource =
    typeof userData?.planSource === 'string' ? userData.planSource : null;
  const grade =
    typeof userData?.grade === 'string' ? userData.grade : undefined;

  // 既プレミアム（trial 中含む）→ 二重開放しない
  if (currentPlan === 'premium') return 'skipped';

  // trial 使用済み → 再開放しない
  const hasUsedTrial =
    currentPlanSource === 'trial' ||
    currentPlanSource === 'trial_expired' ||
    userData?.trialStartedAt !== undefined;
  if (hasUsedTrial) return 'skipped';

  // 学年未登録 → 対応コンテンツが特定できないため trial 対象外
  if (!isPremiumEligibleGrade(grade)) return 'skipped';

  const trialEnd = computeTrialEndJst(new Date());

  // 既存 onPremiumApplicationCreated と同じく、リッチメニュー切替失敗時は
  // trial 開放を中止する（メニューが free のまま機能だけ premium になる不整合を避ける）。
  // LINE_RICHMENU_TRIAL_ID 未設定なら lineRichMenu 側で premium ID にフォールバックする。
  try {
    await linkRichMenuForUser(ctx.lineUserId, 'trial');
  } catch (error) {
    console.error(
      `[onAnswerCreated] auto trial richmenu link failed uid=${ctx.uid}:`,
      error
    );
    return 'failed';
  }

  try {
    await db.doc(`users/${ctx.uid}`).set(
      {
        plan: 'premium',
        premiumUntil: Timestamp.fromDate(trialEnd),
        richMenuType: 'trial',
        planSource: 'trial',
        trialStartedAt: FieldValue.serverTimestamp(),
        priceLockExpiresAt: Timestamp.fromDate(trialEnd),
        lockedMonthlyPrice: 680,
        lastRichMenuUpdatedAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );
  } catch (error) {
    console.error(
      `[onAnswerCreated] auto trial firestore write failed uid=${ctx.uid}:`,
      error
    );
    return 'failed';
  }

  await logServerFunnelEvent('trial_started', ctx.uid, {
    source: 'auto_first_answer',
  });
  console.log(
    `[onAnswerCreated] auto trial started uid=${ctx.uid} until=${trialEnd.toISOString()}`
  );
  return 'started';
}

async function maybeSendPremiumNudge(ctx: NudgeContext): Promise<void> {
  // つづもん経由（source:'workbook'）の回答には一問一答固有のナッジを送らない
  // （つづもんユーザーに一問一答の文言が届くのを防ぐ）。
  if (!shouldSendOneOnOneNudges(ctx.source)) return;
  // 2026-06 トライアル廃止・課金導線停止: 自動トライアル開放（maybeAutoStartTrial）
  // とプレミアム nudge はいったん全停止（TRIAL_FLOW_ENABLED 参照）。
  if (!TRIAL_FLOW_ENABLED) return;
  if (ctx.userPlan === 'premium') return;
  if (!ctx.lineUserId) return;
  // 公式 LINE をブロック中のユーザーには nudge を送らない。
  // 自動トライアル開放（maybeAutoStartTrial）もここを通って初めて発動するため
  // 同時に止まる。
  if (ctx.blocked) {
    console.log(
      `[onAnswerCreated] skip premium nudge / auto trial: blocked uid=${ctx.uid}`
    );
    return;
  }

  // 初めての1問を解いた直後だけ、cooldown を無視して
  // 「無料でできること」と「ワンタップで7日間無料」案内を1回送る。
  // それ以降は通常の milestone cooldown 制御に従う。
  const isFirstAnswer =
    ctx.prevTotalAnswered === 0 && ctx.nextTotalAnswered === 1;

  // first_answer は生涯 1 回限り。Firestore トリガの at-least-once 配信や
  // テスト時の並列実行で重複送信される問題を防ぐ。
  if (isFirstAnswer && ctx.firstAnswerNudgeSentAtMs !== null) {
    console.log(
      `[onAnswerCreated] skip first_answer nudge uid=${ctx.uid} ` +
        `(already sent at ${new Date(ctx.firstAnswerNudgeSentAtMs).toISOString()})`
    );
    return;
  }

  if (!isFirstAnswer && ctx.lastPremiumNudgeAtMs !== null) {
    const elapsed = Date.now() - ctx.lastPremiumNudgeAtMs;
    if (elapsed < PREMIUM_NUDGE_COOLDOWN_MS) {
      return;
    }
  }

  let reason: PremiumNudgeReason;
  // 送信するメッセージ。1問目回答時の trial 自動開放成功時のみ
  // buildTrialStartedFlexMessage（bubble size="mega"）を使う。
  // それ以外は buildPremiumNudgeFlexMessage（bubble size="kilo"）。
  let flex:
    | ReturnType<typeof buildPremiumNudgeFlexMessage>
    | ReturnType<typeof buildTrialStartedFlexMessage>;

  if (isFirstAnswer) {
    reason = 'first_answer';
    // 1問目回答時は trial 自動開放を試みる（学年登録済み・trial 未使用なら開放成功）。
    // 成功時: 「trial 開始」flex を push。
    // 失敗・スキップ時: 従来の first_answer nudge flex を fallback として push。
    const autoTrialOutcome = await maybeAutoStartTrial(ctx);
    if (autoTrialOutcome === 'started') {
      flex = buildTrialStartedFlexMessage();
    } else {
      flex = buildPremiumNudgeFlexMessage(reason);
    }
  } else {
    // streak を優先（継続行動への報酬感のほうが効きやすい想定）
    const streakHit = detectNewlyReachedMilestone(
      ctx.prevStreakCurrent,
      ctx.nextStreakCurrent,
      STREAK_MILESTONES
    );
    const volumeHit = streakHit
      ? null
      : detectNewlyReachedMilestone(
          ctx.prevTotalAnswered,
          ctx.nextTotalAnswered,
          VOLUME_MILESTONES
        );

    if (streakHit === null && volumeHit === null) return;
    reason = streakHit ? 'streak_milestone' : 'volume_milestone';
    flex = buildPremiumNudgeFlexMessage(reason);
  }

  // first_answer は基本的に即時 push（FIRST_ANSWER_NUDGE_DELAY_MS=0）。
  // 将来また遅延を入れたい場合に備え、定数 > 0 のときだけ wait する形を残す。
  if (reason === 'first_answer' && FIRST_ANSWER_NUDGE_DELAY_MS > 0) {
    await new Promise((resolve) =>
      setTimeout(resolve, FIRST_ANSWER_NUDGE_DELAY_MS)
    );
  }

  let pushed = false;
  try {
    const client = await getLineClient();
    // ⚠️ 月間 push 上限（30,000通）の関門（ユーザー指示 2026-08-17）。
    if (!(await canPush())) return;
    await client.pushMessage({
      to: ctx.lineUserId,
      messages: [flex],
    });
    pushed = true;
    console.log(
      `[onAnswerCreated] premium nudge sent uid=${ctx.uid} reason=${reason} ` +
        `streak=${ctx.nextStreakCurrent} total=${ctx.nextTotalAnswered}`
    );
  } catch (error) {
    console.error('[onAnswerCreated] premium nudge push failed:', error);
  }

  if (!pushed) return;

  await recordPushDelivery('premiumNudge');
  notePushSent();

  try {
    const { initializeApp, getApps } = await import('firebase-admin/app');
    const { getFirestore, FieldValue } =
      await import('firebase-admin/firestore');
    if (getApps().length === 0) {
      initializeApp();
    }
    const db = getFirestore();
    const updates: Record<string, unknown> = {
      lastPremiumNudgeAt: FieldValue.serverTimestamp(),
    };
    // first_answer は生涯 1 回限りなので専用フィールドにも記録
    if (reason === 'first_answer') {
      updates.firstAnswerNudgeSentAt = FieldValue.serverTimestamp();
    }
    await db.doc(`users/${ctx.uid}`).set(updates, { merge: true });
  } catch (error) {
    console.error(
      '[onAnswerCreated] lastPremiumNudgeAt update failed (next milestone retry):',
      error
    );
  }
}

/**
 * テスト範囲が未設定のユーザーへ、回答直後に「範囲を設定しよう」nudge を送る。
 * - testScope 設定済み → 送らない（設定したら自動で止まる）
 * - 送信回数が SCOPE_SETUP_NUDGE_MAX に達していたら送らない（安全弁）
 * - 累計回答数が SCOPE_SETUP_NUDGE_MILESTONES（3問目・8問目）に到達した回だけ送る
 * - プレミアム/無料を問わず未設定なら対象
 * 送信したら scopeSetupNudgeCount をインクリメントする。
 */
async function maybeSendScopeSetupNudge(ctx: NudgeContext): Promise<void> {
  // つづもん経由（source:'workbook'）の回答には一問一答固有のナッジを送らない。
  if (!shouldSendOneOnOneNudges(ctx.source)) return;
  if (!ctx.lineUserId) return;
  if (ctx.blocked) return;
  if (ctx.hasTestScope) return;
  if (ctx.scopeSetupNudgeCount >= SCOPE_SETUP_NUDGE_MAX) return;
  // 連続ではなく SCOPE_SETUP_NUDGE_MILESTONES の節目に到達した回だけ送る。
  const milestoneHit = detectNewlyReachedMilestone(
    ctx.prevTotalAnswered,
    ctx.nextTotalAnswered,
    SCOPE_SETUP_NUDGE_MILESTONES
  );
  if (milestoneHit === null) return;

  // A/B バリアント（uid で固定）。どちらの文言が設定に結びつくか計測するため
  // scopeSetupNudgeVariant を user doc に記録する。
  const variant = pickScopeNudgeVariant(ctx.uid);

  let pushed = false;
  try {
    const client = await getLineClient();
    // ⚠️ 月間 push 上限（30,000通）の関門（ユーザー指示 2026-08-17）。
    if (!(await canPush())) return;
    await client.pushMessage({
      to: ctx.lineUserId,
      messages: [buildScopeSetupNudgeFlexMessage(variant)],
    });
    pushed = true;
    console.log(
      `[onAnswerCreated] scope setup nudge sent uid=${ctx.uid} ` +
        `count=${ctx.scopeSetupNudgeCount + 1}/${SCOPE_SETUP_NUDGE_MAX} variant=${variant}`
    );
  } catch (error) {
    console.error('[onAnswerCreated] scope setup nudge push failed:', error);
  }

  if (!pushed) return;

  await recordPushDelivery('scopeSetupNudge');
  notePushSent();

  try {
    const { initializeApp, getApps } = await import('firebase-admin/app');
    const { getFirestore, FieldValue } =
      await import('firebase-admin/firestore');
    if (getApps().length === 0) {
      initializeApp();
    }
    const db = getFirestore();
    await db.doc(`users/${ctx.uid}`).set(
      {
        scopeSetupNudgeCount: FieldValue.increment(1),
        lastScopeSetupNudgeAt: FieldValue.serverTimestamp(),
        scopeSetupNudgeVariant: variant,
      },
      { merge: true }
    );
  } catch (error) {
    console.error(
      '[onAnswerCreated] scopeSetupNudgeCount update failed:',
      error
    );
  }
}

/**
 * 体験中ユーザーが「追加で解く」初回問題を回答した直後に、
 * 「じっくり学ぶ」案内を push する。
 *
 * 価格訴求（「ずっと月¥680」案内）はここでは送らない。多くのユーザーが初日に
 * 「追加で解く」を使うため、初日から金額案内が来るとうんざりされやすい。
 * 金額の案内は trial 3 日目以降のリマインダー側に寄せる方針。
 *
 * `firstExtraFollowupSentAt` を push 前に立てることで、Firestore トリガの
 * at-least-once 配信や並列実行による重複送信を防ぐ。
 */
async function maybeSendFirstExtraFollowup(
  ctx: FirstExtraFollowupContext
): Promise<void> {
  // つづもん経由（source:'workbook'）の回答には一問一答固有のナッジを送らない。
  if (!shouldSendOneOnOneNudges(ctx.source)) return;
  // 2026-06 トライアル廃止: trial 中ユーザー向けの「じっくり学ぶ」60秒遅延 push は停止
  // （TRIAL_FLOW_ENABLED 参照）。じっくり学ぶは全ユーザーが回答後の
  // 「暗記カードを開く」ボタンから到達できる。
  if (!TRIAL_FLOW_ENABLED) return;
  if (ctx.userPlan !== 'premium') return;
  if (ctx.planSource !== 'trial') return;
  if (!ctx.lineUserId) return;
  if (ctx.firstExtraQuestionAtMs === null) return;
  // 公式 LINE をブロック中のユーザーには 2 通連続 push を送らない
  if (ctx.blocked) {
    console.log(
      `[onAnswerCreated] skip first_extra_followup: blocked uid=${ctx.uid}`
    );
    return;
  }
  if (ctx.firstExtraFollowupSentAtMs !== null) {
    console.log(
      `[onAnswerCreated] skip first_extra_followup uid=${ctx.uid} ` +
        `(already sent at ${new Date(ctx.firstExtraFollowupSentAtMs).toISOString()})`
    );
    return;
  }

  const { initializeApp, getApps } = await import('firebase-admin/app');
  const { getFirestore, FieldValue } = await import('firebase-admin/firestore');
  if (getApps().length === 0) {
    initializeApp();
  }
  const db = getFirestore();

  try {
    await db
      .doc(`users/${ctx.uid}`)
      .set(
        { firstExtraFollowupSentAt: FieldValue.serverTimestamp() },
        { merge: true }
      );
  } catch (error) {
    console.error(
      '[onAnswerCreated] firstExtraFollowupSentAt write failed:',
      error
    );
    return;
  }

  try {
    const client = await getLineClient();
    // ⚠️ 月間 push 上限（30,000通）の関門（ユーザー指示 2026-08-17）。
    if (!(await canPush())) return;
    await client.pushMessage({
      to: ctx.lineUserId,
      messages: [buildNextStepGuideFlex('jikkuri') as never],
    });
    await recordPushDelivery('premiumNudge');
    notePushSent();
    console.log(
      `[onAnswerCreated] first_extra_followup: jikkuri sent uid=${ctx.uid}`
    );
  } catch (error) {
    console.error(
      '[onAnswerCreated] first_extra_followup jikkuri push failed:',
      error
    );
    return;
  }

  // 価格訴求（「ずっと月¥680のまま」flex）は意図的に送らない。
  // 「追加で解く」は多くのユーザーが初日に行うため、初日から価格案内が来ると
  // うんざりされやすい。金額の案内は trial 3 日目以降のリマインダー側に寄せる。
}

/**
 * 一問一答の累計回答数（source:'workbook' を除く）が10問に到達したユーザーへ、
 * つづもんの案内を1回だけ送る（ユーザー指示 2026-07-25「登録直後ではなく、
 * ある程度体験してもらってから案内」）。送信元は旧Bot（一問一答）。
 * 案内文はまずLP（TSUDUMON_LP_URL）を紹介する形にする（ユーザー指示 2026-07-25
 * 「10問時点の利用者はつづもんを知らないので、知らない商品のために別アカウントを
 * 友だち追加させるのは要求が重い。LPで納得した人だけ友だち追加へ進む流れにする」）。
 * 友だち追加リンクはこの案内文には載せない。
 */
async function maybeSendTsudumonIntroNudge(
  ctx: TsudumonIntroNudgeContext & { uid: string }
): Promise<void> {
  if (!shouldSendTsudumonIntroNudge(ctx)) return;

  let pushed = false;
  try {
    const client = await getLineClient();
    // ⚠️ 月間 push 上限（30,000通）の関門（ユーザー指示 2026-08-17）。
    if (!(await canPush())) return;
    await client.pushMessage({
      to: ctx.lineUserId,
      messages: [{ type: 'text', text: buildTsudumonIntroNudgeText() }],
    });
    pushed = true;
    console.log(`[onAnswerCreated] tsudumon intro nudge sent uid=${ctx.uid}`);
  } catch (error) {
    console.error('[onAnswerCreated] tsudumon intro nudge push failed:', error);
  }

  if (!pushed) return;

  await recordPushDelivery('tsudumonIntroNudge');
  notePushSent();

  try {
    const { initializeApp, getApps } = await import('firebase-admin/app');
    const { getFirestore, FieldValue } =
      await import('firebase-admin/firestore');
    if (getApps().length === 0) {
      initializeApp();
    }
    const db = getFirestore();
    await db
      .doc(`users/${ctx.uid}`)
      .set(
        { tsudumonNudgeSentAt: FieldValue.serverTimestamp() },
        { merge: true }
      );
  } catch (error) {
    console.error(
      '[onAnswerCreated] tsudumonNudgeSentAt update failed:',
      error
    );
  }
}

export const onAnswerCreated = functions
  .region('asia-northeast1')
  // first_extra_followup（trial 中ユーザーの追加で解く 60 秒遅延 push）と
  // stats 更新の同時実行に備えて timeout を伸ばす。デフォルト 60 秒では
  // 余裕がないため 120 秒。
  .runWith({ timeoutSeconds: 120 })
  .firestore.document('answers/{answerId}')
  .onCreate(async (snap) => {
    const data = snap.data();
    const uid = typeof data.uid === 'string' ? data.uid : '';
    const questionId =
      typeof data.questionId === 'string' ? data.questionId : '';
    const isCorrect = data.isCorrect === true;
    const subject = typeof data.subject === 'string' ? data.subject : '';
    const topic =
      typeof data.topic === 'string' && data.topic.trim() !== ''
        ? data.topic
        : null;
    // つづもん経由の回答には source:'workbook' が付く（lineWebhook.ts の workbook 系が書く）。
    const source = typeof data.source === 'string' ? data.source : null;

    if (!questionId) {
      console.warn('[onAnswerCreated] missing questionId in answer:', snap.id);
      return;
    }

    const { initializeApp, getApps } = await import('firebase-admin/app');
    const { getFirestore, FieldValue } =
      await import('firebase-admin/firestore');
    if (getApps().length === 0) {
      initializeApp();
    }
    const db = getFirestore();

    const questionUpdates: Record<string, FirebaseFirestore.FieldValue> = {
      totalAnswered: FieldValue.increment(1),
    };
    if (isCorrect) {
      questionUpdates.totalCorrect = FieldValue.increment(1);
    }

    try {
      await db
        .doc(`questions/${questionId}`)
        .set(questionUpdates, { merge: true });
      console.log(
        `[onAnswerCreated] updated questions/${questionId}: isCorrect=${isCorrect}`
      );
    } catch (error) {
      console.error('[onAnswerCreated] questions update failed:', error);
    }

    if (!uid) {
      console.warn(
        '[onAnswerCreated] missing uid in answer; skip stats update:',
        snap.id
      );
      return;
    }

    const userRef = db.doc(`users/${uid}`);

    // 通知判定のため transaction 内で prev/next 値や plan を捕捉する
    let nudgeCtx: NudgeContext | null = null;
    let firstExtraCtx: FirstExtraFollowupContext | null = null;
    let tsudumonNudgeCtx: (TsudumonIntroNudgeContext & { uid: string }) | null =
      null;
    // 2026-07 配信枠ひっ迫による push 一時停止（pushSuspension.ts）の判定に使う
    // 登録日時。transaction 内で捕捉して追加 read を避ける。
    let registeredAtMs: number | null = null;
    // 休眠→復帰（非active→active）を transaction 後に funnel へ記録するため、
    // 復帰元 status を捕捉する（active のままなら null）。retention 定点指標
    // 「status_transition→active」はこの経路でしか観測できない（夜間 cron は
    // 既に active に戻った後に走るので回復遷移を取りこぼす）。
    let recoveredFromStatus: string | null = null;

    try {
      await db.runTransaction(async (tx) => {
        const userSnap = await tx.get(userRef);
        const userData = userSnap.exists ? (userSnap.data() ?? {}) : {};
        const prevStats =
          (userData.stats as Record<string, unknown> | undefined) ?? {};
        const prevStreak =
          (prevStats.streak as StreakState | undefined) ?? null;
        const prevCorrectStreak =
          typeof prevStats.correctStreak === 'number'
            ? prevStats.correctStreak
            : 0;

        const todayJst = getJstDateString(new Date());
        const nextStreak = nextStreakState(prevStreak, todayJst);
        const nextCorrectStreak = isCorrect ? prevCorrectStreak + 1 : 0;

        const statsPatch: Record<string, unknown> = {
          totalAnswered: FieldValue.increment(1),
          lastAnsweredAt: FieldValue.serverTimestamp(),
          streak: {
            current: nextStreak.current,
            longest: nextStreak.longest,
            lastStudyDate: nextStreak.lastStudyDate,
            // 週1おやすみ免除の最終使用日（未使用なら書かない）
            ...(nextStreak.lastForgivenDateJst
              ? { lastForgivenDateJst: nextStreak.lastForgivenDateJst }
              : {}),
          },
          correctStreak: nextCorrectStreak,
        };
        if (isCorrect) {
          statsPatch.totalCorrect = FieldValue.increment(1);
        }
        // 一問一答の累計回答数（つづもん経由 source:'workbook' は含めない）。
        // `stats.totalAnswered` は workbook 経由の回答も含むため、つづもん導線案内の
        // 「累計10問」判定には使えない。この専用カウンタを新設して判定する
        // （既存 read には影響しない・追加 read なしで transaction 内で維持できる）。
        if (shouldCountForOneOnOneTotal(source)) {
          statsPatch.oneOnOneTotalAnswered = FieldValue.increment(1);
        }
        if (subject) {
          const subjectPatch: Record<string, FirebaseFirestore.FieldValue> = {
            total: FieldValue.increment(1),
          };
          if (isCorrect) {
            subjectPatch.correct = FieldValue.increment(1);
          }
          statsPatch.bySubject = { [subject]: subjectPatch };
        }
        if (topic) {
          const topicPatch: Record<string, FirebaseFirestore.FieldValue> = {
            total: FieldValue.increment(1),
          };
          if (isCorrect) {
            topicPatch.correct = FieldValue.increment(1);
          }
          statsPatch.byTopic = { [topic]: topicPatch };
        }

        // 休眠ユーザー除外システム（§C）対応:
        // top-level `lastAnsweredAt` を更新し、status が active 以外なら active に戻す。
        // これにより dailyQuiz の対象に即座に復帰する（streak が 0 にリセットされていた
        // 場合は新規 1日目から再カウント）。
        const userUpdates: Record<string, unknown> = {
          stats: statsPatch,
          lastAnsweredAt: FieldValue.serverTimestamp(),
          // AI チャットへ「webhook 側で何を解いたか」を橋渡しする（2026-08-06）。
          // これが無いと AI は直近に出した問題1件しか知らず、解いたのか・
          // 合っていたのかすら分からないまま会話することになる。
          // **この transaction は userData を既に読んでいるので追加 read は無く、
          // 書き戻しも同じ tx.set に相乗りするので write も増えない。**
          aiEvents: appendAiEvent(userData.aiEvents, {
            t: Date.now(),
            k: 'answer',
            ...(topic ? { topic } : {}),
            ok: isCorrect,
          }),
          // 配信ベースの離脱判定（2026-08-12・deliveryEngagement.ts）:
          // 1問でも解いたら「連続で無視した回数」は 0 に戻し、止めていた自動配信を
          // 再開する。つづもん経由（source:'workbook'）でもリセットしてよい
          // ——解いていることに変わりはないため。
          // **この tx.set に相乗りするので write は増えない。**
          unansweredDeliveries: 0,
          deliveryStoppedAt: FieldValue.delete(),
        };

        const currentStatus =
          typeof userData.status === 'string' ? userData.status : 'active';
        if (currentStatus !== 'active') {
          userUpdates.status = 'active';
          userUpdates.statusChangedAt = FieldValue.serverTimestamp();
          // transaction 後に status_transition→active を funnel 記録する
          recoveredFromStatus = currentStatus;
        }

        tx.set(userRef, userUpdates, { merge: true });

        // nudge 判定用コンテキストを captureしておく
        const prevTotalAnswered =
          typeof prevStats.totalAnswered === 'number'
            ? prevStats.totalAnswered
            : 0;
        const lastNudge = userData.lastPremiumNudgeAt as
          | { toDate?: () => Date }
          | undefined
          | null;
        const lastPremiumNudgeAtMs =
          lastNudge && typeof lastNudge.toDate === 'function'
            ? lastNudge.toDate().getTime()
            : null;

        // first_answer 重複送信防止用のフラグ（生涯 1 回限り）
        const firstAnswerNudgeRaw = userData.firstAnswerNudgeSentAt as
          | { toDate?: () => Date }
          | undefined
          | null;
        const firstAnswerNudgeSentAtMs =
          firstAnswerNudgeRaw &&
          typeof firstAnswerNudgeRaw.toDate === 'function'
            ? firstAnswerNudgeRaw.toDate().getTime()
            : null;

        const lineUserId =
          typeof userData.lineUserId === 'string' ? userData.lineUserId : '';

        // 公式 LINE をブロック中なら nudge / firstExtraFollowup の push を全て止める
        const blocked = userData.blocked === true;

        // 範囲設定 nudge の停止条件
        const scopeTopics = (
          userData.testScope as { topics?: unknown[] } | undefined
        )?.topics;
        const hasTestScope =
          Array.isArray(scopeTopics) && scopeTopics.length > 0;
        const scopeSetupNudgeCount =
          typeof userData.scopeSetupNudgeCount === 'number'
            ? userData.scopeSetupNudgeCount
            : 0;

        registeredAtMs = getRegisteredAt(userData)?.getTime() ?? null;

        nudgeCtx = {
          uid,
          lineUserId,
          prevTotalAnswered,
          nextTotalAnswered: prevTotalAnswered + 1,
          prevStreakCurrent: prevStreak?.current ?? 0,
          nextStreakCurrent: nextStreak.current,
          userPlan: getUserPlan(userData),
          lastPremiumNudgeAtMs,
          firstAnswerNudgeSentAtMs,
          blocked,
          hasTestScope,
          scopeSetupNudgeCount,
          source,
        };

        // 体験中ユーザーの「追加で解く」初回フォロー用コンテキスト
        const firstExtraQuestionAtRaw = userData.firstExtraQuestionAt as
          | { toDate?: () => Date }
          | undefined
          | null;
        const firstExtraQuestionAtMs =
          firstExtraQuestionAtRaw &&
          typeof firstExtraQuestionAtRaw.toDate === 'function'
            ? firstExtraQuestionAtRaw.toDate().getTime()
            : null;
        const firstExtraFollowupRaw = userData.firstExtraFollowupSentAt as
          | { toDate?: () => Date }
          | undefined
          | null;
        const firstExtraFollowupSentAtMs =
          firstExtraFollowupRaw &&
          typeof firstExtraFollowupRaw.toDate === 'function'
            ? firstExtraFollowupRaw.toDate().getTime()
            : null;
        const planSource =
          typeof userData.planSource === 'string' ? userData.planSource : '';

        firstExtraCtx = {
          uid,
          lineUserId,
          userPlan: getUserPlan(userData),
          planSource,
          firstExtraQuestionAtMs,
          firstExtraFollowupSentAtMs,
          blocked,
          source,
        };

        // つづもん導線案内（累計10問到達）用コンテキスト。
        // カウントは shouldCountForOneOnOneTotal(source) を通した専用カウンタのみを見る
        // （workbook 経由の回答はここでも数えない）。
        const prevOneOnOneAnswered =
          typeof prevStats.oneOnOneTotalAnswered === 'number'
            ? prevStats.oneOnOneTotalAnswered
            : 0;
        const nextOneOnOneAnswered = shouldCountForOneOnOneTotal(source)
          ? prevOneOnOneAnswered + 1
          : prevOneOnOneAnswered;
        const hasTsudumonAccess =
          evaluateTsudumonAccess(userData.tsudumon, null, Date.now()) === 'ok';

        tsudumonNudgeCtx = {
          uid,
          lineUserId,
          blocked,
          prevOneOnOneAnswered,
          nextOneOnOneAnswered,
          alreadySent: !!userData.tsudumonNudgeSentAt,
          hasTsudumonAccess,
        };
      });
      console.log(`[onAnswerCreated] updated users/${uid}.stats`);
    } catch (error) {
      console.error('[onAnswerCreated] users stats update failed:', error);
    }

    // 休眠→復帰（回答による自然再活性化）を funnel に記録する。
    // handleRestartIntent（CTA/キーワード復帰）と合わせて「status_transition→active」
    // の定点指標を埋める。失敗は握りつぶす（本体は止めない）。
    if (recoveredFromStatus) {
      try {
        await logServerFunnelEvent('status_transition', uid, {
          from: recoveredFromStatus,
          to: 'active',
          source: 'answer',
        });
      } catch (error) {
        console.error(
          '[onAnswerCreated] recovery status_transition log failed:',
          error
        );
      }
    }

    // 2026-07 配信枠ひっ迫による push 一時停止（pushSuspension.ts）。
    // 回答直後のナッジ（マイルストーン / 範囲設定 / じっくり学ぶ案内 / つづもん案内）は
    // いずれも push＝配信枠を消費するため、登録3日以内のユーザー以外には送らない。
    // 停止期間外は従来どおり全員に送る。
    const nudgeSuppressed = shouldSuppressPushForRegisteredAt(
      registeredAtMs,
      new Date()
    );
    if (nudgeSuppressed) {
      console.log(
        `[onAnswerCreated] nudges skipped (push suspended) uid=${uid ?? 'unknown'}`
      );
    }

    if (nudgeCtx && !nudgeSuppressed) {
      try {
        await maybeSendPremiumNudge(nudgeCtx);
      } catch (error) {
        console.error('[onAnswerCreated] maybeSendPremiumNudge failed:', error);
      }
      try {
        await maybeSendScopeSetupNudge(nudgeCtx);
      } catch (error) {
        console.error(
          '[onAnswerCreated] maybeSendScopeSetupNudge failed:',
          error
        );
      }
    }

    if (firstExtraCtx && !nudgeSuppressed) {
      try {
        await maybeSendFirstExtraFollowup(firstExtraCtx);
      } catch (error) {
        console.error(
          '[onAnswerCreated] maybeSendFirstExtraFollowup failed:',
          error
        );
      }
    }

    if (tsudumonNudgeCtx && !nudgeSuppressed) {
      try {
        await maybeSendTsudumonIntroNudge(tsudumonNudgeCtx);
      } catch (error) {
        console.error(
          '[onAnswerCreated] maybeSendTsudumonIntroNudge failed:',
          error
        );
      }
    }
  });
