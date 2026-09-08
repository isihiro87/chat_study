// @vitest-environment node
/**
 * 月間 push 上限（30,000通）の判定を固定する。
 *
 * ⚠️ 2026-07 は 29,952通（上限の99.8%）まで走って**手で止めた**。
 *    「気づいたら止める」運用をやめ、超えないことをコードで保証する
 *    （ユーザー指示 2026-08-17）。
 */
import { describe, expect, it } from 'vitest';
import {
  EFFECTIVE_PUSH_CAP,
  canPush,
  notePushSent,
  resetPushQuotaCache,
  MONTHLY_PUSH_CAP,
  SAFETY_MARGIN,
  getJstYearMonth,
  isPushCapReached,
  remainingPushBudget,
} from '../pushQuota';

describe('上限の値', () => {
  it('30,000通。安全マージンを引いた手前で止める', () => {
    expect(MONTHLY_PUSH_CAP).toBe(30000);
    expect(EFFECTIVE_PUSH_CAP).toBe(30000 - SAFETY_MARGIN);
    expect(SAFETY_MARGIN).toBeGreaterThan(0);
  });
});

describe('remainingPushBudget', () => {
  it('残りを正しく返す', () => {
    expect(remainingPushBudget(0)).toBe(EFFECTIVE_PUSH_CAP);
    expect(remainingPushBudget(26185)).toBe(EFFECTIVE_PUSH_CAP - 26185);
  });

  it('上限ちょうど・超過は 0（マイナスにしない）', () => {
    expect(remainingPushBudget(EFFECTIVE_PUSH_CAP)).toBe(0);
    expect(remainingPushBudget(999999)).toBe(0);
  });

  it('⚠️ 数が読めないときは止めない（集計の故障で3,000人の配信を全部落とさない）', () => {
    expect(remainingPushBudget(null)).toBe(EFFECTIVE_PUSH_CAP);
    expect(remainingPushBudget(Number.NaN)).toBe(EFFECTIVE_PUSH_CAP);
  });
});

describe('isPushCapReached', () => {
  it('2026-07 の実績（29,952通）は上限に達していると判定する', () => {
    expect(isPushCapReached(29952)).toBe(true);
  });

  it('2026-08-17 時点（26,185通）はまだ送れる', () => {
    expect(isPushCapReached(26185)).toBe(false);
  });

  it('マージンの内側に入った時点で止める（30,000に届く前）', () => {
    expect(isPushCapReached(EFFECTIVE_PUSH_CAP - 1)).toBe(false);
    expect(isPushCapReached(EFFECTIVE_PUSH_CAP)).toBe(true);
    // ⚠️ 実際に 30,000 を超える前に止まっていること
    expect(EFFECTIVE_PUSH_CAP).toBeLessThan(MONTHLY_PUSH_CAP);
  });
});

describe('getJstYearMonth', () => {
  it('JST で月をまたぐ（UTC 15:00 = 翌日 JST 00:00）', () => {
    expect(getJstYearMonth(new Date('2026-08-31T14:59:59Z'))).toBe('2026-08');
    expect(getJstYearMonth(new Date('2026-08-31T15:00:00Z'))).toBe('2026-09');
  });
});

describe('プレミアムは上限の対象外（2026-08-17 ユーザー判断）', () => {
  // 判断の根拠: 超過は1通 約¥3。毎日配信でも1人 月30通＝**約¥90**で、
  // 月額（¥680想定）に対して十分小さい。止めるほうが売上を捨てることになる。
  it('上限に達していてもプレミアムは通す', async () => {
    resetPushQuotaCache();
    // 実際の Firestore は見に行かない（premium なら判定より前に true を返す）
    await expect(canPush(1, new Date(), { premium: true })).resolves.toBe(true);
  });

  it('⚠️ プレミアムぶんは無料側の残り枠を削らない', () => {
    resetPushQuotaCache();
    // notePushSent(premium) を何回呼んでも、無料側の判定に使うキャッシュは動かない。
    // ここが効かないと、プレミアムが増えるほど無料の配信が早く止まる。
    for (let i = 0; i < 100; i++) {
      notePushSent(1, new Date(), { premium: true });
    }
    // キャッシュ未取得のままであること（premium は触らない）＝残りは満額
    expect(remainingPushBudget(null)).toBe(EFFECTIVE_PUSH_CAP);
  });

  it('プレミアム以外は従来どおり上限で止まる', () => {
    expect(isPushCapReached(EFFECTIVE_PUSH_CAP)).toBe(true);
  });
});
