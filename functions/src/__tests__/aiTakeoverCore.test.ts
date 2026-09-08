// @vitest-environment node
/**
 * 運営の代理対応（AI応答の一時停止）の判定。
 *
 * ⚠️ ここが壊れると、**生徒が延々と無視される**（止まったまま戻らない）か、
 *    **人が話している最中に AI が割り込む**（止まらない）。どちらも会話が壊れる。
 */
import { describe, expect, it } from 'vitest';
import {
  TAKEOVER_DURATION_MS,
  endTakeover,
  isTakeoverActive,
  needsStudentNotice,
  readTakeover,
  remainingMinutes,
  startTakeover,
  toLineUserId,
} from '../aiTakeoverCore';

const NOW = new Date('2026-08-17T20:00:00+09:00').getTime();
const ADMIN = 'U429b1d951fc7236c9e8e85e5ca96b910';

describe('isTakeoverActive', () => {
  it('期限が未来なら対応中', () => {
    expect(isTakeoverActive({ pausedUntilMs: NOW + 1000 }, NOW)).toBe(true);
  });

  it('期限が過去・同時刻なら対応中でない（自動で戻る）', () => {
    expect(isTakeoverActive({ pausedUntilMs: NOW - 1 }, NOW)).toBe(false);
    expect(isTakeoverActive({ pausedUntilMs: NOW }, NOW)).toBe(false);
  });

  it('値が無い・壊れていても落ちず false（＝AIは動く）', () => {
    for (const raw of [
      undefined,
      null,
      {},
      'x',
      42,
      { pausedUntilMs: 'abc' },
    ]) {
      expect(isTakeoverActive(raw, NOW)).toBe(false);
    }
  });
});

describe('startTakeover', () => {
  it('押した時刻から既定時間だけ止める', () => {
    const s = startTakeover(undefined, NOW, ADMIN);
    expect(s.pausedUntilMs).toBe(NOW + TAKEOVER_DURATION_MS);
    expect(s.startedAtMs).toBe(NOW);
    expect(s.byAdmin).toBe(ADMIN);
    expect(isTakeoverActive(s, NOW)).toBe(true);
  });

  it('対応中に押し直すと延長される（開始時刻は最初のまま）', () => {
    const first = startTakeover(undefined, NOW, ADMIN);
    const later = NOW + 30 * 60 * 1000;
    const second = startTakeover(first, later, ADMIN);
    expect(second.startedAtMs).toBe(NOW); // 最初の開始時刻を保つ
    expect(second.pausedUntilMs).toBe(later + TAKEOVER_DURATION_MS);
  });

  it('期限切れのあとに押すと開始時刻が新しくなる', () => {
    const old = startTakeover(undefined, NOW, ADMIN);
    const muchLater = NOW + TAKEOVER_DURATION_MS + 1;
    const again = startTakeover(old, muchLater, ADMIN);
    expect(again.startedAtMs).toBe(muchLater);
  });

  it('延長すると生徒への「まだ見てるよ」がもう一度届く', () => {
    // noticeSentForMs を引き継がない＝新しい期間ではもう一度返す。
    const first = startTakeover(undefined, NOW, ADMIN);
    const notified = { ...first, noticeSentForMs: first.pausedUntilMs };
    expect(needsStudentNotice(notified, NOW)).toBe(false);
    const extended = startTakeover(notified, NOW + 1000, ADMIN);
    expect(needsStudentNotice(extended, NOW + 1000)).toBe(true);
  });
});

describe('endTakeover', () => {
  it('即座にAIへ戻す', () => {
    const s = endTakeover(NOW);
    expect(isTakeoverActive(s, NOW)).toBe(false);
  });
});

describe('needsStudentNotice', () => {
  it('対応中でなければ返さない', () => {
    expect(needsStudentNotice({ pausedUntilMs: NOW - 1 }, NOW)).toBe(false);
  });

  it('その期間で未通知なら1回返す', () => {
    const s = startTakeover(undefined, NOW, ADMIN);
    expect(needsStudentNotice(s, NOW)).toBe(true);
  });

  it('同じ期間では2回目を返さない（人の返信とぶつからせない）', () => {
    const s = startTakeover(undefined, NOW, ADMIN);
    expect(
      needsStudentNotice({ ...s, noticeSentForMs: s.pausedUntilMs }, NOW)
    ).toBe(false);
  });
});

describe('remainingMinutes', () => {
  it('切り上げで残り分を返す', () => {
    expect(remainingMinutes({ pausedUntilMs: NOW + 61_000 }, NOW)).toBe(2);
    expect(remainingMinutes({ pausedUntilMs: NOW + 60_000 }, NOW)).toBe(1);
  });

  it('対応中でなければ0', () => {
    expect(remainingMinutes({ pausedUntilMs: NOW - 1 }, NOW)).toBe(0);
    expect(remainingMinutes(undefined, NOW)).toBe(0);
  });
});

describe('toLineUserId', () => {
  it('line: 接頭辞を外す（ADMIN_LINE_USER_IDS と突き合わせるため）', () => {
    expect(toLineUserId(`line:${ADMIN}`)).toBe(ADMIN);
    expect(toLineUserId(ADMIN)).toBe(ADMIN);
  });
});

describe('readTakeover', () => {
  it('壊れた値は undefined に落として返す', () => {
    const s = readTakeover({ pausedUntilMs: NaN, byAdmin: 123 });
    expect(s.pausedUntilMs).toBeUndefined();
    expect(s.byAdmin).toBeUndefined();
  });
});
