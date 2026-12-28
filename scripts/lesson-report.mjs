// node scripts/lesson-report.mjs --days=7 --out=tmp/learning
import fs from 'node:fs';
import { argument, batches } from './item-batches.mjs';
const runs = new Map(),
  units = new Map(),
  steps = new Map(),
  questions = new Map();
function group(map, key) {
  const id = JSON.stringify(key);
  if (!map.has(id)) map.set(id, { key, times: [], counts: new Map() });
  return map.get(id);
}
function add(g, k) {
  g.counts.set(k, (g.counts.get(k) || 0) + 1);
}
function counts(g, keys) {
  return keys.map((k) => g.counts.get(k) || 0);
}
function seconds(g) {
  const a = g.times.sort((x, y) => x - y),
    n = a.length;
  if (!n) return [0, '', '', ''];
  return [
    n,
    Math.round(a.reduce((x, y) => x + y, 0) / n) / 1000,
    (a[Math.floor((n - 1) / 2)] + a[Math.floor(n / 2)]) / 2000,
    a[Math.ceil(0.9 * n) - 1] / 1000,
  ];
}
const valid = (t) => Number.isSafeInteger(t) && t >= 0;
for await (const { unit, rows } of batches()) {
  if (
    typeof unit !== 'string' ||
    !unit.startsWith('study-v1/') ||
    !Array.isArray(rows)
  )
    continue;
  for (const r of rows) {
    if (
      r?.mode !== 'study' ||
      typeof r.runId !== 'string' ||
      !valid(r.seq) ||
      !valid(r.ms) ||
      !Array.isArray(r.events)
    )
      continue;
    const key = JSON.stringify([unit, r.runId]);
    if (!runs.has(key)) runs.set(key, { unit, packets: new Map() });
    runs.get(key).packets.set(r.seq, r);
  }
}
const actions = ['back', 'audio', 'speed', 'auto', 'reveal', 'skip'];
for (const { unit, packets } of runs.values()) {
  const r = packets.get(Math.max(...packets.keys()));
  const key = [unit.slice(9), r.surface, r.round, r.copy || ''];
  const g = group(units, key);
  g.times.push(r.ms);
  add(g, r.state === 'complete' ? 'complete' : 'unfinished');
  if (packets.size !== r.seq + 1) add(g, 'missing');
  if (r.state !== 'complete' && r.step)
    add(group(steps, [...key, r.step]), 'last');
  for (const packet of packets.values())
    for (const e of packet.events) {
      if (!valid(e?.step)) continue;
      const step = group(steps, [...key, e.step]);
      if (actions.includes(e.type)) add(step, e.type);
      if (!valid(e.ms)) continue;
      if (e.type === 'view') step.times.push(e.ms);
      if (
        e.type !== 'answer' ||
        typeof e.id !== 'string' ||
        !Number.isInteger(e.choice) ||
        !valid(e.correct)
      )
        continue;
      const q = group(questions, [...key, e.id, e.correct + 1]);
      q.times.push(e.ms);
      add(
        q,
        e.choice === e.correct
          ? 'correct'
          : e.choice === -1
            ? 'unknown'
            : e.choice + 1
      );
    }
}
const out = argument('out') || 'tmp/learning';
fs.mkdirSync(out, { recursive: true });
const timing = ['件数', '平均秒', '中央値秒', '90パーセンタイル秒'];
function write(name, map, header, values) {
  const cell = (x) =>
    '"' +
    String(x ?? '')
      .replace(/^[\s]*[=+@-]/, "'$&")
      .replaceAll('"', '""') +
    '"';
  const lines = [
    ['教材', '画面', 'モード', 'LINE案', ...header],
    ...[...map.values()].map((g) => [...g.key, ...values(g)]),
  ];
  fs.writeFileSync(
    out + '/' + name + '.csv',
    '\uFEFF' + lines.map((row) => row.map(cell).join(',')).join('\r\n')
  );
  console.log(name, map.size);
}
write(
  'units',
  units,
  [...timing, '完了', '未完了', '一部記録欠落', '完了率%'],
  (g) => [
    ...seconds(g),
    ...counts(g, ['complete', 'unfinished', 'missing']),
    Math.round((counts(g, ['complete'])[0] * 1000) / g.times.length) / 10,
  ]
);
write(
  'steps',
  steps,
  ['位置', ...timing, '未完了時の最終位置', ...actions],
  (g) => [...seconds(g), ...counts(g, ['last', ...actions])]
);
write(
  'questions',
  questions,
  [
    '問題ID',
    '正解番号',
    ...timing,
    '正解数',
    'わからない',
    '誤答1',
    '誤答2',
    '誤答3',
    '誤答4',
    '正答率%',
  ],
  (g) => [
    ...seconds(g),
    ...counts(g, ['correct', 'unknown', 1, 2, 3, 4]),
    Math.round((counts(g, ['correct'])[0] * 1000) / g.times.length) / 10,
  ]
);
