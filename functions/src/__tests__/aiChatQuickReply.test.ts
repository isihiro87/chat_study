// @vitest-environment node
/**
 * AI 応答に添える Quick Reply の組み立て。
 *
 * postback の `data` は `lineWebhook.handlePostback` に**実在するタイプ**でなければ
 * 押しても何も起きない（＝取りこぼしが増える）。ここで固定しておく。
 */
import { describe, it, expect } from 'vitest';

import {
  buildIntentQuickReply,
  buildFallbackQuickReply,
  MAX_QUICK_REPLY_ITEMS,
  type QuickReplyUrls,
} from '../aiChatQuickReply';

const URLS: QuickReplyUrls = {
  units: 'https://liff.line.me/units-test',
  contact: 'https://liff.line.me/contact-test',
};

/** チップの action をまとめて取り出す（アサーション用）。 */
function actions(text: string): Array<Record<string, string>> {
  return buildIntentQuickReply(text, URLS)?.items.map((i) => i.action) ?? [];
}

describe('buildIntentQuickReply: 既存の3意図（回帰防止）', () => {
  it('設定変更', () => {
    expect(actions('配信時刻を変更したい')).toContainEqual(
      expect.objectContaining({ type: 'message', text: '設定変更' })
    );
  });

  it('出題範囲設定', () => {
    expect(actions('まだ習ってない範囲が出る')).toContainEqual(
      expect.objectContaining({ data: 'type=scope_start' })
    );
  });

  it('1問解く', () => {
    expect(actions('問題ちょうだい')).toContainEqual(
      expect.objectContaining({ data: 'type=extra_question&src=ai_chat' })
    );
  });
});

describe('buildIntentQuickReply: 2026-07-26 に追加した意図', () => {
  it('苦手・復習 → 苦手を復習', () => {
    for (const text of [
      '苦手な単元を復習したい',
      'まちがえた問題やり直したい',
    ]) {
      expect(actions(text)).toContainEqual(
        expect.objectContaining({ data: 'type=weak_review' })
      );
    }
  });

  it('暗記カード・じっくり → じっくり学ぶ（uri）', () => {
    expect(actions('暗記カードで覚えたい')).toContainEqual(
      expect.objectContaining({ type: 'uri', uri: URLS.units })
    );
  });

  it('配信が多い → ブロックではなく「おやすみ」へ逃がす', () => {
    for (const text of ['通知がうるさい', 'もう送らないでほしい']) {
      expect(actions(text)).toContainEqual(
        expect.objectContaining({ data: 'type=pause_delivery' })
      );
    }
  });

  it('再開したい → 配信を再開', () => {
    expect(actions('また問題を届けてほしい、再開したい')).toContainEqual(
      expect.objectContaining({ data: 'type=resume_delivery' })
    );
  });

  it('不具合 → お問い合わせ（uri）', () => {
    expect(actions('ボタンが動かないんだけど')).toContainEqual(
      expect.objectContaining({ type: 'uri', uri: URLS.contact })
    );
  });
});

describe('buildIntentQuickReply: 件数と該当なし', () => {
  it('関係ない話題ではチップを出さない', () => {
    expect(
      buildIntentQuickReply('織田信長ってどんな人？', URLS)
    ).toBeUndefined();
  });

  it('たくさん当たっても3件までに絞る', () => {
    const q = buildIntentQuickReply(
      '設定変更して範囲も変えたいし問題も解きたいし苦手も復習したい。暗記カードもやりたい',
      URLS
    );
    expect(q?.items.length).toBe(MAX_QUICK_REPLY_ITEMS);
  });
});

describe('buildFallbackQuickReply（上限到達・エラー時の出口）', () => {
  it('AI 以外で続けられる3つを出す', () => {
    const items = buildFallbackQuickReply(URLS).items;
    expect(items.length).toBe(3);
    const datas = items.map((i) => i.action.data ?? i.action.uri);
    expect(datas).toEqual([
      'type=extra_question&src=ai_chat',
      'type=weak_review',
      URLS.units,
    ]);
  });
});

/**
 * AI の応答からもチップを出す（2026-08-06）。
 *
 * 実会話で最大の損失は「AI が正しく操作を案内しても、ユーザーがその操作をしない」
 * ことだった。AI がボタン名を出したら、そのボタンを出す。
 */
describe('buildIntentQuickReply（AI の応答からの操作提案）', () => {
  /** ユーザー発話にはキーワードが無く、AI の応答にだけ操作名がある状況。 */
  function aiActions(
    userText: string,
    modelText: string
  ): Array<Record<string, string>> {
    return (
      buildIntentQuickReply(userText, URLS, modelText)?.items.map(
        (i) => i.action
      ) ?? []
    );
  }

  it('発話に手がかりが無くても、AI が案内した操作のボタンが出る', () => {
    // 「テストが近い」だけでは従来チップは出なかった
    expect(actions('もうすぐテストなんだけどどうしよう')).toEqual([]);

    const list = aiActions(
      'もうすぐテストなんだけどどうしよう',
      'まずは「出題範囲設定」で習ったところを選ぶといいよ！'
    );
    expect(list.map((a) => a.data)).toContain('type=scope_start');
  });

  it('「苦手を復習」を案内したらそのボタンが出る', () => {
    const list = aiActions(
      'まえより点数下がっちゃった',
      '大丈夫だよ。「苦手を復習」からまちがえた問題をやり直してみよう'
    );
    expect(list.map((a) => a.data)).toContain('type=weak_review');
  });

  it('「じっくり学ぶ」を案内したら LIFF の URL が出る', () => {
    const list = aiActions(
      '暗記のコツ教えて',
      '「じっくり学ぶ」がおすすめだよ'
    );
    expect(list.map((a) => a.uri)).toContain(URLS.units);
  });

  it('AI の案内がユーザー発話由来のチップより先に来る（案内を空振りさせない）', () => {
    const list = aiActions(
      '問題がもっと解きたい', // 発話由来 → 1問解く
      '「出題範囲設定」で範囲を決めてからにしよう' // AI の案内 → 範囲設定
    );
    expect(list[0].data).toBe('type=scope_start');
  });

  it('同じボタンが重複しない', () => {
    const list = aiActions('苦手を復習したい', '「苦手を復習」を押してみて');
    const weak = list.filter((a) => a.data === 'type=weak_review');
    expect(weak).toHaveLength(1);
  });

  it('ボタン名を書いていないふつうの説明では誤爆しない', () => {
    // 「問題」という語は AI の説明文に頻出する。緩く拾うと毎回チップが出てしまう。
    const list = aiActions(
      '鎌倉幕府っていつできたの？',
      '鎌倉幕府の成立には1185年説と1192年説があるよ。この問題は学者によって考え方がちがうんだ。'
    );
    expect(list).toEqual([]);
  });

  it('modelText を渡さなければ従来どおり（後方互換）', () => {
    expect(buildIntentQuickReply('苦手を復習したい', URLS)?.items).toHaveLength(
      1
    );
  });

  it('最大3件は AI 由来でも守る', () => {
    const list = aiActions(
      'いろいろ教えて',
      '「出題範囲設定」「苦手を復習」「じっくり学ぶ」「1問解く」が使えるよ'
    );
    expect(list.length).toBeLessThanOrEqual(MAX_QUICK_REPLY_ITEMS);
  });

  it('AI が「学年・教科を変更」と案内したらそのボタンが出る', () => {
    // 実会話で AI はリッチメニューの実ラベルを書いていたのに、ルール側が
    // `/設定変更/` しか見ておらずボタンが出ていなかった（69件）。
    const list = aiActions(
      '理科できる？',
      '理科も勉強できるよ！教科を変えたいときは、メニューの「設定・サポート」にある「学年・教科を変更」ボタンからできるよ。'
    );
    expect(list.map((a) => a.data)).toContain(
      'type=change_learning&src=ai_chat'
    );
  });

  it('「学年・教科」の言い回しの揺れも拾う', () => {
    for (const modelText of [
      'メニューから「学年・教科」を設定すると、きみに合わせた問題が届くようになるよ',
      '学年や教科を変えたいときは、メニューの「設定・サポート」にあるボタンからどうぞ',
    ]) {
      expect(
        aiActions('また変えれる？', modelText).map((a) => a.data)
      ).toContain('type=change_learning&src=ai_chat');
    }
  });

  it('「教科を変更」だけの説明文では誤爆しない（実ラベルのときだけ拾う）', () => {
    const list = aiActions(
      'いま何の教科やってるんだっけ',
      'いまは歴史で登録されているよ。教科を変更したいときは教えてね。'
    );
    expect(list).toEqual([]);
  });
});

/**
 * 教科名の直指定（2026-08-15 追加）。
 *
 * 生徒は「教科」という単語を使わない（「理科がしたい」「歴史に変更したい」）。
 * 実測（2026-08-06〜15 の全会話）では該当する発話 56件のうち、
 * 従来の `設定変更` 判定で拾えたのは **0件**だった。
 */
describe('buildIntentQuickReply: 教科名の直指定', () => {
  it('教科名＋希望の言い方で「学年・教科を変更」が出る', () => {
    for (const text of [
      '数学がやりたいです',
      '歴史に変更したい',
      '理科お願い',
      '理科がしたい',
      '理科できる？',
      '数学やる',
      '社会したい',
      '英語したい',
    ]) {
      expect(actions(text)).toContainEqual(
        expect.objectContaining({ data: 'type=change_learning&src=ai_chat' })
      );
    }
  });

  it('「全教科」は長さに関係なく拾う', () => {
    expect(actions('全教科')).toContainEqual(
      expect.objectContaining({ data: 'type=change_learning&src=ai_chat' })
    );
  });

  it('長文の内容質問では出ない（チップ枠を潰さない）', () => {
    // 教科名は内容の質問にも出る。ここで変更チップを出すと的外れ。
    const list = actions(
      '英語の現在完了について、わかりやすく教えてほしいんだけど、経験と完了のちがいがよく分からなくて困っています'
    );
    expect(list.map((a) => a.data)).not.toContain(
      'type=change_learning&src=ai_chat'
    );
  });

  it('教科名が無ければ出ない', () => {
    expect(actions('やる気がでない')).toEqual([]);
  });

  it('既存の「設定変更」判定は残っている（回帰防止）', () => {
    // 配信時刻もまとめて変えたい層はこれまでどおり設定変更へ流す。
    expect(actions('教科を変更したい')).toContainEqual(
      expect.objectContaining({ type: 'message', text: '設定変更' })
    );
  });
});
