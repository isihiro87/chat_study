// @vitest-environment node

import { describe, it, expect } from 'vitest';
import {
  PREMIUM_CHECKOUT_NOTICE,
  PREMIUM_MONTHLY_PRICE_YEN,
  buildPremiumParentCheckoutParams,
} from '../premiumParent';
import { CHATSTUDY_PREMIUM_PRODUCT_TAG } from '../stripeProductTag';

const CHILD = 'line:U0123456789abcdef';

function build(
  overrides: Partial<
    Parameters<typeof buildPremiumParentCheckoutParams>[0]
  > = {}
) {
  return buildPremiumParentCheckoutParams({
    childUid: CHILD,
    priceId: 'price_480',
    encodedToken: 'tok%2Fabc',
    ...overrides,
  });
}

describe('buildPremiumParentCheckoutParams', () => {
  it('サブスクとして子の uid に紐づく（保護者が払っても課金先は子）', () => {
    const p = build();
    expect(p.get('mode')).toBe('subscription');
    expect(p.get('line_items[0][price]')).toBe('price_480');
    expect(p.get('line_items[0][quantity]')).toBe('1');
    expect(p.get('client_reference_id')).toBe(CHILD);
    expect(p.get('metadata[uid]')).toBe(CHILD);
    expect(p.get('subscription_data[metadata][uid]')).toBe(CHILD);
  });

  it('商品タグ chatstudy_premium を Session と Subscription の両方に載せる（つづもん側との相互汚染防止）', () => {
    const p = build();
    expect(CHATSTUDY_PREMIUM_PRODUCT_TAG).toBe('chatstudy_premium');
    expect(p.get('metadata[product]')).toBe('chatstudy_premium');
    expect(p.get('subscription_data[metadata][product]')).toBe(
      'chatstudy_premium'
    );
    // つづもんのタグと混ざっていない
    expect(p.get('metadata[product]')).not.toBe('tsudumon');
  });

  it('paidBy=parent を Session と Subscription の両方に載せる', () => {
    const p = build();
    expect(p.get('metadata[paidBy]')).toBe('parent');
    expect(p.get('subscription_data[metadata][paidBy]')).toBe('parent');
  });

  it('lockedMonthlyPrice=480 を載せる（webhook が登録完了 flex の金額に使う）', () => {
    const p = build();
    expect(PREMIUM_MONTHLY_PRICE_YEN).toBe(480);
    expect(p.get('metadata[lockedMonthlyPrice]')).toBe('480');
    expect(p.get('subscription_data[metadata][lockedMonthlyPrice]')).toBe(
      '480'
    );
  });

  it('戻り先はトークン付きの保護者ページ（thanks / cancel）で日本語ロケール', () => {
    const p = build();
    expect(p.get('success_url')).toBe(
      'https://www.chatstudy.jp/parents/thanks/?t=tok%2Fabc'
    );
    expect(p.get('cancel_url')).toBe(
      'https://www.chatstudy.jp/parents/?t=tok%2Fabc'
    );
    expect(p.get('locale')).toBe('ja');
  });

  it('特商法の注意書きを付け、金額は書かない（Stripe 表示との二重管理を避ける）', () => {
    const p = build();
    const notice = p.get('custom_text[submit][message]') ?? '';
    expect(notice).toBe(PREMIUM_CHECKOUT_NOTICE);
    expect(notice.length).toBeLessThanOrEqual(500);
    expect(notice).toContain('自動更新');
    expect(notice).toContain('解約');
    expect(notice).not.toMatch(/480|680|980|円/);
  });

  it('体験期間（trial_period_days）は付けない（現行プランに体験は無い）', () => {
    const p = build();
    expect(p.get('subscription_data[trial_period_days]')).toBeNull();
  });
});
