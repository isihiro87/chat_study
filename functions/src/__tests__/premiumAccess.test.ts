// @vitest-environment node
/**
 * プレミアム判定の唯一の定義を固定する。
 *
 * ⚠️ ここが割れると「払っているのに賢くならない」「無料なのに上位モデルを使える」の
 *    **どちらの事故も**起こる。`lineWebhook.getUserPlan` と `aiTier.resolveTier` が
 *    この関数を共有しているので、値を変えるときは両方の意味を考えること。
 */
import { describe, expect, it } from 'vitest';
import { evaluatePremiumAccess, isPremiumActive } from '../premiumAccess';

const NOW = new Date('2026-08-17T12:00:00+09:00').getTime();
const future = NOW + 30 * 24 * 60 * 60 * 1000;
const past = NOW - 1;

describe('evaluatePremiumAccess', () => {
  it('plan が premium 以外は none', () => {
    for (const plan of ['free', undefined, null, '', 'PREMIUM', 0]) {
      expect(evaluatePremiumAccess(plan, future, NOW)).toBe('none');
    }
  });

  it('期限が未来なら ok', () => {
    expect(evaluatePremiumAccess('premium', future, NOW)).toBe('ok');
  });

  it('期限が過ぎていれば expired', () => {
    expect(evaluatePremiumAccess('premium', past, NOW)).toBe('expired');
  });

  it('期限ちょうどは expired（切れた側に倒す）', () => {
    expect(evaluatePremiumAccess('premium', NOW, NOW)).toBe('expired');
  });

  it('期限が無ければ ok（従来の getUserPlan と同じ挙動）', () => {
    expect(evaluatePremiumAccess('premium', undefined, NOW)).toBe('ok');
    expect(evaluatePremiumAccess('premium', null, NOW)).toBe('ok');
  });

  it('Firestore Timestamp / Date / 秒 のどれでも読める', () => {
    expect(
      evaluatePremiumAccess('premium', { toMillis: () => future }, NOW)
    ).toBe('ok');
    expect(
      evaluatePremiumAccess('premium', { toDate: () => new Date(future) }, NOW)
    ).toBe('ok');
    expect(
      evaluatePremiumAccess(
        'premium',
        { seconds: Math.floor(future / 1000) },
        NOW
      )
    ).toBe('ok');
    expect(evaluatePremiumAccess('premium', new Date(future), NOW)).toBe('ok');
  });

  it('⚠️ 壊れた期限で例外を投げない（投げると reply 全体が落ちる）', () => {
    const boom = {
      toMillis: () => {
        throw new Error('boom');
      },
    };
    expect(() => evaluatePremiumAccess('premium', boom, NOW)).not.toThrow();
    // 読めない＝期限の指定なし扱い。plan が premium なのは我々が書いた値なので信じる
    expect(evaluatePremiumAccess('premium', boom, NOW)).toBe('ok');
  });
});

describe('isPremiumActive', () => {
  it('user doc から判定する', () => {
    expect(
      isPremiumActive({ plan: 'premium', premiumUntil: future }, NOW)
    ).toBe(true);
    expect(isPremiumActive({ plan: 'premium', premiumUntil: past }, NOW)).toBe(
      false
    );
    expect(isPremiumActive({ plan: 'free' }, NOW)).toBe(false);
    expect(isPremiumActive(undefined, NOW)).toBe(false);
    expect(isPremiumActive({}, NOW)).toBe(false);
  });
});
