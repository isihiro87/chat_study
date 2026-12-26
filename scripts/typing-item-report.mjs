// node scripts/typing-item-report.mjs [--days=30] > report.csv
// Use --input=sample.json with an array of {unit,review,rows} to check locally.
import fs from 'node:fs';
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore, FieldPath } from 'firebase-admin/firestore';
const argument = (name) =>
  process.argv
    .slice(2)
    .find((x) => x.startsWith('--' + name + '='))
    ?.slice(name.length + 3);
const input = argument('input');
const days = Number(argument('days') || 30);
if (!Number.isFinite(days) || days <= 0) throw Error('Invalid --days');
async function* batches() {
  if (input) {
    yield* JSON.parse(fs.readFileSync(input, 'utf8'));
    return;
  }
  const db = getFirestore(
    initializeApp({
      credential: applicationDefault(),
      projectId: 'type-study-88ced',
    })
  );
  const query = db
    .collection('itemStats')
    .where('date', '>=', new Date(Date.now() - days * 86400000))
    .where('date', '<=', new Date())
    .orderBy('date')
    .orderBy(FieldPath.documentId())
    .limit(500);
  let last;
  do {
    const page = await (last ? query.startAfter(last) : query).get();
    for (const doc of page.docs) {
      const { unit, review, items } = doc.data();
      let rows;
      try {
        rows = JSON.parse(items);
      } catch {
        continue;
      }
      yield { unit, review, rows };
    }
    last = page.size === 500 ? page.docs.at(-1) : null;
  } while (last);
}
const records = new Map();
function count(map, key) {
  map.set(key, (map.get(key) || 0) + 1);
}
function top(map) {
  return [...map]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([label, n]) => label + '（' + n + '回）')
    .join(' / ');
}
for await (const { unit, review, rows } of batches()) {
  if (typeof unit !== 'string' || !Array.isArray(rows) || rows.length > 40)
    continue;
  for (const r of rows) {
    if (
      !r ||
      !['quiz', 'copy', 'recall'].includes(r.mode) ||
      !['term', 'question', 'id'].every((k) => typeof r[k] === 'string') ||
      !Number.isSafeInteger(r.ms) ||
      r.ms < 0 ||
      (r.mode !== 'copy' && typeof r.correct !== 'boolean')
    )
      continue;
    const key = JSON.stringify([
      unit,
      review,
      r.mode,
      r.id,
      r.term,
      r.question,
    ]);
    if (!records.has(key))
      records.set(key, {
        unit,
        review,
        ...{ mode: r.mode, term: r.term, question: r.question },
        times: [],
        correct: 0,
        missed: 0,
        reason: new Map(),
        errors: new Map(),
      });
    const entry = records.get(key);
    entry.times.push(r.ms);
    if (r.correct) entry.correct++;
    if (r.misses > 0) entry.missed++;
    if (r.reason) count(entry.reason, r.reason);
    if (typeof r.wrong === 'string') count(entry.errors, r.wrong);
    if (typeof r.firstMiss?.unit === 'string')
      count(
        entry.errors,
        r.firstMiss.position + '文字目「' + r.firstMiss.unit + '」'
      );
  }
}
function csv(values) {
  return values
    .map((v) => {
      const s = String(v).replace(/[\x00-\x1f]/g, ' ');
      return (
        '"' + (/^\s*[=+@-]/.test(s) ? "'" : '') + s.replaceAll('"', '""') + '"'
      );
    })
    .join(',');
}
const lines = [
  csv([
    '単元',
    '区分',
    'モード',
    '正答',
    '問題',
    '解答数',
    '正答率(%)',
    '平均秒',
    '中央値(秒)',
    '入力ミスあり(回)',
    '答えを見る',
    '時間切れ',
    '連続ミスで表示',
    'わからない',
    '多い誤答・最初にミスした位置',
  ]),
];
for (const r of records.values()) {
  const t = r.times.sort((a, b) => a - b),
    n = t.length,
    mid = (t[Math.floor((n - 1) / 2)] + t[Math.floor(n / 2)]) / 2;
  lines.push(
    csv([
      r.unit,
      r.review ? '復習' : '通常',
      { copy: '見て打つ', recall: '隠して打つ', quiz: '一問一答' }[r.mode],
      r.term,
      r.question,
      n,
      r.mode === 'copy' ? '' : ((100 * r.correct) / n).toFixed(1),
      (t.reduce((a, b) => a + b, 0) / n / 1000).toFixed(2),
      (mid / 1000).toFixed(2),
      r.mode === 'quiz' ? '' : r.missed,
      ...['manual', 'timeout', 'misses', 'unknown'].map(
        (k) => r.reason.get(k) || 0
      ),
      top(r.errors),
    ])
  );
}
const result = '\uFEFF' + lines.join('\r\n') + '\r\n';
if (argument('out')) fs.writeFileSync(argument('out'), result);
else process.stdout.write(result);
