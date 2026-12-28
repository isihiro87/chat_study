import fs from 'node:fs';
import assert from 'node:assert/strict';
import { algebra } from './algebra.mjs';
import { mathText } from './algebra-format.mjs';
const tex = (s) => mathText(s, (v) => v, true);
const dir = new URL('../../src/data/generated/', import.meta.url);
const boards = new Map(
  fs
    .readFileSync(new URL('algebra-boards.txt', import.meta.url), 'utf8')
    .trim()
    .split(/\r?\n/)
    .map((line) => {
      const [slug, ...parts] = line.split('|');
      assert.equal(parts.length, 6, slug);
      return [slug, parts];
    })
);
const meta = [],
  lessons = {};
const message = (teacher, text) => ({
  type: 'message',
  side: teacher ? 'left' : 'right',
  characterId: teacher ? 'teacher' : 'student',
  text: tex(text),
});
const check = ({ q, index, options, why }) => ({
  type: 'quiz',
  question: tex(q),
  options: options.map((s, i) => ({
    letter: 'ABCD'[i],
    text: tex(s),
    correct: i === index,
  })),
  explanation: tex(why),
});
for (const u of algebra((s) => s).units) {
  const slug = u.id.split('/')[1],
    id = u.chatId,
    grade = Number(u.grade.at(-1));
  const [ask, tip, task, follow, why, result] = u.dialog;
  assert(follow, slug);
  const [first, middle, last, prompt, reply, insight] = boards.get(slug);
  const [one, two, ...practice] = u.bank;
  const points = [tex(tip), tex(insight)];
  meta.push({ id, grade, name: u.name, field: u.field, path: u.path });
  lessons[id] = {
    content: [
      { type: 'date', text: u.name },
      message(false, ask),
      message(true, tip),
      { type: 'narrator', text: tex(task) },
      message(false, follow),
      message(true, why),
      message(false, result),
      check(one),
      { type: 'date', text: 'もう一歩・' + u.field },
      { type: 'narrator', text: tex(first) },
      message(true, prompt),
      message(false, reply),
      {
        type: 'whiteboard',
        title: u.name,
        steps: [first, middle, last].map((s, i) => ({
          formula: tex(s),
          isResult: i === 2,
        })),
      },
      message(true, insight),
      { type: 'summary-point', text: points[0] },
      check(two),
      { type: 'end', points },
    ],
    questions: practice.slice(0, 10).map((r) => ({
      id: 'alg-' + r.key,
      question: tex(r.q),
      correctIndex: r.index,
      options: r.options.map(tex),
      explanation: tex(r.why),
    })),
  };
}
for (const [file, data] of Object.entries({
  'algebra-index': meta,
  'algebra-lessons': lessons,
}))
  fs.writeFileSync(new URL(file + '.json', dir), JSON.stringify(data) + '\n');
