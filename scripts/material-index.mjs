/**
 * できあがった教材画像の確認ページを生成する。
 *
 *   node scripts/material-index.mjs
 *
 * 出力: out/materials/index.html（教科の一覧）と out/materials/<教科>/index.html（単元ごと）
 *
 * ⚠️ **手で書かない。** 単元は最終的に 326、画像は約1,630枚になるので、
 *    一覧を手書きすると参照切れと書き忘れが必ず出る（実際に何度も起きた）。
 *    画像は loading="lazy" にして、教科ごとにページを分ける。
 */
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'materials');
const OUT = join(ROOT, 'out', 'materials');
const SUBJECT_JA = { history: '歴史', english: '英語', science: '理科', math: '数学', geography: '地理' };

const CSS = `
:root { color-scheme: light dark; }
body { margin:0; padding:24px; background:#FAF9F7; color:#111827;
  font-family:'Hiragino Sans','Yu Gothic UI','Noto Sans JP',sans-serif; }
h1 { font-size:20px; margin:0 0 4px; }
h2 { font-size:16px; margin:32px 0 4px; border-left:5px solid #F59E0B; padding-left:10px; }
a { color:#B45309; }
.lead { font-size:13px; color:#6B7280; margin:0 0 24px; line-height:1.7; }
.note { font-size:12px; color:#6B7280; margin:0 0 12px; padding-left:15px; line-height:1.7; }
.row { display:flex; gap:12px; overflow-x:auto; padding-bottom:10px; }
figure { margin:0; flex:0 0 220px; }
figure img { width:100%; display:block; border-radius:10px; border:1px solid #E5E7EB; background:#fff; }
figcaption { font-size:11px; color:#4B5563; margin-top:5px; line-height:1.5; }
.tag { display:inline-block; font-size:10px; font-weight:bold; color:#92400E;
  background:#FEF3C7; border-radius:4px; padding:1px 5px; margin-right:4px; }
.tag.memo { color:#1F2937; background:#E5E7EB; }
table { border-collapse:collapse; font-size:13px; margin:8px 0 24px; }
th,td { border-bottom:1px solid #E5E7EB; padding:6px 14px 6px 0; text-align:left; }
th { color:#6B7280; font-weight:normal; font-size:12px; }
.bar { display:inline-block; height:8px; background:#F59E0B; border-radius:4px; vertical-align:middle; }
@media (prefers-color-scheme: dark) {
  body { background:#1c1c1e; color:#f2f2f7; }
  .lead,.note,figcaption,th { color:#a1a1aa; }
  figure img,th,td { border-color:#3a3a3c; }
  .tag.memo { color:#f2f2f7; background:#3a3a3c; }
}`;

const page = (title, body) =>
  `<!doctype html>\n<html lang="ja">\n<head>\n<meta charset="utf-8">\n` +
  `<meta name="viewport" content="width=device-width,initial-scale=1">\n` +
  `<title>${title}</title>\n<style>${CSS}</style>\n</head>\n<body>\n${body}\n</body>\n</html>\n`;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/** materials/ を歩いて、meta.json を持つ単元を集める。 */
function listUnits(dir = SRC, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir)) {
    if (name.startsWith('_')) continue;
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (existsSync(join(p, 'meta.json'))) {
      const path = relative(SRC, p).replace(/\\/g, '/');
      const meta = JSON.parse(readFileSync(join(p, 'meta.json'), 'utf8'));
      const titles = readdirSync(p).filter((f) => /^\d{2}\.md$/.test(f)).sort()
        .map((f) => (readFileSync(join(p, f), 'utf8').match(/^#\s+(.+)$/m) ?? [, ''])[1].trim());
      const outDir = join(OUT, path);
      const images = existsSync(outDir) ? readdirSync(outDir).filter((f) => f.endsWith('.png')).sort() : [];
      acc.push({ path, meta, titles, images });
      continue;
    }
    listUnits(p, acc);
  }
  return acc;
}

const units = listUnits();
const bySubject = new Map();
for (const u of units) {
  const s = u.path.split('/')[0];
  if (!bySubject.has(s)) bySubject.set(s, []);
  bySubject.get(s).push(u);
}

// ── 教科ごとのページ ──
for (const [subject, list] of bySubject) {
  const sections = list
    .sort((a, b) => a.path.localeCompare(b.path))
    .map((u) => {
      const figs = u.images.map((img, i) => {
        const n = Number(img.slice(0, 2));
        const last = n === u.images.length;
        const label = n === 1 ? `${n}/${u.images.length} 問い` : last ? `${n}/${u.images.length} 暗記` : `${n}/${u.images.length}`;
        return `  <figure><a href="${esc(u.path)}/${img}" target="_blank">` +
          `<img src="${esc(u.path)}/${img}" alt="${n}" loading="lazy"></a>\n` +
          `    <figcaption><span class="tag${last ? ' memo' : ''}">${label}</span>${esc(u.titles[i] ?? '')}</figcaption></figure>`;
      }).join('\n');
      return `<h2>${esc(u.meta.unit)}　<small style="font-weight:normal;font-size:12px;color:#6B7280">` +
        `${esc(u.meta.accuracy ?? '')}</small></h2>\n` +
        `<p class="note">メイン：<b>${esc(u.meta.main ?? '')}</b>　幹：<b>${esc(u.meta.trunk ?? '')}</b><br>` +
        `<code>materials/${esc(u.path)}</code></p>\n` +
        (figs ? `<div class="row">\n${figs}\n</div>` : '<p class="note">（画像は未生成）</p>');
    }).join('\n\n');

  const body = `<h1>${SUBJECT_JA[subject] ?? subject}の教材</h1>\n` +
    `<p class="lead"><a href="../index.html">← 全教科の一覧へ</a>　${list.length} 単元</p>\n\n${sections}`;
  mkdirSync(join(OUT, subject), { recursive: true });
  writeFileSync(join(OUT, subject, 'index.html'), page(`${SUBJECT_JA[subject] ?? subject}の教材`, body), 'utf8');
}

// ── 全体のページ ──
const rows = [...bySubject].sort().map(([s, list]) => {
  const done = list.filter((u) => u.images.length > 0 && u.images.length === u.titles.length).length;
  const imgs = list.reduce((n, u) => n + u.images.length, 0);
  return `<tr><td><a href="${s}/index.html">${SUBJECT_JA[s] ?? s}</a></td>` +
    `<td>${done} / ${list.length} 単元</td><td>${imgs} 枚</td>` +
    `<td><span class="bar" style="width:${Math.round((done / list.length) * 120)}px"></span></td></tr>`;
}).join('\n');

const totalUnits = units.length;
const totalImgs = units.reduce((n, u) => n + u.images.length, 0);
const body = `<h1>教材カード一覧</h1>
<p class="lead">
  ソース（ブリーフ）は <code>materials/</code>、画像は <code>out/materials/</code>（git 管理外）。<br>
  このページは <code>node scripts/material-index.mjs</code> で生成しています。<b>手で編集しないでください。</b>
</p>
<table>
<tr><th>教科</th><th>作成ずみ</th><th>画像</th><th></th></tr>
${rows}
</table>
<p class="note">
  合計 ${totalUnits} 単元 / ${totalImgs} 枚。<br>
  data/content 全体は 326 単元あります。進捗は <code>node scripts/material-status.mjs</code> で確認できます。
</p>`;

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'index.html'), page('教材カード一覧', body), 'utf8');
console.log(`生成: out/materials/index.html ＋ 教科別 ${bySubject.size} ページ（${totalUnits} 単元 / ${totalImgs} 枚）`);
