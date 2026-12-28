import { parallelCut } from './geometry-figures.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import katex from 'katex';
import { extra } from './workbook-items.mjs';
const read = (p) => fs.readFileSync(new URL(p, import.meta.url), 'utf8');
const json = (p) => JSON.parse(read(p));
const plan = json('../../src/data/studyUnits.json');
const texts = new Map(
  read('workbook-dialogues.txt')
    .trim()
    .split(/\r?\n/)
    .map((l) => {
      const [k, ...t] = l.split('|');
      return [k, t];
    })
);

function sourceBank() {
  const bank = new Map();
  const root = new URL('../../data/content/math/', import.meta.url);
  for (const grade of [1, 2, 3]) {
    const base = new URL('grade' + grade + '/', root);
    for (const dir of fs.readdirSync(base).filter((n) => /^\d-/.test(n))) {
      const path = new URL(dir + '/', base);
      for (const f of fs.readdirSync(path).filter((n) => n.endsWith('.json'))) {
        const topic = JSON.parse(fs.readFileSync(new URL(f, path), 'utf8'));
        bank.set(topic.topicId, topic);
      }
    }
  }
  return bank;
}
export function workbook() {
  const bank = sourceBank();
  const result = [],
    gradeNos = [0, 0, 0, 0],
    chapterNos = [0, 0, 0, 0];
  let current;
  for (const line of read('math-workbook.txt').trim().split(/\r?\n/)) {
    if (line.startsWith('#')) {
      const grade = Number(line[1]),
        chapter = ++chapterNos[grade],
        slug = chapter <= (grade === 2 ? 3 : 4) ? 'algebra' : 'geometry';
      const path =
        '/practice/qa/' + slug + '/chu' + grade + '/chapter-' + chapter + '/';
      current = {
        grade,
        chapter,
        slug,
        path,
        title: line.slice(3),
        sections: [],
      };
      result.push(current);
      continue;
    }
    const { grade, slug } = current;
    const [name, chats, drills, sets] = line.split('|');
    const order = ++gradeNos[grade];
    const prefix = 'math-g' + grade + '-';
    const practice = drills.split(' ').filter(Boolean);
    const links = chats.split(' ').flatMap((key) => {
      if (key.startsWith('+')) return ['math-work-' + key.slice(1)];
      if (practice.includes(key) && slug === 'geometry')
        return ['math-geometry-' + key];
      const base = prefix + key.split(/[.*]/)[0];
      if (key.endsWith('*'))
        return (plan[base] ?? [{}]).map(
          (_, i) => base + (i ? '-unit-' + (i + 1) : '')
        );
      return [base + (key.includes('.') ? '-unit-' + key.split('.')[1] : '')];
    });
    for (const drill of practice) {
      const link = 'math-' + slug + '-' + drill;
      if (!links.includes(link)) links.push(link);
    }
    const rows = [];
    for (const set of sets.split(' ')) {
      if (set.startsWith('@')) {
        extra(set.slice(1)).forEach((q, i) =>
          rows.push({ ...q, id: 'work-' + set.slice(1) + '-' + (i + 1) })
        );
        continue;
      }
      const [k, numbers] = set.split(':');
      const src = bank.get(prefix + k);
      assert(src, k);
      for (const range of numbers.split(',')) {
        const [from, to = from] = range.split('-').map(Number);
        for (let n = from; n <= to; n++) {
          const q = src.quiz.questions[n - 1];
          assert(q, set);
          if (
            q.image ||
            /下の図|右の図|次の図|下のグラフ|右のグラフ|下の表|右の表/.test(
              q.question
            )
          )
            continue;
          assert.equal(q.options.length, 4, q.id);
          assert(q.explanation, q.id);
          rows.push({
            ...q,
            id: 'work-' + q.id,
            question:
              k === 'plane-construction' && n === 11
                ? '正三角形を作図した。1つの内角は何度？'
                : q.question,
          });
        }
      }
    }
    const path = current.path + 'lesson-' + order + '/';
    current.sections.push({ name, order, links, practice, rows, path });
  }
  for (const c of result)
    if (c.sections.length === 1) c.path = c.sections[0].path;
  assert.deepEqual(gradeNos, [0, 25, 23, 21]);
  return result;
}
export function generateWorkbook(dir) {
  const chapters = workbook(),
    newTopics = [],
    lessons = {};
  for (const c of chapters)
    for (const s of c.sections) {
      const id = s.links[0];
      if (!id.startsWith('math-work-')) continue;
      const parts = texts.get(id.slice(10));
      assert.equal(parts?.length, 6, id);
      const [ask, tip, task, reply, reason, summary] = parts;
      const msg = (text, student = false) => ({
        type: 'message',
        side: student ? 'right' : 'left',
        characterId: student ? 'student' : 'teacher',
        text,
      });
      const check = (q) => ({
        type: 'quiz',
        question: q.question,
        options: q.options.map((text, i) => ({
          letter: 'ABCD'[i],
          text,
          correct: q.correctIndex === i,
        })),
        explanation: q.explanation,
      });
      const list = s.rows.map((r, j) => {
        const options = [...r.options],
          pos = (j * 3 + s.order) % 4;
        [options[r.correctIndex], options[pos]] = [
          options[pos],
          options[r.correctIndex],
        ];
        return {
          id: r.id,
          question: r.question,
          options,
          correctIndex: pos,
          explanation: r.explanation,
        };
      });
      assert(list.length >= 5, id);
      newTopics.push({
        id,
        name: s.name,
        grade: c.grade,
        field: c.title,
        path: s.path,
      });
      lessons[id] = {
        questions: list.slice(0, 10),
        content: [
          { type: 'date', text: s.name },
          msg(ask, true),
          msg(tip),
          msg(task),
          msg(reply, true),
          msg(reason),
          check(list[0]),
          { type: 'summary-point', text: summary },
          check(list.at(-1)),
          { type: 'end', points: [summary, reason] },
        ],
      };
    }
  const index = chapters.map((c) => ({
    ...c,
    sections: c.sections.map(({ rows, practice, ...s }) => s),
  }));
  for (const [name, data] of Object.entries({
    'math-workbook': index,
    'work-index': newTopics,
    'work-lessons': lessons,
  }))
    fs.writeFileSync(new URL(name + '.json', dir), JSON.stringify(data) + '\n');
}
const esc = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
function render(s) {
  return s
    .split('$')
    .map((t, i) => {
      if (i % 2 === 0) return esc(t);
      const formula = katex
        .renderToString(t, { output: 'mathml', strict: 'ignore' })
        .replace(/<annotation.*?<\/annotation>/gs, '');
      return formula.replace(
        'class="katex"',
        'class="katex" data-formula="' + esc('$' + t + '$') + '"'
      );
    })
    .join('');
}
function question(r, i) {
  const options = r.options.map(render),
    answer = options[r.correctIndex],
    index = (i * 3 + 1 + Math.floor(i / 4)) % 4;
  [options[index], options[r.correctIndex]] = [answer, options[index]];
  const prompt = r.question
    .replace(/^次の計算をしましょう。\s*/, '')
    .replace(/\n+/g, ' ');
  const q = r.question.startsWith('次の計算をしましょう。')
    ? prompt + ' ＝'
    : prompt;
  const diagram = r.id.startsWith('work-midpoint-')
    ? parallelCut(0.5)
    : r.id.startsWith('work-ratio-')
      ? parallelCut(Number(r.id.split('-').at(-1)) % 2 ? 1 / 3 : 2 / 5)
      : '';
  return (
    '<article data-item="' +
    esc(r.id) +
    '" data-index="' +
    index +
    '"><h2>' +
    render(q) +
    '</h2>' +
    diagram +
    '<ol>' +
    options.map((v) => '<li>' + v + '</li>').join('') +
    '</ol><details><summary>答え</summary><strong>' +
    answer +
    '</strong><span>' +
    render(r.explanation.replace(/\n/g, ' ')) +
    '</span></details></article>'
  );
}
export function workbookUnits(game) {
  const chapters = workbook().filter((c) => c.slug === game.slug);
  const pages = [];
  for (const c of chapters) {
    const grade = 'chu' + c.grade;
    const base = { grade, field: c.title, work: true };
    const members = c.sections.map((s) => {
      const questions = s.rows.map(question),
        items = s.rows.map((q) => q.id);
      for (const key of s.practice) {
        const u = game.units.find((u) => u.id === grade + '/' + key);
        assert(u, key);
        // Include a selection from each focused drill; full drills stay accessible separately.
        const sample = Math.min(10, u.items.length);
        for (let j = 0; j < sample; j++) {
          const idx = Math.floor((j * u.items.length) / sample);
          items.push(u.items[idx]);
          questions.push(u.questions[idx]);
        }
      }
      assert(questions.length >= 5, s.path);
      assert.equal(new Set(items).size, items.length, s.path);
      return {
        ...base,
        name: s.name,
        title: '中' + c.grade + '数学・' + s.name,
        chatId: s.links[0],
        items,
        questions,
        path: s.path,
        id: s.path.slice(game.path.length, -1),
        desc:
          '中' +
          c.grade +
          '数学「' +
          s.name +
          '」の四択問題。解説を読みながら' +
          c.title +
          'の要点を確認できます。',
      };
    });
    pages.push(...members);
    if (members.length > 1)
      pages.push({
        ...base,
        name: c.title + 'の章末問題',
        title: '中' + c.grade + '数学・' + c.title + 'の章末問題',
        id: c.path.slice(game.path.length, -1),
        path: c.path,
        members,
        parts: members.map((m) => m.name),
        items: members.flatMap((m, j) =>
          m.items.map((key) => ({ key, part: j + 1 }))
        ),
        questions: members.flatMap((m, j) =>
          m.questions.map((q) =>
            q.replace('<article ', '<article data-part="' + (j + 1) + '" ')
          )
        ),
        desc:
          '中' +
          c.grade +
          '数学の第' +
          c.chapter +
          '章「' +
          c.title +
          '」を復習。' +
          members.map((m) => m.name).join('、') +
          'から出題。',
      });
  }
  return pages;
}
