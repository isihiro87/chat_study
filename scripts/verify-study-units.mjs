import { lessonQuestions } from '../src/data/lessonQuiz.ts';
// Run with node --import tsx scripts/verify-study-units.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chatLabel } from '../src/utils/chatSeo.ts';
import * as source from '../src/data/generated/topic-registry.generated.ts';
import {
  chatLoaders,
  contentLoaders,
  topicMetas,
} from '../src/data/studyRegistry.ts';
import { getTopicsByEra } from '../src/data/subjects/registry.ts';
import { typingLink } from '../src/utils/typingLink.ts';
import { chatFigures } from '../src/utils/chatFigures.ts';
const plans = JSON.parse(fs.readFileSync('src/data/studyUnits.json', 'utf8'));
const choice = (q) => q.type !== 'reorder' && q.options?.length === 4;
let questions = 0;
assert.equal(topicMetas.length, Object.keys(chatLoaders).length);
assert.equal(topicMetas.length, Object.keys(contentLoaders).length);
for (const t of source.topicMetas) {
  const units = plans[t.id] ?? [{}];
  const original = await source.chatLoaders[t.chatId]();
  const before = chatFigures(original);
  const expected = (await source.contentLoaders[t.id]()).quiz.questions
    .filter(choice)
    .map((q) => q.id);
  const ids = [],
    rows = [];
  const era = getTopicsByEra(t.eraId);
  const first = era.findIndex((x) => x.id === t.id);
  for (const [i, unit] of units.entries()) {
    const topic = era[first + i];
    assert.equal(topic.name, unit.name ?? t.name, t.id);
    assert.equal(typingLink(topic), typingLink(t));
    const chat = await chatLoaders[topic.chatId]();
    const data = await contentLoaders[topic.id]();
    assert.equal(data.chatId, chat.id);
    assert.equal(chat.content.at(-1).type, 'end', topic.id);
    assert.ok(chat.content.at(-1).points.length, topic.id);
    const qs = data.quiz.questions.filter(choice);
    assert.ok(qs.length, topic.id);
    const focused = lessonQuestions(topic.id, data.quiz.questions);
    assert.ok(focused.length >= 3, topic.id);
    for (const set of [qs, focused]) {
      const seen = new Set();
      for (const q of set) {
        const options = q.options.map(chatLabel);
        const label = topic.id + '/' + q.id;
        assert.ok(options.every(Boolean) && options[q.correctIndex], label);
        assert.equal(new Set(options).size, 4, label);
        const key = JSON.stringify([
          chatLabel(q.question),
          options[q.correctIndex],
        ]);
        assert.ok(!seen.has(key), label);
        seen.add(key);
      }
    }
    ids.push(...qs.map((q) => q.id));
    const after = chatFigures(chat);
    for (const [k, r] of chat.content.slice(0, -1).entries()) {
      const index = rows.length;
      assert.equal(index, (chat.source?.start ?? 0) + k, topic.id);
      assert.equal(
        after.figures.get(k)?.src,
        before.figures.get(index)?.src,
        topic.id
      );
      assert.equal(after.attached.has(k), before.attached.has(index), topic.id);
      rows.push(r.type === 'date' ? 'date' : r);
    }
  }
  assert.deepEqual(ids.sort(), expected.sort(), t.id);
  assert.deepEqual(
    rows,
    original.content.slice(0, -1).map((r) => (r.type === 'date' ? 'date' : r)),
    t.id
  );
  questions += ids.length;
}
console.log({ units: topicMetas.length, questions });
