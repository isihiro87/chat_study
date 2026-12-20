import { describe, expect, it } from 'vitest';
import {
  detectMubistaIntent,
  hasRecentVideoNotice,
  isVideoNoticeReaction,
} from '../videoNoticeCore';
import { detectQuestionRequest, detectRestartIntent } from '../keywordMatcher';

describe('detectMubistaIntent', () => {
  it.each([
    'ムビスタ',
    '授業動画みたい',
    '授業の動画が見たい',
    '動画で学びたい',
    '動画で勉強したい',
    '動画学習',
  ])('%s は授業動画アプリを開く', (t) =>
    expect(detectMubistaIntent(t)).toBe('explicit')
  );
  it.each(['動画がおもしろかった', '動画を見たよ', '動画見たい'])(
    '%s はあいまい',
    (t) => expect(detectMubistaIntent(t)).toBe('vague')
  );
  it.each(['動画みたよ', 'おもしろかった！', ''])('%s は対象外', (t) =>
    expect(detectMubistaIntent(t)).toBeNull()
  );
});

describe('hasRecentVideoNotice', () => {
  const now = Date.UTC(2026, 11, 20);
  it('14日以内だけ true', () => {
    expect(hasRecentVideoNotice({ sentAtMs: now - 1000 }, now)).toBe(true);
    expect(hasRecentVideoNotice({ sentAtMs: now - 15 * 86400_000 }, now)).toBe(
      false
    );
    expect(hasRecentVideoNotice(undefined, now)).toBe(false);
  });
});

describe('感想・リクエストが出題や再開に取られず AI まで届く', () => {
  it.each([
    '動画おもしろかった！',
    'もっと動画作って',
    '続きが見たい',
    '次の動画まだ？',
    '部活の動画も作ってほしい',
    'つまらない',
    '最高でした',
  ])('%s', (t) => {
    expect(detectQuestionRequest(t)).toBeFalsy();
    expect(detectRestartIntent(t)).toBeFalsy();
  });
});

describe('isVideoNoticeReaction', () => {
  const now = Date.UTC(2026, 11, 20);
  const notice = { sentAtMs: now - 3600_000 };
  it('案内を受け取った人の「また見たい」は動画への反応', () => {
    expect(isVideoNoticeReaction('また見たい', notice, now)).toBe(true);
  });
  it('受け取っていない人や「再開」「またやりたい」は学習再開のまま', () => {
    expect(isVideoNoticeReaction('また見たい', undefined, now)).toBe(false);
    expect(isVideoNoticeReaction('再開', notice, now)).toBe(false);
    expect(isVideoNoticeReaction('またやりたい', notice, now)).toBe(false);
  });
});
