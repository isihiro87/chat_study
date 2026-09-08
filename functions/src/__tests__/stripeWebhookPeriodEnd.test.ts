/**
 * `stripeWebhook` / `cancelStripeSubscription` が Subscription オブジェクトから
 * 「いつまでプレミアムか」を取り出す部分の回帰テスト。
 *
 * 2026-09-08: `stripeWebhook.ts` がトップレベルの `current_period_end` を直読みして
 * いたため、現行 Stripe API（`items.data[].current_period_end`）では常に undefined と
 * なり `premiumUntil` が一度も書かれていなかった。`isPremiumActive` は premiumUntil
 * 未設定を「無期限」とみなすため、解約後もプレミアムが続く状態だった。
 * 参照: docs/operations/stripe-premium-480-setup.md §7.2
 */

import { describe, expect, it } from 'vitest';

import { extractSubscriptionPeriodFields } from '../stripeSubscriptionFields';

describe('extractSubscriptionPeriodFields', () => {
  it('旧形（トップレベル current_period_end）を読める', () => {
    expect(
      extractSubscriptionPeriodFields({
        id: 'sub_legacy',
        current_period_end: 1702592000,
      })
    ).toEqual({
      currentPeriodEnd: 1702592000,
      cancelAtPeriodEnd: undefined,
    });
  });

  it('現行形（items.data[].current_period_end）を読める', () => {
    const result = extractSubscriptionPeriodFields({
      id: 'sub_modern',
      items: { object: 'list', data: [{ current_period_end: 1787607605 }] },
    });
    expect(result.currentPeriodEnd).toBe(1787607605);
  });

  it('明細が複数あるときは最も遅い期末を採る', () => {
    const result = extractSubscriptionPeriodFields({
      items: {
        data: [
          { current_period_end: 1787607605 },
          { current_period_end: 1790000000 },
          { current_period_end: null },
          'broken',
        ],
      },
    });
    expect(result.currentPeriodEnd).toBe(1790000000);
  });

  it('どちらにも無ければ undefined（＝Firestore へ書かない）', () => {
    expect(
      extractSubscriptionPeriodFields({ id: 'sub_none', items: { data: [] } })
    ).toEqual({ currentPeriodEnd: undefined, cancelAtPeriodEnd: undefined });
    expect(
      extractSubscriptionPeriodFields({}).currentPeriodEnd
    ).toBeUndefined();
  });

  it('cancel_at_period_end は boolean のときだけそのまま通す', () => {
    expect(
      extractSubscriptionPeriodFields({ cancel_at_period_end: true })
        .cancelAtPeriodEnd
    ).toBe(true);
    expect(
      extractSubscriptionPeriodFields({ cancel_at_period_end: false })
        .cancelAtPeriodEnd
    ).toBe(false);
    // 'true' のような文字列や欠損は undefined（＝上書きしない）
    expect(
      extractSubscriptionPeriodFields({ cancel_at_period_end: 'true' })
        .cancelAtPeriodEnd
    ).toBeUndefined();
    expect(
      extractSubscriptionPeriodFields({}).cancelAtPeriodEnd
    ).toBeUndefined();
  });

  it('Subscription 以外（null / 配列 / 文字列）でも throw しない', () => {
    expect(extractSubscriptionPeriodFields(null)).toEqual({});
    expect(extractSubscriptionPeriodFields(undefined)).toEqual({});
    expect(extractSubscriptionPeriodFields([])).toEqual({});
    expect(extractSubscriptionPeriodFields('sub_123')).toEqual({});
  });

  it('現行形の実データ（trialing）で期末と解約予約を同時に取れる', () => {
    const result = extractSubscriptionPeriodFields({
      id: 'sub_1RealTrialing',
      object: 'subscription',
      status: 'trialing',
      cancel_at_period_end: false,
      items: {
        object: 'list',
        data: [
          {
            id: 'si_1',
            object: 'subscription_item',
            current_period_start: 1784929205,
            current_period_end: 1787607605,
          },
        ],
      },
    });
    expect(result).toEqual({
      currentPeriodEnd: 1787607605,
      cancelAtPeriodEnd: false,
    });
  });
});
