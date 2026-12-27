// Local review only. Run with node --import tsx scripts/preview-workbook.mjs.
import fs from 'node:fs';
import { chatLoaders } from '../src/data/generated/topic-registry.generated.ts';
import { chatFigures } from '../src/utils/chatFigures.ts';
import { experiments } from '../src/utils/experimentNotes.ts';
const terrain = JSON.parse(
  fs.readFileSync('src/utils/terrainMaps.json', 'utf8')
);
const groups = ['実験', '地域地図', '理科', '地理', '歴史'];
const cards = groups.map(() => []);
function escape(s) {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('"', '&quot;');
}
for (const [id, load] of Object.entries(chatLoaders)) {
  const chat = await load();
  const figures = [...chatFigures(chat).figures];
  if (terrain[id]) figures.push([-1, terrain[id]]);
  for (const [i, f] of figures) {
    const e = experiments[id + '/' + i];
    if (!e && !/^\/images\/chat\/(work|study|atlas|terrain)-/.test(f.src))
      continue;
    const g = e
      ? 0
      : i === -1 || f.src.includes('/atlas-')
        ? 1
        : id.startsWith('sci')
          ? 2
          : id.startsWith('geo')
            ? 3
            : 4;
    const table = e?.table
      ? '<table>' +
        e.table
          .map(
            (row) =>
              '<tr>' +
              row.map((s) => '<td>' + escape(s) + '</td>').join('') +
              '</tr>'
          )
          .join('') +
        '</table>'
      : '';
    const info = e
      ? '<p><b>方法　</b>' +
        escape(e.method) +
        '</p>' +
        table +
        '<p><b>結果　</b>' +
        escape(e.result) +
        '</p><p><b>考察　</b>' +
        escape(e.reason) +
        '</p>'
      : escape(f.caption ?? '');
    cards[g].push(
      '<article><a href="http://127.0.0.1:4176/chat/' +
        id +
        '/">' +
        escape(chat.title) +
        ' ↗</a><h3>' +
        escape(e?.title ?? f.alt) +
        '</h3><a target="_blank" href="../public' +
        f.src +
        '"><img loading="lazy" alt="' +
        escape(f.alt) +
        '" src="../public' +
        f.src +
        '"></a>' +
        info +
        '</article>'
    );
  }
}
const page =
  '<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width"><title>チャット教材の実験と図</title><style>body{font:15px/1.65 system-ui;background:#f3f8f8;color:#18334b;margin:auto;max-width:1240px;padding:16px}main{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(min(355px,100%),1fr))}article{background:white;border-radius:16px;padding:16px;min-width:0}a,b{color:#00776c}img{width:100%;height:245px;object-fit:contain}table{border-collapse:collapse;width:100%;font-size:13px;text-align:center}td{padding:4px;border:1px solid #cdd}tr:first-child{background:#eff8f5}h3,p{margin:6px 0}nav{position:sticky;top:0;background:#f3f8f8;padding:8px 0;display:flex;justify-content:space-around}</style><h1>実験と教材図</h1><nav>' +
  groups.map((s, i) => '<a href="#g' + i + '">' + s + '</a>').join('') +
  '</nav>' +
  groups
    .map(
      (s, i) =>
        '<h2 style="scroll-margin-top:52px" id="g' +
        i +
        '">' +
        s +
        '　' +
        cards[i].length +
        '点</h2><main>' +
        cards[i].join('') +
        '</main>'
    )
    .join('') +
  '</html>';
fs.writeFileSync('docs/chat-images-20261227.html', page);
if (fs.existsSync('dist'))
  fs.writeFileSync(
    'dist/chat-images-20261227.html',
    page.replaceAll('../public/', '/')
  );
console.log(cards.map((c) => c.length));
