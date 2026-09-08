/**
 * 「チャットでスタディのプレミアム会員か」の**唯一の定義**（純粋・副作用なし）。
 *
 * ## なぜ1か所に集めるのか
 * 同じ事実の判定が2か所にあると、片方だけ直して食い違う。
 * このリポジトリでは実際に何度も起きている（配信ペース・つづもんの受付状況・
 * 範囲設定の確認文）。プレミアムは**請求と AI の賢さの両方**を左右するので、
 * 判定が割れると「払っているのに賢くならない」「無料なのに上位モデルを使える」の
 * どちらの事故も起こりうる。
 *
 * ⚠️ **判定は取得済みの `users/{uid}` スナップショットだけで行う**
 *    （追加 Firestore read ゼロ。`tsudumonCore.evaluateTsudumonAccess` と同じ規律）。
 */

export type PremiumAccess = 'ok' | 'expired' | 'none';

/** Firestore Timestamp / Date / ミリ秒 のどれでもミリ秒に直す。読めなければ null。 */
function toMillis(raw: unknown): number | null {
  if (raw === null || raw === undefined) return null;
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw;
  if (raw instanceof Date) return raw.getTime();
  const obj = raw as {
    toDate?: () => Date;
    toMillis?: () => number;
    seconds?: number;
  };
  try {
    if (typeof obj.toMillis === 'function') return obj.toMillis();
    if (typeof obj.toDate === 'function') return obj.toDate().getTime();
    if (typeof obj.seconds === 'number') return obj.seconds * 1000;
  } catch {
    return null;
  }
  return null;
}

/**
 * プレミアムが有効かを返す。
 *
 * ⚠️ **`premiumUntil` が無い場合は有効**とする（`lineWebhook.getUserPlan` の
 *    従来どおりの挙動）。プレミアムの付与は必ずこちらのコードが行い、
 *    そのとき `premiumUntil` を書いているので、無いのは手作業で付けたときだけ。
 *    ここだけ厳しくすると「管理画面で付けたのに効かない」という別の事故になる。
 */
export function evaluatePremiumAccess(
  plan: unknown,
  premiumUntilRaw: unknown,
  nowMs: number
): PremiumAccess {
  if (plan !== 'premium') return 'none';
  const untilMs = toMillis(premiumUntilRaw);
  if (untilMs === null) return 'ok'; // 期限の指定なし＝無期限
  return untilMs > nowMs ? 'ok' : 'expired';
}

/** user doc（生値）からプレミアムが有効かを返す。 */
export function isPremiumActive(
  userData: Record<string, unknown> | undefined,
  nowMs: number
): boolean {
  if (!userData) return false;
  return (
    evaluatePremiumAccess(userData.plan, userData.premiumUntil, nowMs) === 'ok'
  );
}
