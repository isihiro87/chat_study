import fs from 'node:fs';
import katex from 'katex';
import assert from 'node:assert/strict';
import { algebra } from './algebra.mjs';

// Parse the displayed notation independently of the question builders.
function calc(text, x, y) {
  const tokens = text.replace(/\s/g, '').match(/\d+|./gu);
  let i = 0;
  function factor() {
    if (tokens[i] === '-') {
      i++;
      return -factor();
    }
    let t = tokens[i++],
      v;
    if (t === '(') {
      v = sum();
      assert.equal(tokens[i++], ')', text);
    } else if (t === '√') v = Math.sqrt(Number(tokens[i++]));
    else v = t === 'x' ? x : t === 'y' ? y : Number(t);
    if (tokens[i] === '²') {
      i++;
      v *= v;
    }
    return v;
  }
  function product() {
    let v = factor();
    while (i < tokens.length && !['+', '-', ')'].includes(tokens[i])) {
      const t = tokens[i];
      if (['×', '÷', '/'].includes(t)) i++;
      v = t === '÷' || t === '/' ? v / factor() : v * factor();
    }
    return v;
  }
  function sum() {
    let v = product();
    while (['+', '-'].includes(tokens[i])) {
      const sign = tokens[i++];
      const rhs = product();
      v += sign === '+' ? rhs : -rhs;
    }
    return v;
  }
  const result = sum();
  assert(i === tokens.length && Number.isFinite(result), text);
  return result;
}
const nums = (s) => s.match(/-?\d+/g).map(Number);
const eq = (a, b) => Math.abs(a - b) < 1e-8;
function holds(s, x, y) {
  const [l, r] = s.split(' = ');
  return eq(calc(l, x, y), calc(r, x, y));
}
function check(slug, q, opt) {
  const [a, b, c, d] = nums(q.replace(/1本(?=\d)/g, ''));
  const n = Number(opt);
  const expr = q.split(/ =$| は？| を| の解/)[0];
  const samples = [
    [-3, 2],
    [2, -1],
    [5, 3],
    [7, -4],
    [1, 7],
  ];
  switch (slug) {
    case 'value':
      return calc(q.split('、')[1].split(' の')[0], a) === n;
    case 'like':
    case 'distribute':
    case 'subtract-polynomials':
    case 'product':
    case 'quotient':
    case 'square':
    case 'common':
    case 'expand':
    case 'factor':
      return samples.every(([x, y]) => eq(calc(expr, x, y), calc(opt, x, y)));
    case 'transpose':
    case 'linear':
    case 'both':
    case 'fraction':
      return holds(expr, n);
    case 'proportion':
      return n * a === b;
    case 'inverse':
      return n / a === b;
    case 'isolate':
      return samples.every(([x]) =>
        holds(opt, x, calc(q.split(' = ')[1].split(' を')[0], x))
      );
    case 'elimination':
    case 'substitution':
      assert.match(opt, /^\(x, y\) = \(-?\d+, -?\d+\)$/);
      return expr.split('、').every((s) => holds(s, ...nums(opt)));
    case 'tickets':
      return n * a + (c - n) * b === d;
    case 'slope':
      return n * (b - a) === d - c;
    case 'intercept':
      return a * b + n === c;
    case 'line':
      return holds(opt, a, b) && holds(opt, c, d);
    case 'square-root':
    case 'quadratic':
      return (
        new Set(nums(opt)).size === 2 && nums(opt).every((x) => holds(expr, x))
      );
    case 'formula':
      return ['+', '-'].every((sign) =>
        holds(expr, calc(opt.replace('±', sign)))
      );
    case 'parabola':
      return n * a * a === b;
    case 'rate':
      return n * (c - b) === a * c * c - a * b * b;
    case 'rationalize':
      return eq(calc(q.split(' の')[0]), calc(opt));
    default:
      return eq(calc(expr), calc(opt));
  }
}
const clean = (s) => s.replaceAll('−', '-');
const ids = new Set();
const { units, bundles } = algebra((s) => s);
assert.equal(bundles.length, 11);
assert.equal(new Set(bundles.flatMap((b) => b.members)).size, units.length);
for (const b of bundles) {
  assert.equal(b.questions.length, b.members.length * 40);
  b.parts.forEach((_, i) =>
    assert.equal(
      b.questions.filter((q) => q.includes('data-part="' + (i + 1) + '"'))
        .length,
      40
    )
  );
}
const lessons = JSON.parse(
  fs.readFileSync(
    new URL('../../src/data/generated/algebra-lessons.json', import.meta.url)
  )
);
for (const u of units) {
  const { content, questions } = lessons[u.chatId];
  assert.equal(content.at(-1).type, 'end');
  assert.equal(
    content.filter((c) => c.type === 'whiteboard')[0].steps.length,
    3
  );
  const checks = content.filter((c) => c.type === 'quiz');
  assert.equal(checks.length, 2);
  for (const check of checks)
    assert.equal(check.options.filter((o) => o.correct).length, 1);
  assert.equal(questions.length, 10);
  JSON.stringify(content, (_, v) => {
    if (typeof v === 'string')
      for (const [, tex] of v.matchAll(/\$([^$]+)\$/g))
        katex.renderToString(tex);
    return v;
  });
}

for (const u of units) {
  const slug = u.id.split('/')[1];
  assert.equal(u.questions.length, 40);
  const example = clean(u.dialog[2].slice(3));
  assert(
    check(
      slug,
      example,
      clean(u.dialog[5].slice(4).split(' ですね')[0].replace('本', ''))
    ),
    u.id
  );
  for (const row of u.questions) {
    const q = clean(row.match(/<h2>(.+?)<\/h2>/)[1]);
    const opts = [...row.matchAll(/<li>(.+?)<\/li>/g)].map((m) => clean(m[1]));
    assert.notEqual(q, example);
    assert(!ids.has(q), q);
    ids.add(q);
    const index = Number(row.match(/data-index="(\d)"/)[1]);
    assert.deepEqual(
      opts.map((s) => check(slug, q, s)),
      [0, 1, 2, 3].map((i) => i === index),
      q + ' ' + opts
    );
  }
}
console.log(
  'Verified',
  units.length,
  'examples and',
  ids.size,
  'questions including all distractors'
);
