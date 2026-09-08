import { describe, expect, it } from 'vitest';

import {
  NEW_USER_PUSH_DAYS,
  PUSH_SUSPENSION_END,
  PUSH_SUSPENSION_START,
  getRegisteredAt,
  isPushSuspended,
  isWithinNewUserWindow,
  shouldSuppressPush,
  shouldSuppressPushForRegisteredAt,
} from '../pushSuspension';
import { findSuspensionGrace } from '../pushSuspensionWindows';

/** Firestore Timestamp のふりをする（toDate() だけ持つ）オブジェクト */
function ts(date: Date) {
  return { toDate: () => date };
}

const jst = (iso: string) => new Date(`${iso}+09:00`);

describe('isPushSuspended', () => {
  it('開始前は停止しない', () => {
    expect(isPushSuspended(new Date(PUSH_SUSPENSION_START.getTime() - 1))).toBe(
      false
    );
  });

  it('開始時刻ちょうど〜終了直前は停止中', () => {
    expect(isPushSuspended(PUSH_SUSPENSION_START)).toBe(true);
    expect(isPushSuspended(jst('2026-07-28T06:00:00'))).toBe(true);
    expect(isPushSuspended(new Date(PUSH_SUSPENSION_END.getTime() - 1))).toBe(
      true
    );
  });

  it('8月に入ったら自動的に解除される', () => {
    expect(isPushSuspended(PUSH_SUSPENSION_END)).toBe(false);
    expect(isPushSuspended(jst('2026-08-01T06:00:00'))).toBe(false);
  });
});

describe('isWithinNewUserWindow', () => {
  const now = jst('2026-07-28T07:00:00');

  it('登録当日（0日目）は対象', () => {
    expect(isWithinNewUserWindow(jst('2026-07-28T01:00:00'), now)).toBe(true);
  });

  it('JST 暦日で3日目までは対象', () => {
    expect(isWithinNewUserWindow(jst('2026-07-25T23:00:00'), now)).toBe(true);
  });

  it('4日目は対象外', () => {
    expect(isWithinNewUserWindow(jst('2026-07-24T23:00:00'), now)).toBe(false);
  });

  it('登録日不明（旧スキーマ）は対象外', () => {
    expect(isWithinNewUserWindow(null, now)).toBe(false);
  });

  it('NEW_USER_PUSH_DAYS は3日', () => {
    expect(NEW_USER_PUSH_DAYS).toBe(3);
  });
});

describe('getRegisteredAt', () => {
  it('onboardingStartedAt を優先する', () => {
    const started = jst('2026-07-20T10:00:00');
    const created = jst('2026-07-01T10:00:00');
    expect(
      getRegisteredAt({
        onboardingStartedAt: ts(started),
        createdAt: ts(created),
      })
    ).toEqual(started);
  });

  it('onboardingStartedAt が無ければ createdAt を使う', () => {
    const created = jst('2026-07-01T10:00:00');
    expect(getRegisteredAt({ createdAt: ts(created) })).toEqual(created);
  });

  it('どちらも無ければ null', () => {
    expect(getRegisteredAt({})).toBeNull();
    expect(getRegisteredAt(undefined)).toBeNull();
  });
});

describe('shouldSuppressPush', () => {
  it('停止期間中は既存ユーザーの push を止める', () => {
    const now = jst('2026-07-28T07:00:00');
    const data = { onboardingStartedAt: ts(jst('2026-06-01T10:00:00')) };
    expect(shouldSuppressPush(data, now)).toBe(true);
  });

  it('停止期間中でも登録3日以内は止めない', () => {
    const now = jst('2026-07-28T07:00:00');
    const data = { onboardingStartedAt: ts(jst('2026-07-26T10:00:00')) };
    expect(shouldSuppressPush(data, now)).toBe(false);
  });

  it('停止期間外は誰も止めない（8月に自動復帰）', () => {
    const now = jst('2026-08-03T07:00:00');
    const data = { onboardingStartedAt: ts(jst('2026-06-01T10:00:00')) };
    expect(shouldSuppressPush(data, now)).toBe(false);
  });

  it('登録日不明の旧ユーザーは停止期間中は止める', () => {
    expect(shouldSuppressPush({}, jst('2026-07-28T07:00:00'))).toBe(true);
  });
});

describe('shouldSuppressPushForRegisteredAt', () => {
  it('ms ベースでも同じ判定になる', () => {
    const now = jst('2026-07-28T07:00:00');
    expect(
      shouldSuppressPushForRegisteredAt(
        jst('2026-07-27T10:00:00').getTime(),
        now
      )
    ).toBe(false);
    expect(
      shouldSuppressPushForRegisteredAt(
        jst('2026-07-01T10:00:00').getTime(),
        now
      )
    ).toBe(true);
    expect(shouldSuppressPushForRegisteredAt(null, now)).toBe(true);
  });

  it('停止期間外は常に false', () => {
    expect(
      shouldSuppressPushForRegisteredAt(null, jst('2026-08-05T07:00:00'))
    ).toBe(false);
  });
});

/**
 * 2026-08 の停止（ユーザー指示 2026-08-17「登録後3日分の push 以外は完全にストップ」）。
 *
 * 8/17 時点で 28,459 / 30,000通。このままだと月末に約22,000通の超過
 * （~¥3/通＝約¥66,000）になるため止めた。
 */
describe('2026-08 の停止（登録3日以内だけ配信）', () => {
  const duringAug = jst('2026-08-20T07:00:00');

  it('8/17 から止まっている', () => {
    expect(isPushSuspended(jst('2026-08-16T23:59:00'))).toBe(false);
    expect(isPushSuspended(jst('2026-08-17T00:00:00'))).toBe(true);
    expect(isPushSuspended(duringAug)).toBe(true);
    expect(isPushSuspended(jst('2026-08-31T23:59:00'))).toBe(true);
  });

  it('9/1（枠のリセット）で自動的に戻る', () => {
    expect(isPushSuspended(jst('2026-09-01T00:00:00'))).toBe(false);
  });

  it('登録3日以内には届く／それ以外は止まる', () => {
    // 3日以内（登録日を0日目として0〜3日目）
    expect(
      shouldSuppressPushForRegisteredAt(
        jst('2026-08-18T10:00:00').getTime(),
        duringAug
      )
    ).toBe(false);
    // 4日以上前の登録
    expect(
      shouldSuppressPushForRegisteredAt(
        jst('2026-08-10T10:00:00').getTime(),
        duringAug
      )
    ).toBe(true);
    // 登録日不明（旧スキーマ）は止める側
    expect(shouldSuppressPushForRegisteredAt(null, duringAug)).toBe(true);
  });

  it('7月の救済と範囲が重ならない（どちらが適用されるか一意に決まる）', () => {
    // 7月の停止で一度救済したのに戻ってこなかった人を、再救済しない。
    // これを外すと離脱者が active に戻り、9月の再開時に配信して枠を食う。
    const jul = findSuspensionGrace(jst('2026-07-25T10:00:00'));
    expect(jul?.label).toContain('2026-07');
    const aug = findSuspensionGrace(jst('2026-08-10T10:00:00'));
    expect(aug?.label).toContain('2026-08');
    // 8/1〜8/2 はどちらの対象でもない（配信があったのに解いていない）
    expect(findSuspensionGrace(jst('2026-08-02T10:00:00'))).toBeNull();
  });
});
