// Run with node --test scripts/typing-ranking.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';

function session(driver = false, expression = 'new TypingSession()') {
  const input = fs.readFileSync(
    new URL('../public/typing/ranking.js', import.meta.url),
    'utf8'
  );
  const context = vm.createContext({
    navigator: { webdriver: driver },
    location: { hostname: 'localhost', protocol: 'http:', hash: '' },
    window: { addEventListener() {} },
    localStorage: {
      getItem() {
        return null;
      },
      removeItem() {},
    },
  });
  return vm.runInContext(input + '\n' + expression, context);
}
const entry = {
  subjectId: 'kokki-r0',
  mode: 'copy-v2',
  param: 10,
  kpm: 300,
  score: 1500,
  acc: 100,
  rank: 'S',
  era: '国旗',
};
function run(gaps) {
  const s = session();
  s.begin(entry.subjectId, entry.mode, 10);
  let timeStamp = 100;
  for (const gap of gaps)
    s.observe({ isTrusted: true, timeStamp: (timeStamp += gap) });
  return s;
}
test('automation, synthetic events and machine-timed input are excluded', () => {
  assert(session(true).excluded);
  const s = session();
  s.observe({ isTrusted: false, timeStamp: 12 });
  assert(s.excluded);
  assert(run(Array(17).fill(15)).excluded);
  assert(run(Array(33).fill(250)).excluded);
  assert(
    run(Array.from({ length: 55 }, (_, i) => [120, 150, 320][i % 3])).excluded
  );
});
test('fast, uneven input and occasional simultaneous presses stay eligible', () => {
  const s = run(
    Array.from({ length: 60 }, (_, i) => (i === 14 ? 0 : 35 + ((i * 37) % 95)))
  );
  assert.equal(s.excluded, false);
  assert(!s.matches(entry));
  s.finish(entry, 60, 0, 0, 10, 12);
  assert(s.matches({ ...entry, name: 'テスト' }));
  for (const k of ['score', 'mode', 'kpm', 'param', 'subjectId', 'acc'])
    assert(!s.matches({ ...entry, [k]: 0 }));
});
test('entry must match the observed input count and the original scope', () => {
  for (const [count, e] of [
    [10, entry],
    [6, { ...entry, param: 12 }],
  ]) {
    const s = run([72, 82, 150, 220, 190, 137]);
    s.finish(e, count, 0, 0, 10, 2);
    assert(s.excluded);
  }
});

test('quiz scores reward faster full clears and penalize misses', () => {
  const points = session(false, 'quizPoints');
  assert.equal(points(0, 5, 1500), 0);
  assert.equal(points(5, 5, 20000), 650);
  assert.equal(points(5, 5, 5000), 800);
  assert(points(5, 5, 2500) > 800);
  assert(points(4, 5, 1500) < points(5, 5, 20000));
  for (const count of [5, 10, 30, 50, 197]) {
    for (let i = 1; i <= count; i++) {
      assert(points(i, count, count * 2000) > points(i - 1, count, count * 2000));
    }
  }
});

test('quiz practice records are stable and separated by scope', () => {
  const rivals = session(false, 'practiceRivals');
  const board = (id) => rivals(id, 'quiz-v1', 10);
  const first = board('quiz-history-edo-all-s');
  assert(first.length >= 5);
  assert.deepEqual(first, board('quiz-history-edo-all-s'));
  assert.notDeepEqual(first, board('quiz-history-edo-all-r'));
  assert(first.every((x) => x.name && x.score > 0 && x.score < 1600));
});
