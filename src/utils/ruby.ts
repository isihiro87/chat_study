const RUBY_PATTERN = /\{([^{}|]+)\|([^{}|]+)\}/g;

export function hasRubyMarkup(text: string): boolean {
  return /\{[^{}|]+\|[^{}|]+\}/.test(text);
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function convertRubyToHtml(text: string): string {
  return text.replace(
    RUBY_PATTERN,
    (_m, base: string, reading: string) =>
      `<ruby>${escapeHtml(base)}<rt>${escapeHtml(reading)}</rt></ruby>`
  );
}

export function stripRuby(text: string): string {
  return text.replace(RUBY_PATTERN, (_m, base: string) => base);
}

/**
 * ルビ記法をプレーンテキスト向けに「漢字（よみ）」へ変換する。
 *
 * 公式LINE のカードは HTML を描画できないので `<ruby>` が使えず、かといって
 * `{細胞|さいぼう}` のまま出すと記号が生で見えてしまう（2026-08-10 に
 * Firestore の questions 53件で発生していた）。読み仮名は中1向けの意図的な
 * 配慮なので、`stripRuby` のように捨てず、かっこ書きで残す。
 */
export function rubyToParenthesized(text: string): string {
  return text.replace(
    RUBY_PATTERN,
    (_m, base: string, reading: string) => `${base}（${reading}）`
  );
}

// Labels and metadata must contain only the base text, even for HTML-style ruby.
export function plainLabel(text: string): string {
  return stripRuby(text)
    .replace(/<r[tp]\b[^>]*>[\s\S]*?<\/r[tp]>/gi, '')
    .replace(/<\/?(?:ruby|rt|rp|rb)\b[^>]*>/gi, '');
}
