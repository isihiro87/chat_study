import assert from 'node:assert/strict';
import fs from 'node:fs';
import katex from 'katex';
import { geometry } from './geometry.mjs';

// Recompute from the printed quantities rather than the generator parameters.
const median = (ns) =>
  (ns[Math.floor(ns.length / 2)] + ns[Math.floor((ns.length - 1) / 2)]) / 2;
function solve(slug, q) {
  const ns = q.match(/-?\d+(?:\.\d+)?/g).map(Number),
    [a, b, c, d] = ns;
  switch (slug) {
    case 'arc':
      return (2 * Math.PI * a * b) / 360;
    case 'sector':
      return (Math.PI * a * a * b) / 360;
    case 'bisector':
      return q.includes('∠ABD =') ? 2 * a : a / 2;
    case 'prism':
      return c ? (a * b * c) / 2 : a * b;
    case 'pyramid':
      return (a * b * (c ?? 1)) / 3;
    case 'cylinder':
      return 2 * Math.PI * a * (a + b);
    case 'cone':
      return (Math.PI * a * a * b) / 3;
    case 'mean':
      return ns.reduce((x, y) => x + y) / ns.length;
    case 'median':
      return median(ns.sort((x, y) => x - y));
    case 'spread':
      return Math.max(...ns) - Math.min(...ns);
    case 'relative':
      return d / a;
    case 'parallel':
      return q.includes('隣') ? 180 - c : c;
    case 'exterior':
      return q.includes('∠Bは') ? a - b : a + b;
    case 'polygon':
      return q.includes('何本')
        ? a / 180 + 2
        : q.startsWith('正')
          ? 180 - 360 / a
          : 180 * a - 360;
    case 'isosceles':
      return q.includes('頂角') ? 180 - 2 * a : (180 - a) / 2;
    case 'parallelogram':
      return q.includes('向かい') ? a : 180 - a;
    case 'marbles':
      return a / (a + b);
    case 'without-replacement':
      return ((a / (a + b)) * (a - 1)) / (a + b - 1);
    case 'cards':
      return (
        Array.from({ length: b }, (_, i) => i + 1).filter((x) => x % ns.at(-1))
          .length / b
      );
    case 'quartile':
      return q.startsWith('箱') ? c : median(ns.slice(0, 4));
    case 'iqr':
      return q.startsWith('箱')
        ? ns[4] - c
        : median(ns.slice(4)) - median(ns.slice(0, 4));
    case 'length':
      return (c * b) / a;
    case 'area':
      return c * (b / a) ** 2;
    case 'volume':
      return c * (b / a) ** 3;
    case 'inscribed':
      return a / 2;
    case 'central':
      return 2 * a;
    case 'hypotenuse':
      return Math.hypot(b, c);
    case 'leg':
      return Math.sqrt(a * a - c * c);
    case 'diagonal':
      return Math.hypot(a, b, c);
    case 'estimate':
      return (a * c) / b;
    case 'capture':
      return (a * b) / c;
    default:
      throw Error(slug);
  }
}
function value(option) {
  if (option.includes('√')) {
    const [n, r] = option.split('√');
    return Math.sqrt(Number(n || 1) ** 2 * Number(r));
  }
  if (option.endsWith('π')) return Number(option.slice(0, -1) || 1) * Math.PI;
  const [n, d = 1] = option.split('/').map(Number);
  return n / d;
}
const { units, bundles } = geometry((s) => s);
const lessons = JSON.parse(
  fs.readFileSync(
    new URL('../../src/data/generated/geometry-lessons.json', import.meta.url)
  )
);
assert.equal(units.length, 31);
assert.equal(new Set(bundles.flatMap((b) => b.members)).size, units.length);
const ids = new Set(),
  prompts = new Set();
for (const u of units) {
  const slug = u.id.split('/')[1];
  const ranks = [0, 0, 0, 0];
  for (const row of u.bank) {
    const rank = row.options.filter((o) => value(o) < value(row.answer)).length;
    ranks[rank]++;
  }
  assert(Math.max(...ranks) <= 15, slug + ' answer magnitude bias: ' + ranks);
  const { content, questions } = lessons[u.chatId];
  assert.equal(questions.length, 10);
  const board = content.findIndex((c) => c.type === 'whiteboard');
  assert.equal(content[board + 1]?.characterId, 'teacher');
  assert.equal(content[board + 2]?.characterId, 'student');
  if (slug === 'median')
    assert(u.bank.some((row) => row.q.split('、').length % 2 === 0));
  if (['leg', 'hypotenuse'].includes(slug))
    assert(u.bank.some((row) => row.answer.includes('√')));
  if (['diagonal', 'central', 'inscribed', 'parallel'].includes(slug))
    assert(u.bank.every((row) => row.visual.includes('geo-sketch')));
  assert.equal(content.at(-1).type, 'end');
  assert.equal(content.filter((c) => c.type === 'quiz').length, 2);
  assert.equal(content.find((c) => c.type === 'whiteboard').steps.length, 3);
  JSON.stringify(lessons[u.chatId], (_, v) => {
    if (typeof v === 'string')
      for (const [, tex] of v.matchAll(/\$([^$]+)\$/g))
        katex.renderToString(tex);
    return v;
  });
  assert.equal(u.bank.length, 40);
  for (const { q, options, index, key } of [u.example, ...u.bank]) {
    assert(!prompts.has(q) && !ids.has(key), q);
    ids.add(key);
    prompts.add(q);
    const answer = solve(slug, q);
    const values = options.map(value);
    assert.equal(new Set(values).size, 4, q);
    assert(
      values.every((n) => Number.isFinite(n) && n >= 0),
      q
    );
    assert.deepEqual(
      values.map((n) => Math.abs(answer - n) < 1e-8),
      [0, 1, 2, 3].map((i) => i === index),
      q + ' ' + options + ' expected ' + answer
    );
  }
}
console.log(
  'Verified',
  units.length,
  'geometry and data lessons,',
  ids.size,
  'examples and questions'
);
