import fs from 'node:fs';
import { tools } from './data.mjs';
export function buildLab({ page, names, esc }) {
  const root = '/practice/lab/',
    dir = 'dist' + root;
  fs.mkdirSync(dir, { recursive: true });
  for (const file of fs.readdirSync('scripts/practice/lab'))
    if (/\.(js|css|webp)$/.test(file))
      fs.copyFileSync('scripts/practice/lab/' + file, dir + file);
  const url = (t) => root + t.slug + '/';
  const links = (items) =>
    '<div class="lab-links">' +
    items
      .map(
        (t) =>
          `<a href="${url(t)}"><strong>${esc(t.title)}</strong><small>${esc(t.tip.split('。')[0])}</small></a>`
      )
      .join('') +
    '</div>';
  const trail = [
    ['/', 'ホーム'],
    ['/practice/', '練習問題'],
    [root, '学習ツール'],
  ];
  const groups = Object.keys(names).filter((s) =>
    tools.some((t) => t.subject === s)
  );
  page(
    root,
    '中学生の学習ツール・クイズ一覧',
    '中学理科の計算、雨温図、歴史の語呂合わせ、英語の並べ替え、一次関数などを教科別に練習できます。',
    '<div class="lab"><p class="kicker">中学の定期テスト対策</p><h1>学習ツール・クイズ</h1><div class="lab-tabs">' +
      groups.map((s) => `<a href="#${s}">${names[s]}</a>`).join('') +
      '</div>' +
      groups
        .map(
          (s) =>
            `<h2 id="${s}">${names[s]}</h2>${links(tools.filter((t) => t.subject === s))}`
        )
        .join('') +
      '<h2>タイピングで復習</h2><div class="lab-links"><a href="/typing/graph/">地理グラフタイピング</a><a href="/typing/rika/">理科タイピング</a></div></div>',
    null,
    null,
    trail
  );
  for (const t of tools) {
    const { subject, slug, title, tip, example, data, mode } = t;
    let extra = '';
    if (mode === 'search')
      extra =
        '<div id="events">' +
        data
          .map(
            ([year, event, hint]) =>
              `<article><b>${year}年</b><strong>${event}</strong><span>${hint}</span></article>`
          )
          .join('') +
        '</div>';
    if (mode === 'verb')
      extra =
        '<details><summary>不規則動詞の変化表を開く</summary><table><thead><tr><th>意味</th><th>原形</th><th>過去形</th><th>過去分詞</th></tr></thead><tbody>' +
        data
          .map(
            (r) =>
              '<tr>' + r.map((v) => '<td>' + v + '</td>').join('') + '</tr>'
          )
          .join('') +
        '</tbody></table></details>';
    if (subject === 'geography')
      extra =
        '<p class="sources">気象庁の月別平年値（1991〜2020年）をもとに作成　' +
        data
          .map(([city, href]) => `<a href="${esc(href)}">${city}</a>`)
          .join('　') +
        '</p><a href="/typing/graph/">地理グラフタイピングへ →</a>';
    const related = tools.filter((v) => v.subject === subject && v !== t);
    page(
      url(t),
      title + '｜中学' + names[subject],
      title + 'を無料で練習。' + tip,
      `<div class="lab"><p class="kicker"><a href="/practice/${subject}/">中学${names[subject]}</a>　／　<a href="${root}">学習ツール</a></p><h1>${title}</h1><p>${tip}</p>
 <div id="work"><noscript>練習にはJavaScriptを有効にしてください。</noscript></div>${extra}
 <aside><strong>覚え方・例題</strong><p>${example}</p></aside>
 <h2>関連する練習</h2>${links(related)}<p><a href="${root}">すべてのツールを見る →</a></p></div>
 <script id="lesson" type="application/json">${JSON.stringify(t).replaceAll('<', '\\u003c')}</script>`,
      subject,
      null,
      [...trail, [url(t), title]]
    );
  }
}
