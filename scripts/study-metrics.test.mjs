import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import { summary, lineSummary } from './study-report.mjs';

const code = fs.readFileSync(
  new URL('../public/study-metrics.js', import.meta.url),
  'utf8'
);
function browser({
  host = 'www.chatstudy.jp',
  navigator = {},
  storage = new Map(),
  date = '2026-12-28T23:59:00+09:00',
  reports,
  search = '',
} = {}) {
  let ms = 0;
  const window = new EventTarget(),
    document = new EventTarget(),
    events = [];
  if (reports) {
    window.crypto = { randomUUID: () => 'test' };
    window.itemStats = {
      save: (unit, review, rows) => reports.push({ unit, review, rows }),
    };
  }
  window.gtag = (action, name, params) => events.push({ name, ...params });
  const localStorage = {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (k, v) => storage.set(k, v),
  };
  const context = {
    window,
    document,
    navigator,
    location: { hostname: host, pathname: '/practice/qa/history/edo/', search },
    performance: { now: () => ms },
    localStorage,
    Date: { now: () => Date.parse(date) + ms },
    URLSearchParams,
  };
  vm.runInNewContext(code, context);
  vm.runInNewContext(code, context);
  return {
    document,
    window,
    events,
    advance: (n) => (ms += n),
    begin: window.studyMetrics?.begin,
  };
}

test('timing excludes 60s+ idle, background, manual pause and duplicate pagehide', () => {
  const { begin, advance, events, document, window } = browser();
  assert.equal(events.length, 0);
  const run = begin('quiz', 'history/edo');
  advance(90000);
  run.touch();
  advance(5000);
  document.hidden = true;
  document.dispatchEvent(new Event('visibilitychange'));
  advance(30000);
  run.pause(true);
  document.hidden = false;
  document.dispatchEvent(new Event('visibilitychange'));
  advance(5000);
  run.pause(false);
  advance(1000);
  window.dispatchEvent(new Event('pagehide'));
  window.dispatchEvent(new Event('pagehide'));
  advance(4000);
  window.dispatchEvent(new Event('pageshow'));
  advance(2000);
  run.stop(true);
  run.stop(true);
  assert.equal(
    events.filter((e) => e.name === 'study_quiz_complete').length,
    1
  );
  assert.equal(
    events.reduce((n, e) => n + (e.value || 0), 0),
    68
  );
});
test('abandonment and a stale handle cannot complete the next round', () => {
  const { begin, events } = browser();
  const a = begin('chat', 'g1'),
    b = begin('typing', 'flags');
  a.stop(true);
  b.stop();
  assert.equal(events.filter((e) => e.name.endsWith('_complete')).length, 0);
});
test('JST calendar retention is per format and emitted once', () => {
  const storage = new Map();
  const history = [];
  for (const date of [
    '2026-12-28T23:59:00+09:00',
    '2026-12-29T00:01:00+09:00',
    '2026-12-29T10:00:00+09:00',
    '2027-01-04T00:01:00+09:00',
  ]) {
    const { begin, events } = browser({ storage, date });
    begin('chat', 'lesson').stop(true);
    begin('quiz', 'lesson').stop();
    history.push(...events);
  }
  for (const suffix of ['first', 'd1', 'd7'])
    for (const kind of ['chat', 'quiz'])
      assert.equal(
        history.filter((e) => e.name === 'study_' + kind + '_' + suffix).length,
        1
      );
});
test('local, automated and opted-out clients skip tracking', () => {
  for (const opts of [
    { host: 'localhost' },
    { navigator: { webdriver: true } },
    { navigator: { globalPrivacyControl: true } },
    { navigator: { doNotTrack: '1' } },
  ])
    assert.equal(browser(opts).begin, undefined);
});
test('LINE landing does not imply start, only predefined variants are passed through', () => {
  const search =
    '?utm_source=line&utm_campaign=line_subject_copy&utm_content=history_B_quiz';
  const { events, begin } = browser({ search });
  assert.deepEqual(
    events.map((e) => e.name),
    ['study_line_open']
  );
  begin('quiz', 'bad unit?name=guest');
  assert.equal(events[1].study_copy, 'history_B_quiz');
  assert.equal(events[1].study_unit, undefined);
  assert.equal(browser({ search: search + 'xx' }).events.length, 0);
});
test('report uses starts, seconds and mature first-use cohorts', () => {
  const rows = [
    ['start', 10, 6],
    ['complete', 8, 5],
    ['active', 2, 2, 240],
    ['first', 5, 5],
  ].map(([key, count, users, value]) => ({
    event: 'study_quiz_' + key,
    count,
    users,
    value,
  }));
  const q = summary(rows, {
    1: { before: rows, after: [{ event: 'study_quiz_d1', count: 2 }] },
  })[1];
  assert.equal(q.利用者, 6);
  assert.equal(q.完了率, '80.0%');
  assert.equal(q.平均学習秒, 24);
  assert.equal(q.翌日, '40.0%');
  assert.equal(q['7日後'], '集計待ち');
  assert.equal(
    lineSummary([
      { event: 'study_line_open', copy: 'history_C_quiz', users: 9 },
    ])[0].到達者,
    9
  );
});

test('checkpoints separate cumulative duration from incremental question events', async () => {
  const reports = [];
  const { begin, advance } = browser({ reports });
  const a = begin('quiz', 'test', 'review');
  a.step(1, 2, 'a');
  advance(2200);
  a.answer(2, 0);
  a.answer(1, 0);
  a.pause(true);
  advance(30000);
  a.pause(false);
  a.step(2, 2, 'b');
  advance(1000);
  a.answer(-1, 1);
  a.stop(true);
  a.stop();
  await Promise.resolve();
  const rows = reports.flatMap((r) => r.rows);
  assert.ok(reports.every((r) => r.unit === 'study-v1/quiz/test' && r.review));
  assert.deepEqual(
    rows.map((r) => r.state),
    ['start', 'progress', 'complete']
  );
  assert.equal(rows.at(-1).ms, 3200);
  const events = rows
    .flatMap((r) => r.events)
    .filter((e) => e.type === 'answer');
  assert.deepEqual(
    events.map((e) => [e.id, e.ms, e.choice]),
    [
      ['a', 2200, 2],
      ['b', 1000, -1],
    ]
  );
});
test('long study runs are split into bounded event batches', async () => {
  const reports = [];
  const { begin, advance } = browser({ reports });
  const a = begin('chat', 'abc');
  for (let i = 1; i <= 35; i++) {
    a.step(i, 35);
    advance(100);
    a.action('back');
  }
  a.stop();
  await Promise.resolve();
  const rows = reports.flatMap((r) => r.rows);
  assert.ok(rows.every((r, i) => r.seq === i && r.events.length <= 12));
  assert.equal(rows.flatMap((r) => r.events).length, 70);
  assert.equal(rows.at(-1).state, 'exit');
});
