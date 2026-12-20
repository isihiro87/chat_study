/** ショートドラマ案内（2026-12）を受け取った人の判定と、授業動画アプリの意図判定。 */
export const VIDEO_NOTICE_DAYS = 14;

export function hasRecentVideoNotice(notice: unknown, nowMs: number): boolean {
  const sentAtMs = (notice as { sentAtMs?: unknown } | undefined)?.sentAtMs;
  if (typeof sentAtMs !== 'number' || !Number.isFinite(sentAtMs)) return false;
  const age = nowMs - sentAtMs;
  return age >= 0 && age <= VIDEO_NOTICE_DAYS * 24 * 3600_000;
}

/**
 * 案内を受け取った人の「また見たい」「動画ひさしぶりに笑った」など、動画への反応か。
 * 学習再開の合図（また〜・ひさしぶり）と取り違えないために使う。
 */
export function isVideoNoticeReaction(
  text: string,
  notice: unknown,
  nowMs: number
): boolean {
  return (
    hasRecentVideoNotice(notice, nowMs) &&
    /動画|ドラマ|アニメ|見たい|みたい|見た|みたよ|見る|作って|つくって/.test(
      text
    )
  );
}

/**
 * 授業動画アプリ「ムビスタ」を開きたい意図か。
 * - explicit: 「ムビスタ」「授業動画」「動画で勉強したい」など、はっきりしている
 * - vague: 「動画を見たい」「動画が〜」。ショートドラマの感想と区別できない
 */
export function detectMubistaIntent(text: string): 'explicit' | 'vague' | null {
  const t = text.replace(/\s/g, '');
  if (
    /ムビスタ|むびすた|授業の?動画|動画(で|を見て|をみて)?(学|まな|勉強|べんきょう)/.test(
      t
    )
  ) {
    return 'explicit';
  }
  return /動画(で|を|が|みたい|見たい)/.test(t) ? 'vague' : null;
}
