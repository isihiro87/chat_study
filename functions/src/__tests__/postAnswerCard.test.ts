// @vitest-environment node
/**
 * 回答後の「つづけて学ぼう」カードの**見た目の階層**を固定する。
 *
 * ⚠️ このカードはボタンが増えやすい面（イラスト・暗記・もう一問・AI…）。
 *    2026-08 に**同じアンバーの全幅ボタンが3つ縦に並び**、
 *    「どれも同じに見えて選べない」状態になった（実機で確認）。
 *
 *    再発防止のルールは1つだけ:
 *    **塗りつぶし（style: primary）は1枚のカードに1つまで。**
 *    ボタンを足すときは必ずセカンダリ（白地＋グレー枠線）側に足すこと。
 */
import { describe, expect, it } from 'vitest';
import { buildPostAnswerNextStepFlexMessage } from '../lineWebhook';
import { MATERIAL_SETS } from '../generated/material-carousel-index.generated';

/** イラストがそろっている単元（索引の先頭）。 */
const TOPIC_WITH_MATERIAL = Object.keys(MATERIAL_SETS)[0];
const TOPIC_WITHOUT_MATERIAL = 'イラストがまだ無い単元';

/** カード本体のボタン列を取り出す。 */
function rows(message: unknown): Array<Record<string, unknown>> {
  const m = message as {
    contents: { body: { contents: Array<{ contents?: unknown[] }> } };
  };
  return (m.contents.body.contents[1].contents ?? []) as Array<
    Record<string, unknown>
  >;
}

/** 塗りつぶしボタン（style: primary）だけ。 */
function filled(message: unknown): Array<Record<string, unknown>> {
  return rows(message).filter(
    (r) => r.type === 'button' && r.style === 'primary'
  );
}

/** ラベル一覧（枠線ボタンは box の中の button から拾う）。 */
function labels(message: unknown): string[] {
  return rows(message)
    .flatMap((r) => {
      if (r.type === 'button') return [r.action as { label: string }];
      if (r.type === 'box')
        return ((r.contents as Array<{ action?: { label: string } }>) ?? [])
          .map((c) => c.action)
          .filter(Boolean) as Array<{ label: string }>;
      return [];
    })
    .map((a) => a.label);
}

describe('回答後カード: ボタンの階層', () => {
  const cases = [
    { name: 'イラストあり', topicName: TOPIC_WITH_MATERIAL },
    { name: 'イラストなし', topicName: TOPIC_WITHOUT_MATERIAL },
    {
      name: '数学（暗記カード無し）',
      topicName: TOPIC_WITHOUT_MATERIAL,
      subject: 'math',
    },
  ];

  for (const c of cases) {
    it(`${c.name}: 塗りつぶしボタンは1つだけ`, () => {
      const list = filled(
        buildPostAnswerNextStepFlexMessage({
          topicName: c.topicName,
          subject: c.subject,
        })
      );
      expect(list).toHaveLength(1);
      // 塗りはアクセント色（design-guide.md のアンバー）。
      expect(list[0].color).toBe('#F59E0B');
    });
  }

  it('イラストがある単元では「イラストで流れを確認」が主ボタン', () => {
    const msg = buildPostAnswerNextStepFlexMessage({
      topicName: TOPIC_WITH_MATERIAL,
    });
    expect((filled(msg)[0].action as { label: string }).label).toContain(
      'イラストで流れを確認'
    );
  });

  it('イラストが無い単元では「もう一問解く」が主ボタン（学習の起点だから）', () => {
    const msg = buildPostAnswerNextStepFlexMessage({
      topicName: TOPIC_WITHOUT_MATERIAL,
    });
    expect((filled(msg)[0].action as { label: string }).label).toContain(
      'もう一問解く'
    );
  });

  it('主ボタン以外は白地＋グレー枠線（アンバーで塗らない）', () => {
    const outlined = rows(
      buildPostAnswerNextStepFlexMessage({ topicName: TOPIC_WITH_MATERIAL })
    ).filter((r) => r.type === 'box');
    expect(outlined.length).toBeGreaterThan(0);
    for (const box of outlined) {
      expect(box.borderColor).toBe('#E5E7EB');
      expect(box.backgroundColor).toBe('#FFFFFF');
    }
  });

  it('「学習を続ける」群と「質問する」群を区切り線で分ける', () => {
    const list = rows(
      buildPostAnswerNextStepFlexMessage({ topicName: TOPIC_WITH_MATERIAL })
    );
    const sep = list.findIndex((r) => r.type === 'separator');
    expect(sep).toBeGreaterThan(0);
    // 区切り線より下は AI だけ。
    const after = list.slice(sep + 1);
    expect(after).toHaveLength(1);
    expect((after[0].action as { label: string }).label).toContain('AIに質問');
  });

  it('同じ操作のボタンを二重に出さない', () => {
    for (const c of cases) {
      const list = labels(
        buildPostAnswerNextStepFlexMessage({
          topicName: c.topicName,
          subject: c.subject,
        })
      );
      expect(new Set(list).size).toBe(list.length);
    }
  });

  it('topicName が無ければカード自体を出さない', () => {
    expect(buildPostAnswerNextStepFlexMessage({})).toBeNull();
  });
});
