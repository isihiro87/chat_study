// @vitest-environment node
/**
 * 2026-08 配信枠ひっ迫おしらせの掲出条件と本文を固定する。
 *
 * ⚠️ このおしらせの最重要要件は「**配信枠を1通も使わない**」こと。
 *    枠が無いことを伝えるために枠を使うのは本末転倒なので、
 *    push 経路を足そうとしたらレビューで気づけるようコメントで残す。
 */
import { describe, expect, it } from 'vitest';
import {
  QUOTA_NOTICE_END,
  QUOTA_NOTICE_START,
  QUOTA_NOTICE_TEXT,
  isQuotaNoticeWindow,
  shouldSendQuotaNotice,
} from '../quotaNotice';

const inWindow = new Date('2026-08-20T12:00:00+09:00');

const base = { now: inWindow, alreadySent: false, isWorkbookAnswer: false };

describe('isQuotaNoticeWindow', () => {
  it('開始ちょうどは入り、終了ちょうどは入らない', () => {
    expect(isQuotaNoticeWindow(QUOTA_NOTICE_START)).toBe(true);
    expect(isQuotaNoticeWindow(new Date(QUOTA_NOTICE_END.getTime() - 1))).toBe(
      true
    );
    expect(isQuotaNoticeWindow(QUOTA_NOTICE_END)).toBe(false);
  });

  it('開始前は出さない', () => {
    expect(isQuotaNoticeWindow(new Date('2026-08-16T23:59:59+09:00'))).toBe(
      false
    );
  });

  it('月が変わったら自動で止まる（本文が「今月」なので消し忘れを仕組みで防ぐ）', () => {
    expect(isQuotaNoticeWindow(new Date('2026-09-01T00:00:01+09:00'))).toBe(
      false
    );
  });
});

describe('shouldSendQuotaNotice', () => {
  it('期間内・未送信・通常の回答なら出す', () => {
    expect(shouldSendQuotaNotice(base)).toBe(true);
  });

  it('1人1回だけ（1日に何問も解く人へ毎回出さない）', () => {
    expect(shouldSendQuotaNotice({ ...base, alreadySent: true })).toBe(false);
  });

  it('つづもんのワーク演習中には出さない（別サービスの文言を混ぜない）', () => {
    expect(shouldSendQuotaNotice({ ...base, isWorkbookAnswer: true })).toBe(
      false
    );
  });

  it('期間外は出さない', () => {
    expect(
      shouldSendQuotaNotice({
        ...base,
        now: new Date('2026-09-05T12:00:00+09:00'),
      })
    ).toBe(false);
  });
});

describe('QUOTA_NOTICE_TEXT', () => {
  it('おわびと、続けられる手段を両方書く', () => {
    expect(QUOTA_NOTICE_TEXT).toContain('ごめんね');
    expect(QUOTA_NOTICE_TEXT).toContain('配信ワク');
    // ⚠️ できないことだけ言って終わらない。学習が止まらない手を必ず出す
    expect(QUOTA_NOTICE_TEXT).toContain('1問解く');
    expect(QUOTA_NOTICE_TEXT).toContain('苦手を復習');
  });

  it('一部有料化の検討を伝える（ただし募集ではない）', () => {
    expect(QUOTA_NOTICE_TEXT).toContain('一部を有料にすることも考えている');
    expect(QUOTA_NOTICE_TEXT).toContain('まだ何も決まっていない');
    expect(QUOTA_NOTICE_TEXT).toContain('きみがすることは何もない');
  });

  it('赤字で続けてきたこと・限界であることを正直に書く', () => {
    expect(QUOTA_NOTICE_TEXT).toContain('ずっと赤字で続けてきた');
    expect(QUOTA_NOTICE_TEXT).toContain('もう限界');
  });

  it('⚠️ 赤字の話で子どもに責任を負わせない（お願い・催促にしない）', () => {
    // 「助けて」「支えて」「お願い」は、中学生に払う判断を迫ることになる。
    expect(QUOTA_NOTICE_TEXT).not.toMatch(
      /助けて|支えて|お願いします|協力して/
    );
    expect(QUOTA_NOTICE_TEXT).toContain('きみがすることは何もない');
  });

  it('⚠️ いま使っているものは無料のまま、と明言する', () => {
    // 有料化の話だけすると「いま使えているものが取り上げられる」と読まれる。
    // 不安にさせないための打ち消しなので、消さないこと。
    expect(QUOTA_NOTICE_TEXT).toContain(
      'いまきみが使っているものは、これからも無料のまま'
    );
    expect(QUOTA_NOTICE_TEXT).toContain('週1回の問題の配信');
    expect(QUOTA_NOTICE_TEXT).toContain('1問解く');
    expect(QUOTA_NOTICE_TEXT).toContain('じっくり学ぶ');
  });

  it('⚠️ 値段・時期・申し込み先を書かない（まだ決まっていないのでうそになる）', () => {
    expect(QUOTA_NOTICE_TEXT).not.toMatch(/\d{3,4}\s*円/);
    expect(QUOTA_NOTICE_TEXT).not.toMatch(/来月|9月|再来月|まもなく|近日/);
    expect(QUOTA_NOTICE_TEXT).not.toMatch(/https?:\/\//);
    expect(QUOTA_NOTICE_TEXT).not.toMatch(/申し?込|お申し込み/);
  });

  it('LINE で崩れる Markdown を使わない', () => {
    expect(QUOTA_NOTICE_TEXT).not.toContain('**');
    expect(QUOTA_NOTICE_TEXT).not.toMatch(/^#/m);
    expect(QUOTA_NOTICE_TEXT).not.toMatch(/^[-*]\s/m);
  });

  it('サービス名の略称を作らない・断定しすぎない', () => {
    expect(QUOTA_NOTICE_TEXT).not.toContain('ちゃすた');
    // 「今月はぜったい届かない」と言い切らない（枠が戻る可能性を残す）
    expect(QUOTA_NOTICE_TEXT).not.toContain('ぜったい');
    expect(QUOTA_NOTICE_TEXT).toContain('むずかしくなりそう');
  });
});
