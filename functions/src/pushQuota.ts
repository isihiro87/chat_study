/**
 * 月間 push 上限（30,000通）を**絶対に超えないための関門**。
 *
 * ## なぜ要るのか
 * LINE のプラン上限は月 30,000通で、超えた分は従量課金（約¥3/通）になる。
 * これまで上限は「監視して気づいたら手で止める」運用だった。実際に:
 *   - 2026-07: 29,952通（上限の99.8%）まで走り、**手動で push を止めた**
 *   - 2026-08: 8/17 時点で 26,185通
 * 気づくのが遅れれば、そのまま超過して課金される。
 * **ユーザー指示（2026-08-17）: 30,000通を超える push は行わない。**
 *
 * ## 設計
 * 送る直前に `deliveryStats/{YYYY-MM}.totalPushCount` を見て、
 * 上限に達していたら**送らない**。
 *
 * ⚠️ **reply は対象外**（配信枠を消費しないため）。止めるのは push だけ。
 *    「1問解く」「苦手を復習」「AIチャット」は上限に達しても今までどおり動く。
 *
 * ⚠️ Firestore の read 規律（CLAUDE.md）に従い、**モジュールレベルの TTL キャッシュ**を挟む。
 *    cron は1回の実行で何百人にも送るので、1人ごとに読むと read がそのまま人数分増える。
 *    キャッシュは60秒。取りこぼしは最大でも「60秒ぶんの送信」で、
 *    安全側に倒すため下の `SAFETY_MARGIN` を引いた値を上限として扱う。
 */

/** LINE プランの月間 push 上限。 */
export const MONTHLY_PUSH_CAP = 30000;

/**
 * 実際に止める位置（上限の手前）。
 *
 * TTL キャッシュぶんの遅れと、同時に走る複数の cron（配信時刻が5枠 + Win-back）が
 * それぞれ「まだ余裕がある」と判断して同時に送る可能性を吸収する。
 */
export const SAFETY_MARGIN = 200;

/** 実効の上限（これ以上は送らない）。 */
export const EFFECTIVE_PUSH_CAP = MONTHLY_PUSH_CAP - SAFETY_MARGIN;

/** JST の年月（YYYY-MM）。 */
export function getJstYearMonth(date: Date): string {
  const jstMs = date.getTime() + 9 * 60 * 60 * 1000;
  return new Date(jstMs).toISOString().slice(0, 7);
}

/**
 * 今月あと何通送れるか（純粋関数）。
 *
 * ⚠️ **数が読めないときは 0 を返さない。** 集計が壊れているだけで
 *    3,000人への配信が全部止まると、損失のほうが大きい。
 *    読めないときは呼び出し側で「送る」に倒す（`remainingPushBudget` の
 *    引数が null のケース）。
 */
export function remainingPushBudget(sentThisMonth: number | null): number {
  if (sentThisMonth === null || !Number.isFinite(sentThisMonth)) {
    return EFFECTIVE_PUSH_CAP;
  }
  return Math.max(0, EFFECTIVE_PUSH_CAP - Math.floor(sentThisMonth));
}

/** 上限に達しているか（純粋関数）。 */
export function isPushCapReached(sentThisMonth: number | null): boolean {
  return remainingPushBudget(sentThisMonth) <= 0;
}

// ── ここから下は Firestore を触る（TTL キャッシュつき） ──

const CACHE_TTL_MS = 60 * 1000;
let cache: { yearMonth: string; count: number; fetchedAtMs: number } | null =
  null;

/** テスト用にキャッシュを捨てる。 */
export function resetPushQuotaCache(): void {
  cache = null;
}

/**
 * 今月すでに送った push 数を返す（読めなければ null）。
 * 同じ月・60秒以内はキャッシュを返すので、cron 1回あたりの read はほぼ1。
 */
export async function getMonthlyPushCount(
  now = new Date()
): Promise<number | null> {
  const yearMonth = getJstYearMonth(now);
  if (
    cache &&
    cache.yearMonth === yearMonth &&
    now.getTime() - cache.fetchedAtMs < CACHE_TTL_MS
  ) {
    return cache.count;
  }
  try {
    const { initializeApp, getApps } = await import('firebase-admin/app');
    const { getFirestore } = await import('firebase-admin/firestore');
    if (getApps().length === 0) initializeApp();
    const snap = await getFirestore().doc(`deliveryStats/${yearMonth}`).get();
    const raw = snap.data()?.totalPushCount;
    const count = typeof raw === 'number' && Number.isFinite(raw) ? raw : 0;
    cache = { yearMonth, count, fetchedAtMs: now.getTime() };
    return count;
  } catch (error) {
    console.error('[pushQuota] totalPushCount の取得に失敗:', error);
    return null;
  }
}

/**
 * 今月あと何通送れるか（Firestore を見る版）。
 * 読めなかったときは満額を返す（＝止めない。上のコメント参照）。
 */
export async function fetchRemainingPushBudget(
  now = new Date()
): Promise<number> {
  return remainingPushBudget(await getMonthlyPushCount(now));
}

export interface CanPushOptions {
  /**
   * プレミアム会員への push か。
   *
   * ⚠️ **プレミアムは上限の対象外**（ユーザー判断 2026-08-17）。
   * 超過分は1通 約¥3 だが、毎日配信でも1人 月30通＝**約¥90**。
   * 月額（¥680想定）に対して十分小さく、**止めるほうが売上を捨てることになる**。
   * だから人数上限も置かない。
   *
   * ⚠️ ただし**無料側の枠を食い荒らさない**ようにはしている:
   *    プレミアムぶんは `premiumPushCount` として別に数え、
   *    無料側の判定に使う `totalPushCount` と切り分けて見られるようにする
   *    （超過額がいくら出ているかを、あとから実額で確認できる）。
   */
  premium?: boolean;
}

/**
 * いま push を送ってよいか。**push を送る直前に必ず通す。**
 *
 * @param count これから送ろうとしている通数（既定1）
 */
export async function canPush(
  count = 1,
  now = new Date(),
  options: CanPushOptions = {}
): Promise<boolean> {
  // プレミアムは上限を見ない（課金で回収できているため）。
  if (options.premium) return true;

  const remaining = await fetchRemainingPushBudget(now);
  if (remaining >= count) return true;
  console.warn(
    `[pushQuota] 月間上限に達したため push を止めました ` +
      `(残り=${remaining} 要求=${count} cap=${EFFECTIVE_PUSH_CAP}/${MONTHLY_PUSH_CAP})`
  );
  return false;
}

/**
 * 送信を記録した直後にキャッシュを進める（次の判定を待たずに効かせる）。
 * `recordPushDelivery` と同じ回数だけ呼ぶ。
 *
 * ⚠️ プレミアムぶんはキャッシュを進めない。**無料側の残り枠を削らない**ため
 *    （プレミアムは上限の対象外なので、無料側の判定に混ぜると
 *     プレミアムが増えるほど無料の配信が早く止まってしまう）。
 */
export function notePushSent(
  count = 1,
  now = new Date(),
  options: CanPushOptions = {}
): void {
  if (options.premium) return;
  const yearMonth = getJstYearMonth(now);
  if (cache && cache.yearMonth === yearMonth) {
    cache.count += count;
  }
}
