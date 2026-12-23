export const SITE_NAME = 'チャットでスタディ';
export const BASE_URL = 'https://www.chatstudy.jp';
export const DEFAULT_DESCRIPTION =
  '中学1〜3年の数学・英語・理科・社会を単元別に学べる無料教材。解説付き練習問題と印刷用プリント、暗記カード、一問一答、4択クイズ、タイピングで定期テスト対策ができます。';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildTitle(pageTitle?: string): string {
  if (!pageTitle) return SITE_NAME;
  return `${pageTitle} | ${SITE_NAME}`;
}

/** 本番は `/` なしを `/` 付きへ転送する（vercel.json の trailingSlash）ので、転送先にそろえる */
export function buildCanonicalUrl(path: string): string {
  return `${BASE_URL}${path.endsWith('/') ? path : `${path}/`}`;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]): string {
  if (items.length === 1 && items[0].path === '/')
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: buildCanonicalUrl('/'),
      inLanguage: 'ja',
    });
  const listItems = items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: buildCanonicalUrl(item.path),
  }));

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: listItems,
  });
}
