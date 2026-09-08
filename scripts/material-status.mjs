/**
 * 教材づくりの進捗を出す（全教科・全学年 326 単元に対して、どこまで作れたか）。
 *
 *   node scripts/material-status.mjs              # 教科ごとの要約
 *   node scripts/material-status.mjs --todo       # 未着手の単元を正答率の低い順に
 *   node scripts/material-status.mjs --todo 20    # 上位20件だけ
 *
 * 単元の一覧は data/content から取り、materials/ と out/materials/ の有無で状態を判定する。
 */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = join(ROOT, 'data', 'content');
const SRC = join(ROOT, 'materials');
const OUT = join(ROOT, 'out', 'materials');

/** data/content を再帰的に歩いて、単元 JSON の相対パス（拡張子なし）を集める。 */
function listUnits(dir = CONTENT, acc = []) {
  for (const name of readdirSync(dir)) {
    if (name.startsWith('_')) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { listUnits(p, acc); continue; }
    if (!name.endsWith('.json')) continue;
    let d;
    try { d = JSON.parse(readFileSync(p, 'utf8')); } catch { continue; }
    if (!d || typeof d !== 'object' || (!d.flashcards && !d.quiz)) continue;
    acc.push({
      path: relative(CONTENT, p).replace(/\\/g, '/').replace(/\.json$/, ''),
      name: d.name ?? '(名前なし)',
      cards: d.flashcards?.length ?? 0,
    });
  }
  return acc;
}

/** 正答率スナップショットから「単元名 → 正答率」を読む（無ければ空）。 */
function loadAccuracy() {
  const p = join(ROOT, 'docs', 'operations', 'log-snapshots', '2026-08-11-topic-accuracy-all.md');
  const map = new Map();
  if (!existsSync(p)) return map;
  for (const line of readFileSync(p, 'utf8').split(/\r?\n/)) {
    // | 45.4% | 大航海時代 | 1134 | 344 |
    const m = line.match(/^\|\s*([\d.]+)%\s*\|\s*([^|]+?)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|/);
    if (m) map.set(m[2], { rate: Number(m[1]), questions: Number(m[3]), users: Number(m[4]) });
  }
  return map;
}

/**
 * 教材を作る優先度＝**その単元で間違えている人のおおよその数**（人数 × 誤答率）。
 *
 * ⚠️ 正答率だけで並べると、**利用者が少ない単元が上位に来て効果が薄い**。
 *    実際、正答率1位の 間接疑問文（24.6%・112人＝約84人）より、
 *    大航海時代（45.4%・344人＝約188人）のほうが間違えている人は多い。
 *    出題が少ない単元は偶然のブレが大きいので、30問未満は参考外にする。
 */
const MIN_QUESTIONS = 30;
function impact(a) {
  if (!a || a.questions < MIN_QUESTIONS) return null;
  return a.users * (1 - a.rate / 100);
}

// ⚠️ 数えるのは 01.png のような**本番の枚だけ**。
//    下書き（05-source.png）や検証用（resize-probe.png）まで数えると枚数が合わなくなり、
//    そろっている単元が「途中」に見えてしまう（2026-08-14 に2単元でこれが起きた）。
const countPngs = (dir) =>
  existsSync(dir) ? readdirSync(dir).filter((f) => /^\d{2}\.png$/.test(f)).length : 0;
const countBriefs = (dir) =>
  existsSync(dir) ? readdirSync(dir).filter((f) => /^\d{2}\.md$/.test(f)).length : 0;

const units = listUnits();
const acc = loadAccuracy();
const rows = units.map((u) => {
  const briefs = countBriefs(join(SRC, u.path));
  const images = countPngs(join(OUT, u.path));
  const state = images > 0 && images === briefs ? 'done' : briefs > 0 ? 'partial' : 'todo';
  return { ...u, briefs, images, state, acc: acc.get(u.name) ?? null };
});

const args = process.argv.slice(2);
if (args.includes('--todo')) {
  const limit = Number(args[args.indexOf('--todo') + 1]) || 30;
  const todo = rows
    .filter((r) => r.state === 'todo')
    .map((r) => ({ ...r, impact: impact(r.acc) }))
    .sort((a, b) => (b.impact ?? -1) - (a.impact ?? -1));
  const measured = todo.filter((r) => r.impact !== null).length;
  console.log(`未着手 ${todo.length} 単元（**間違えている人の数**が多い順・上位 ${Math.min(limit, todo.length)} 件）`);
  console.log(`うち実測あり ${measured} 件（出題${MIN_QUESTIONS}問未満は参考外として末尾へ）\n`);
  console.log('  影響  正答率   人数   出題  カード  単元 / パス');
  for (const r of todo.slice(0, limit)) {
    const imp = r.impact === null ? '   —' : String(Math.round(r.impact)).padStart(4);
    const a = r.acc ? `${r.acc.rate.toFixed(1)}%` : '  —  ';
    const u = r.acc ? String(r.acc.users).padStart(4) : '   —';
    const q = r.acc ? String(r.acc.questions).padStart(5) : '    —';
    console.log(`${imp}  ${a.padStart(6)} ${u} ${q}   ${String(r.cards).padStart(3)}枚  ${r.name}  (${r.path})`);
  }
  console.log('\n影響 ＝ 人数 × 誤答率（その単元で間違えている人のおおよその数）');
  if (!acc.size) console.log('⚠️ 正答率スナップショットが読めません（docs/operations/log-snapshots/2026-08-11-topic-accuracy-all.md）。');
  process.exit(0);
}

const bySubject = new Map();
for (const r of rows) {
  const s = r.path.split('/')[0];
  const cur = bySubject.get(s) ?? { done: 0, partial: 0, todo: 0, images: 0 };
  cur[r.state]++;
  cur.images += r.images;
  bySubject.set(s, cur);
}

console.log('教科        済    途中   未着手   合計    画像');
let t = { done: 0, partial: 0, todo: 0, images: 0 };
for (const [s, c] of [...bySubject].sort()) {
  const total = c.done + c.partial + c.todo;
  console.log(`${s.padEnd(10)} ${String(c.done).padStart(3)}  ${String(c.partial).padStart(4)}  ${String(c.todo).padStart(6)}  ${String(total).padStart(5)}  ${String(c.images).padStart(6)}`);
  t.done += c.done; t.partial += c.partial; t.todo += c.todo; t.images += c.images;
}
const all = t.done + t.partial + t.todo;
console.log('─'.repeat(46));
console.log(`合計       ${String(t.done).padStart(3)}  ${String(t.partial).padStart(4)}  ${String(t.todo).padStart(6)}  ${String(all).padStart(5)}  ${String(t.images).padStart(6)}`);
console.log(`\n進捗 ${((t.done / all) * 100).toFixed(1)}%（${t.done} / ${all} 単元）`);
console.log('未着手を見る: node scripts/material-status.mjs --todo');
