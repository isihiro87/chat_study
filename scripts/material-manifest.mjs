/**
 * できあがった教材画像の目録を作る（何が・どの単元の・何枚目か、が1ファイルで分かるように）。
 *
 *   node scripts/material-manifest.mjs
 *
 * 出力: out/materials/MANIFEST.md（人が読む用）と out/materials/manifest.json（機械用）
 *
 * ## なぜ要るのか
 * 画像は `out/` に置いていて **git 管理外**。つまり `git clean -xdf` や
 * フォルダの削除で**一瞬で消える**。しかも codex の生成枠を使って作っているので、
 * 枠が尽きているあいだは作り直せない。
 * 「何がそろっていて、何が欠けているか」を**画像とは別に**残しておく。
 */
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'materials');
const OUT = join(ROOT, 'out', 'materials');
const SUBJECT_JA = { history: '歴史', english: '英語', science: '理科', math: '数学', geography: '地理' };

/** materials/ を歩いて、meta.json を持つ単元を集める。 */
function listUnits(dir = SRC, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir)) {
    if (name.startsWith('_')) continue;
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (existsSync(join(p, 'meta.json'))) {
      acc.push({ path: relative(SRC, p).replace(/\\/g, '/'), dir: p });
      continue;
    }
    listUnits(p, acc);
  }
  return acc;
}

const units = [];
let totalBytes = 0;
let totalImages = 0;

for (const u of listUnits().sort((a, b) => a.path.localeCompare(b.path))) {
  const meta = JSON.parse(readFileSync(join(u.dir, 'meta.json'), 'utf8'));
  const briefs = readdirSync(u.dir).filter((f) => /^\d{2}\.md$/.test(f)).sort();
  const titles = briefs.map(
    (f) => (readFileSync(join(u.dir, f), 'utf8').match(/^#\s+(.+)$/m) ?? [, ''])[1].trim()
  );

  const outDir = join(OUT, u.path);
  const panels = briefs.map((f, i) => {
    const n = f.slice(0, 2);
    const img = join(outDir, `${n}.png`);
    if (!existsSync(img)) return { panel: Number(n), title: titles[i], image: null };
    const buf = readFileSync(img);
    totalBytes += buf.length;
    totalImages++;
    return {
      panel: Number(n),
      title: titles[i],
      image: `${u.path}/${n}.png`,
      bytes: buf.length,
      // 中身が壊れていないか・入れ替わっていないかを、あとから照合できるようにする
      sha256: createHash('sha256').update(buf).digest('hex').slice(0, 16),
    };
  });

  const have = panels.filter((p) => p.image).length;
  units.push({
    path: u.path,
    subject: meta.subject,
    unit: meta.unit,
    trunk: meta.trunk ?? '',
    main: meta.main ?? '',
    accuracy: meta.accuracy ?? '',
    briefs: briefs.length,
    images: have,
    complete: have === briefs.length && have > 0,
    panels,
  });
}

writeFileSync(join(OUT, 'manifest.json'),
  JSON.stringify({ generatedFrom: 'scripts/material-manifest.mjs', totalImages, totalBytes, units }, null, 2), 'utf8');

// ── 人が読む目録 ──
const bySubject = new Map();
for (const u of units) {
  if (!bySubject.has(u.subject)) bySubject.set(u.subject, []);
  bySubject.get(u.subject).push(u);
}

const lines = [
  '# 教材カード画像の目録',
  '',
  `画像 **${totalImages}枚** / ${(totalBytes / 1024 / 1024).toFixed(0)} MB`,
  '',
  '⚠️ **画像は `out/` にあり git 管理外です。** `git clean -xdf` やフォルダ削除で消えます。',
  'codex の生成枠を使って作っているので、枠が尽きているあいだは作り直せません。',
  'この目録は「何がそろっていて、何が欠けているか」を画像とは別に残すためのものです。',
  '',
  '生成: `node scripts/material-manifest.mjs`',
  '',
];

for (const [subject, list] of [...bySubject].sort()) {
  const done = list.filter((u) => u.complete).length;
  const imgs = list.reduce((n, u) => n + u.images, 0);
  lines.push(`## ${SUBJECT_JA[subject] ?? subject}　${done} / ${list.length} 単元そろい・${imgs}枚`, '');
  lines.push('| 状態 | 単元 | 枚数 | 幹 |', '|---|---|---|---|');
  for (const u of list) {
    const mark = u.complete ? '✅' : u.images > 0 ? '⚠️ 途中' : '— 未生成';
    lines.push(`| ${mark} | ${u.unit}<br><code>${u.path}</code> | ${u.images}/${u.briefs} | ${u.trunk} |`);
  }
  lines.push('');
}

const incomplete = units.filter((u) => !u.complete);
if (incomplete.length) {
  lines.push('## 生成が残っている単元', '',
    '枠が戻ったら、次のコマンドで**そろっていない単元だけ**続きから作れます。', '',
    '```bash',
    ...incomplete.map((u) => `node scripts/material-build.mjs ${u.path}`),
    '```', '');
}

writeFileSync(join(OUT, 'MANIFEST.md'), lines.join('\n'), 'utf8');
console.log(`目録を作りました: out/materials/MANIFEST.md（${totalImages}枚 / ${(totalBytes / 1024 / 1024).toFixed(0)} MB）`);
console.log(`生成が残っている単元: ${incomplete.length}`);
