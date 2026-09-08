// @vitest-environment node

import { describe, it, expect } from 'vitest';
import {
  UNANSWERED_LIMIT_ONBOARDING,
  UNANSWERED_LIMIT_REGULAR,
  unansweredLimit,
  shouldDeliverNow,
  reachesStop,
  touchpointForDaysSinceStop,
  WINBACK_AFTER_STOP,
} from '../deliveryEngagement';

describe('しきい値', () => {
  it('オンボ期間中のほうが寛容', () => {
    expect(UNANSWERED_LIMIT_ONBOARDING).toBeGreaterThan(
      UNANSWERED_LIMIT_REGULAR
    );
    expect(unansweredLimit(true)).toBe(5);
    expect(unansweredLimit(false)).toBe(3);
  });
});

describe('shouldDeliverNow', () => {
  it('週1（卒業後）は3回連続で無回答になったら止める', () => {
    expect(shouldDeliverNow(0, false)).toBe(true);
    expect(shouldDeliverNow(2, false)).toBe(true);
    expect(shouldDeliverNow(3, false)).toBe(false);
    expect(shouldDeliverNow(10, false)).toBe(false);
  });

  it('オンボ期間中は5回まで送る', () => {
    expect(shouldDeliverNow(3, true)).toBe(true);
    expect(shouldDeliverNow(4, true)).toBe(true);
    expect(shouldDeliverNow(5, true)).toBe(false);
  });

  it('フィールド未定義は 0 とみなして送る（無言で消えないため）', () => {
    // ここを false に倒すと、新規ユーザーが配信対象から静かに漏れる
    expect(shouldDeliverNow(undefined, false)).toBe(true);
    expect(shouldDeliverNow(null, false)).toBe(true);
    expect(shouldDeliverNow(NaN, false)).toBe(true);
  });
});

describe('reachesStop', () => {
  it('この配信を数えた結果しきい値に届いたら true', () => {
    expect(reachesStop(2, false)).toBe(false);
    expect(reachesStop(3, false)).toBe(true);
    expect(reachesStop(4, true)).toBe(false);
    expect(reachesStop(5, true)).toBe(true);
  });
});

describe('Win-back（配信停止からの経過日）', () => {
  it('タッチポイントは3つ（day5/day10 の追撃は廃止）', () => {
    expect(WINBACK_AFTER_STOP).toHaveLength(3);
    expect(WINBACK_AFTER_STOP.map((s) => s.touchpoint)).toEqual([
      'day3',
      'day7',
      'day14',
    ]);
  });

  it('所定の日だけ送る', () => {
    expect(touchpointForDaysSinceStop(1)).toBe('day3');
    expect(touchpointForDaysSinceStop(5)).toBe('day7');
    expect(touchpointForDaysSinceStop(12)).toBe('day14');
  });

  it('それ以外の日は送らない', () => {
    for (const d of [0, 2, 3, 4, 6, 11, 13, 30]) {
      expect(touchpointForDaysSinceStop(d)).toBeNull();
    }
  });
});
