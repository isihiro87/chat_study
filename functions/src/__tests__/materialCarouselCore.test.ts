import { describe, expect, it } from 'vitest';
import {
  MATERIAL_DAILY_LIMIT,
  buildMaterialLimitText,
  buildMaterialMessages,
  evaluateMaterialView,
} from '../materialCarouselCore';

const SET = {
  unit: '武士の成長',
  path: 'history/05-warrior-kamakura/rise-of-bushi',
  images: [
    'https://x/1.jpg',
    'https://x/2.jpg',
    'https://x/3.jpg',
    'https://x/4.jpg',
    'https://x/5.jpg',
  ],
};

const TODAY = '2026-08-15';

const A = '武士の成長';
const B = '平安京と新しい仏教';
const C = '室町時代の民衆';

describe('evaluateMaterialView', () => {
  it('はじめて開く日は通す', () => {
    const d = evaluateMaterialView({
      plan: 'free',
      state: undefined,
      todayJST: TODAY,
      unit: A,
    });
    expect(d.allowed).toBe(true);
    expect(d.used).toBe(0);
    expect(d.repeat).toBe(false);
    expect(d.remaining).toBe(MATERIAL_DAILY_LIMIT - 1);
    expect(d.nextState.units).toEqual([A]);
  });

  it('無料は1日2つの分野まで（3つ目で止める）', () => {
    const second = evaluateMaterialView({
      plan: 'free',
      state: { dateJST: TODAY, units: [A] },
      todayJST: TODAY,
      unit: B,
    });
    expect(second.allowed).toBe(true);
    expect(second.remaining).toBe(0);
    expect(second.nextState.units).toEqual([A, B]);

    const third = evaluateMaterialView({
      plan: 'free',
      state: { dateJST: TODAY, units: [A, B] },
      todayJST: TODAY,
      unit: C,
    });
    expect(third.allowed).toBe(false);
    expect(third.remaining).toBe(0);
    // 弾いたときは記録を増やさない
    expect(third.nextState.units).toEqual([A, B]);
  });

  it('⚠️ 同じ分野をもう一度開いても枠を使わない（届くのは同じ5枚だから）', () => {
    const again = evaluateMaterialView({
      plan: 'free',
      state: { dateJST: TODAY, units: [A] },
      todayJST: TODAY,
      unit: A,
    });
    expect(again.allowed).toBe(true);
    expect(again.repeat).toBe(true);
    expect(again.used).toBe(1);
    // 減らないこと・重複して積まれないこと
    expect(again.remaining).toBe(MATERIAL_DAILY_LIMIT - 1);
    expect(again.nextState.units).toEqual([A]);
  });

  it('⚠️ 上限に達していても、その日に見た分野は開き直せる', () => {
    const d = evaluateMaterialView({
      plan: 'free',
      state: { dateJST: TODAY, units: [A, B] },
      todayJST: TODAY,
      unit: B,
    });
    expect(d.allowed).toBe(true);
    expect(d.repeat).toBe(true);
    expect(d.nextState.units).toEqual([A, B]);
  });

  it('日付が変われば0から数え直す', () => {
    const d = evaluateMaterialView({
      plan: 'free',
      state: { dateJST: '2026-08-14', units: [A, B], count: 9 },
      todayJST: TODAY,
      unit: C,
    });
    expect(d.allowed).toBe(true);
    expect(d.used).toBe(0);
    expect(d.nextState.units).toEqual([C]);
  });

  it('プレミアムは無制限で、記録も増やさない', () => {
    const d = evaluateMaterialView({
      plan: 'premium',
      state: { dateJST: TODAY, units: [A, B] },
      todayJST: TODAY,
      unit: C,
    });
    expect(d.allowed).toBe(true);
    expect(d.remaining).toBeNull();
    // ⚠️ プレミアム中に数え上げると、無料へ戻った初日にいきなり上限になる
    expect(d.nextState.units).toEqual([A, B]);
  });

  it('旧形式（回数だけ・単元名なし）の当日データでも上限を守る', () => {
    // units を持たない古いドキュメントが同じ日に残っていることがある。
    // どの単元だったか分からないので、**甘くしない**（多いほうを使った数とみなす）。
    const d = evaluateMaterialView({
      plan: 'free',
      state: { dateJST: TODAY, count: 2 },
      todayJST: TODAY,
      unit: A,
    });
    expect(d.allowed).toBe(false);
    expect(d.used).toBe(2);
  });

  it('壊れた状態（負の数・小数・型違い・units に非文字列）でも通す側に倒れない', () => {
    for (const count of [-5, 2.7, Number.NaN] as number[]) {
      const d = evaluateMaterialView({
        plan: 'free',
        state: { dateJST: TODAY, count },
        todayJST: TODAY,
        unit: A,
      });
      expect(Number.isInteger(d.nextState.count)).toBe(true);
      expect(d.nextState.count).toBeGreaterThanOrEqual(1);
    }
    const dirty = evaluateMaterialView({
      plan: 'free',
      state: { dateJST: TODAY, units: [A, '', null as unknown as string] },
      todayJST: TODAY,
      unit: B,
    });
    expect(dirty.nextState.units).toEqual([A, B]);
  });
});

describe('buildMaterialMessages', () => {
  it('案内テキスト＋カルーセルの2通を返す', () => {
    const [intro, flex] = buildMaterialMessages({ set: SET, remaining: 1 }) as [
      { type: string; text: string },
      { type: string; contents: { contents: unknown[] }; quickReply?: unknown },
    ];
    expect(intro.type).toBe('text');
    expect(intro.text).toContain('武士の成長');
    expect(intro.text).toContain('あと1つ');
    // 「見直しても減らない」ことを必ず添える（減ると思うと開かなくなる）
    expect(intro.text).toContain('同じ分野の見直しは何度でもOK');
    expect(flex.type).toBe('flex');
    expect(flex.contents.contents).toHaveLength(5);
    expect(flex.quickReply).toBeDefined();
  });

  it('プレミアム（無制限）は残り回数を書かない', () => {
    const [intro] = buildMaterialMessages({ set: SET, remaining: null }) as [
      { text: string },
    ];
    expect(intro.text).not.toContain('あと');
    expect(intro.text).not.toContain('今日');
  });

  it('⚠️ バブルの高さをそろえる: どの枚も body 無し・footer は1行', () => {
    const [, flex] = buildMaterialMessages({ set: SET, remaining: 0 }) as [
      unknown,
      { contents: { contents: Array<Record<string, unknown>> } },
    ];
    for (const bubble of flex.contents.contents) {
      // 画像に描いてある文字を繰り返さない ＝ body を持たない
      expect(bubble.body).toBeUndefined();
      const footer = bubble.footer as { contents: unknown[] };
      // 1枚だけ背が高いと、残り全部の画像の下に空白が出る
      expect(footer.contents).toHaveLength(2);
    }
  });

  it('12枚を超えるセットは切り詰める（carousel の上限）', () => {
    const big = {
      ...SET,
      images: Array.from({ length: 15 }, (_, i) => `https://x/${i}.jpg`),
    };
    const [, flex] = buildMaterialMessages({ set: big, remaining: null }) as [
      unknown,
      { contents: { contents: unknown[] } },
    ];
    expect(flex.contents.contents).toHaveLength(12);
  });
});

describe('buildMaterialLimitText', () => {
  it('できないことだけで終わらせず、次の手を出す', () => {
    const text = buildMaterialLimitText('武士の成長');
    expect(text).toContain('武士の成長');
    expect(text).toContain('もう一問');
    // 止まったのは「新しい分野」だけ。見た分野は見直せることを伝える
    expect(text).toContain('何度でも見直せる');
  });
});
