import { describe, expect, it } from 'vitest';
import {
  buildBreadcrumbJsonLd,
  buildCanonicalUrl,
} from '../../../src/utils/seo';

describe('正式URL', () => {
  it('www 付き・末尾スラッシュ付きにそろえる（本番の転送先と同じ）', () => {
    expect(buildCanonicalUrl('/')).toBe('https://www.chatstudy.jp/');
    expect(buildCanonicalUrl('/subjects/history')).toBe(
      'https://www.chatstudy.jp/subjects/history/'
    );
    expect(buildCanonicalUrl('/subjects/history/')).toBe(
      'https://www.chatstudy.jp/subjects/history/'
    );
  });

  it('パンくずのURLも同じ形にする', () => {
    const json = JSON.parse(
      buildBreadcrumbJsonLd([{ name: '歴史', path: '/subjects/history' }])
    );
    expect(json.itemListElement[0].item).toBe(
      'https://www.chatstudy.jp/subjects/history/'
    );
  });
});
