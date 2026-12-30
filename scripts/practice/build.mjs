import { typingChoices } from './typing-choices.mjs';
import {workbookUnits} from './workbook.mjs';
import { geometry } from './geometry.mjs';
import { buildActivities } from './activities.mjs';
import { buildLab } from './lab/build.mjs';
import { mathText } from './algebra-format.mjs';
import { algebra } from './algebra.mjs';
import { supplement } from './supplement.mjs';
import { buildChoices, writeMix } from './choices.mjs';
import { buildQA } from './qa.mjs';
import fs from 'node:fs';
import { buildReview } from './review.mjs';
import sharp from 'sharp';
import { tsImport } from 'tsx/esm/api';
const { plainLabel } = await tsImport(
  '../../src/utils/ruby.ts',
  import.meta.url
);
const { eraMetas, topicMetas, chatLoaders } = await tsImport(
  '../../src/data/studyRegistry.ts',
  import.meta.url
);
const chatIds = new Set(Object.keys(chatLoaders));
const bySubject = {};
const byTopic = new Map();
for (const era of eraMetas) {
  const list = (bySubject[era.subjectId] ??= []);
  for (const t of topicMetas
    .filter((t) => t.eraId === era.id)
    .sort((a, b) => a.order - b.order)) {
    const path =
      '/subjects/' +
      era.subjectId +
      '/eras/' +
      era.id +
      '/topics/' +
      t.id +
      '/';
    byTopic.set(t.id, { path, chatId: t.chatId });
    if (chatIds.has(t.chatId)) list.push({ id: t.chatId, title: t.name, path });
  }
}

import topics from './data.mjs';
import { chapters, chapter, drills } from './math.mjs';
topics.push(...drills());
topics.sort(
  (a, b) =>
    a.chapter.localeCompare(b.chapter, 'en', { numeric: true }) ||
    a.order - b.order
);
const root = '/practice/',
  base = 'https://www.chatstudy.jp',
  paths = [];
const names = {
  history: '歴史',
  geography: '地理',
  math: '数学',
  science: '理科',
  english: '英語',
};
const subjects = Object.keys(names);
const badges = ['歴', '地', '数', '理', '英'];
const eras =
  'basics kodai-sekai jomon-yayoi-kofun asuka-nara-heian kamakura muromachi sengoku-azuchi-momoyama edo sekai-kindai bakumatsu meiji-ishin meiji daiichiji-sekai-taisen taisho showa-senzen dainiji-sekai-taisen sengo reisen gendai'.split(
    ' '
  );
const esc = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
const url = (t) => root + t.subject + '/' + t.slug + '/';
const hub = (s) => root + s + '/';
const count = (list) =>
  list.reduce((n, t) => n + t.qs.length, 0).toLocaleString('ja-JP');
const label = (s) =>
  ['history', 'geography', 'science'].includes(s)
    ? '一問一答・練習問題'
    : '練習問題・無料プリント';
const pick = (s) => topics.filter((t) => t.subject === s);
const nav = subjects.map((s) => `<a href="${hub(s)}">${names[s]}</a>`).join('');
fs.mkdirSync('dist' + root, { recursive: true });
for (const f of [
  'activity.js',
  'activity.css',
  'hero.svg',
  'style.css',
  'app.js',
  'test.js',
  'plan.js',
  'yayoi.webp',
  'rock.webp',
  ...[
    'strata.webp',
    'fern.webp',
    'light.webp',
    'jomon.webp',
    'kofun.webp',
    'delta.webp',
    'coast.webp',
    'factory.webp',
  ],
])
  fs.copyFileSync('scripts/practice/' + f, 'dist' + root + f);
await sharp('scripts/practice/hero.svg', { density: 240 })
  .resize(1200, 630, { fit: 'contain', background: '#e4faf4' })
  .flatten({ background: '#e4faf4' })
  .png()
  .toFile('dist/practice/share.png');
import { buildTerms } from './terms.mjs';
function page(path, title, desc, body, s, t, trail) {
  if (paths.includes(path)) throw Error(path);
  paths.push(path);
  const crumbs = trail ?? [
    ['/', 'ホーム'],
    [root, '練習問題'],
    ...(s ? [[hub(s), names[s]]] : path !== root ? [[path, title]] : []),
    ...(t ? [[path, t.title]] : []),
  ];
  const image =
    base +
    '/practice/' +
    (t && materials[t.slug] ? materials[t.slug] + '.webp' : 'share.png');
  const meta = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map(([u, name], i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name,
          item: base + u,
        })),
      },
      {
        '@type': t ? 'LearningResource' : 'CollectionPage',
        name: title,
        url: base + path,
        description: desc,
        inLanguage: 'ja',
        image,
        isPartOf: {
          '@type': 'WebSite',
          name: 'チャットでスタディ',
          url: base + '/',
        },
        ...(t
          ? {
              educationalLevel: '中学校',
              learningResourceType: t.cards.length
                ? ['練習問題', '一問一答']
                : '練習問題',
              about: names[s],
            }
          : {}),
      },
    ],
  };
  fs.mkdirSync('dist' + path, { recursive: true });
  fs.writeFileSync(
    'dist' + path + 'index.html',
    `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}｜チャットでスタディ</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${base + path}"><meta property="og:image" content="${image}"><meta property="og:site_name" content="チャットでスタディ"><meta property="og:type" content="website"><meta property="og:locale" content="ja_JP"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${image}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${base + path}"><link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/practice/style.css">${path.startsWith('/practice/terms/') ? '<link rel="stylesheet" href="/practice/terms.css"><script defer src="/practice/terms.js"></script>' : path.startsWith('/practice/lab/') ? '<link rel="stylesheet" href="/practice/lab/style.css"><script defer src="/practice/lab/tools.js"></script>' : trail ? '<link rel="stylesheet" href="/practice/activity.css"><script defer src="/practice/activity.js"></script>' : '<script defer src="/practice/app.js"></script>'}<script type="application/ld+json">${JSON.stringify(meta).replaceAll('<', '\\u003c')}</script></head>
<body><header><div><a href="/" class="logo"><b>•••</b>チャットでスタディ</a><nav><a href="/practice/">練習問題</a>${trail ? '<a href="/flashcards/">暗記カード</a><a href="/game/">勉強ゲーム</a>' : s ? nav.replace('href="' + hub(s) + '"', 'aria-current="page" href="' + hub(s) + '"') : nav}</nav><a href="/typing/top/" class="type">⌨ タイピング</a></div></header>
<main class="${s || ''}">${
      path !== root
        ? `<div class="crumb">${crumbs
            .slice(0, -1)
            .map(([u, n]) => `<a href="${u}">${n}</a>　›　`)
            .join('')}${esc(crumbs.at(-1)[1])}</div>`
        : ''
    }${body}</main>
<footer><a href="/practice/terms/">用語一覧</a>　<a href="/flashcards/">暗記カード</a>　<a href="/game/">勉強ゲーム</a>　<a href="/practice/qa/">一問一答</a>　<a href="/practice/chats/">チャット解説</a>　<a href="/">チャットでスタディ</a>　<a href="/practice/">練習問題一覧</a>　<a href="/typing/">タイプでスタディ</a><br><a href="/for-parents/">保護者の方へ</a>　<a href="/premium/">プレミアムコース</a></footer></body></html>`
  );
}
const renderQuestion = ([q, opts, idx, why, img, level], i) =>
  `<section class="q" data-index="${idx}"><h3><b>問 ${i + 1}　${{ basic: '基礎', standard: '標準', advanced: '発展' }[level] || ''}</b>${q}</h3>${img ? `<img src="/graphs/${img}" alt="問${i + 1}の図">` : ''}<div class="opts">${opts.map((o, j) => `<button><b>${'①②③④⑤⑥'[j]}</b> ${o}</button>`).join('')}</div><details><summary>答えと解説</summary><strong>${'①②③④⑤⑥'[idx]} ${opts[idx]}</strong><div>${why}</div></details></section>`;
buildReview({ topics, subjects, names, url, esc, page, renderQuestion });
const materials = {
  'sci1-strata': 'strata',
  'sci1-plant-groups': 'fern',
  'sci1-light': 'light',
  '03-jomon-era': 'jomon',
  '03-kofun-era': 'kofun',
  'geo2-landforms': 'delta',
  'geo2-tohoku': 'coast',
  '09-industrial-revolution': 'factory',
  '03-yayoi-era': 'yayoi',
  'sci1-volcano': 'rock',
};
const examples = {
  'math-g1-add-sub': [
    '−3 − (−8) の計算',
    '引く数の符号を反対にすると、−3 ＋ 8 です。絶対値の差は 5。絶対値が大きい 8 が正なので、答えは 5 です。',
    '最初の −3 の符号は変えません。',
  ],
  'math-g1-eq-basics': [
    '3x − 7 ＝ 8 を解く',
    '両辺に 7 を足すと 3x ＝ 15。両辺を 3 で割ると x ＝ 5。元の左辺は 3 × 5 − 7 ＝ 8 になり、右辺と一致します。',
    '移項で符号が変わる理由は、両辺に同じ数を足したり引いたりするからです。',
  ],
  'math-g2-slope-intercept': [
    '2点 (1, 5)、(3, 9) を通る直線の式',
    '傾きは (9 − 5) ÷ (3 − 1) ＝ 2。y ＝ 2x ＋ b に (1, 5) を代入すると 5 ＝ 2 ＋ b。したがって y ＝ 2x ＋ 3 です。',
    'x と y の変化量を求めるときは、引く順番をそろえます。',
  ],
  'math-g2-probability': [
    'さいころを2個振り、和が 5 になる確率',
    '2個を赤と青で区別すると、全部で 6 × 6 ＝ 36 通り。和が 5 になる組は (1,4)、(2,3)、(3,2)、(4,1) の4通りなので、確率は 4/36 ＝ 1/9 です。',
    '和が 2 から 12 の11種類でも、各和が出る確率は同じではありません。',
  ],
  'math-g3-quad-formula': [
    '2x² ＋ 3x − 1 ＝ 0 を解く',
    'a ＝ 2、b ＝ 3、c ＝ −1 です。根号の中は b² − 4ac ＝ 9 ＋ 8 ＝ 17。解の公式に代入すると x ＝ (−3 ± √17) / 4 です。',
    '分母の 2a で分子全体を割ります。',
  ],
  'math-g3-factoring-basics': [
    '6x² − 9x の因数分解',
    '6 と 9 の最大公約数は 3。両方の項に x もあるので、3x でくくると 3x(2x − 3) です。',
    '最後に展開して元の式になることを確かめます。',
  ],
  'math-g3-sqrt-add-expand': [
    '√12 ＋ √27 の計算',
    '√12 は √(4 × 3) ＝ 2√3。√27 は √(9 × 3) ＝ 3√3。同じ √3 が合わせて5個なので、5√3 です。',
    '根号の中の数どうしを足して √39 にはできません。',
  ],
};
function lesson(t) {
  const example = examples[t.slug];
  if (example)
    return (
      '<details class="example"><summary>例題　' +
      example[0] +
      '</summary><p>' +
      example[1] +
      '</p><strong>ポイント　' +
      example[2] +
      '</strong></details>'
    );
  return '';
}
page(
  '/practice/chats/',
  '中学生のチャット解説一覧｜歴史・地理・理科・英語・数学',
  '歴史と地理、理科の実験、英文法、数学の解き方を会話形式で学べます。教科ごとに単元を選んで、つまずいたところから復習できます。',
  '<h1>チャット解説一覧</h1><p>先生と生徒の会話を読みながら、考え方を確認しよう。</p><div class="actions">' +
    Object.keys(bySubject)
      .map((s) => '<a href="#' + s + '">' + names[s] + '</a>')
      .join('') +
    '</div>' +
    Object.entries(bySubject)
      .map(
        ([s, chats]) =>
          '<section id="' +
          s +
          '"><h2>' +
          names[s] +
          '</h2><div class="rows">' +
          chats
            .map(
              (c) =>
                '<a class="row ' +
                s +
                '" href="/chat/' +
                c.id +
                '/"><strong>' +
                esc(plainLabel(c.title)) +
                '</strong><span>読む ›</span></a>'
            )
            .join('') +
          '</div></section>'
      )
      .join('')
);
const choices = buildChoices({ topics, esc });
const topicId = (t) =>
  t.slug === '12-industrial-revolution'
    ? 'japan-industrial-revolution'
    : t.slug.replace(/^\d+-/, '');
const chatId = (t) => byTopic.get(topicId(t))?.chatId ?? topicId(t);
const references = buildTerms({ choices, page, esc, names });
const mathGames = [algebra, geometry].map((build) =>
  build((s) => mathText(s, esc))
);
supplement([...choices, ...mathGames], esc);
const extras = typingChoices(esc);
writeMix([...choices,...extras.filter(g=>!g.local)], 'dist/practice/qa/mix-catalog');
writeMix(extras.filter(g=>g.local), 'tmp/local-qa/practice/qa/mix-catalog');
for (const game of mathGames) {
  const {slug, units}=game;
  game.workUnits=workbookUnits(game);
  const sets = [...units,...game.workUnits.filter(u=>!u.members)].map((u) => ({
    unit: u.id,
    name: u.title,
    path: u.path,
    ids: u.items,
    correct: u.questions
      .map((html) => html.match(/data-index="(\d)"/)[1])
      .join(''),
  }));
  fs.writeFileSync(
    'dist/typing/mix-catalog/' + slug + '.json',
    JSON.stringify(sets)
  );
}
buildQA({
  topics,
  url,
  choices: [...choices, ...mathGames, ...extras],
  paths,
  eras,
  chatIds,
  chatId,
  bySubject,
  references,
});
const quizPaths = new Map(
  choices.flatMap((g) => g.units.map((u) => [u.id.split('/').at(-1), u.path]))
);
const search = `<form role="search" action="/practice/"><input type="search" name="q" aria-label="単元を検索" placeholder="単元を検索　例：因数分解"><button>検索</button></form>`;
const card = (t, compact = false) => {
  const img = materials[t.slug];
  const thumb = img
    ? '<img loading="lazy" width="84" height="56" alt="" src="/practice/' +
      img +
      '.webp">'
    : '';
  const label =
    compact === true
      ? ''
      : '<small>' + t.group + ' · ' + names[t.subject] + '</small>';
  return (
    '<a class="row ' +
    t.subject +
    '" href="' +
    url(t) +
    '">' +
    thumb +
    label +
    '<strong>' +
    esc(t.title) +
    '</strong><span>' +
    t.qs.length +
    '問　›</span></a>'
  );
};
const featured = [
  '16-ww2-outbreak',
  'geo1-earth-shape',
  'math-g3-factoring-formulas',
  'sci1-solution-properties',
  'eng-be-verbs',
].map((id) => topics.find((t) => t.slug === id));
const results = `<section id="results" hidden><h2 aria-live="polite"></h2><div class="rows"></div></section>`;
const school = subjects
  .map(
    (s, i) =>
      `<a class="tile ${s}" href="${hub(s)}"><b>${badges[i]}</b><strong>${names[s]}</strong><small>${pick(s).length}単元</small></a>`
  )
  .join('');
page(
  root,
  '中学生の無料練習問題・プリント｜数学・英語・理科・社会',
  `中学の数学・英語・理科・歴史・地理を全${topics.length}単元から検索。解説付きの問題をその場で採点し、間違えた問題を復習。問題と解答の印刷にも対応。`,
  `<div class="hero"><div><small>中学 1〜3 年　／　全 ${count(topics)} 問</small><h1>中学生の<span>練習問題</span></h1><p>その場で採点。解説付きで印刷も無料。</p>${search}</div><img src="/practice/hero.svg" width="430" height="270" alt=""></div>
${results}<div id="recent" hidden></div><a class="qa-entry" href="/practice/qa/"><strong>地理・歴史・英語・理科の一問一答</strong><span>重要語句を復習　→</span></a><div class="tool-links"><a href="/flashcards/">暗記カード　›<small>めくって覚えて、翌日に復習</small></a><a href="/game/">勉強ゲーム　›<small>4択クイズ・60秒チャレンジ</small></a></div><section><h2>教科から探す</h2><div class="tiles">${school}</div><div class="shortcuts">${[1, 2, 3].map((n) => `<a href="/practice/grade${n}/">中${n}の問題　›</a>`).join('')}</div></section>
<section><h2>定期テスト対策</h2><div class="tool-links"><a href="/practice/terms/">用語一覧で調べる　›<small>歴史人物・理科の重要語句・英単語など</small></a><a href="/practice/lab/">学習ツール・クイズ　›<small>計算、並べ替え、雨温図、グラフ作成</small></a><a href="/practice/chats/">チャットで復習　›<small>歴史・英語・数学の解説一覧</small></a><a href="/typing/">タイピングで暗記　›<small>パソコンで用語を練習</small></a><a href="/practice/test/">確認テストを作る　›<small>単元・難易度・問題数を選択</small></a><a href="/practice/plan/">1週間の学習計画表　›<small>予定を記入して印刷</small></a></div><div class="rows">${featured.map(card).join('')}<a class="row game" href="/typing/"><small>パソコンで挑戦</small><strong>歴史タイピング</strong><span>⌨　›</span></a></div><div class="methods"><a href="/practice/social/">社会の一問一答</a><a href="/practice/qa/subject/science/">理科の一問一答</a><a href="/practice/math/math-g3-factoring-formulas/#drill">因数分解ドリル</a><a href="/practice/science/sci1-solution-properties/#calc">濃度計算機</a></div></section>`
);
fs.writeFileSync(
  'dist/practice/search.json',
  JSON.stringify(
    topics.map((t) => [
      t.group +
        (t.subject === 'math' ? chapter(t) : '') +
        '中学' +
        names[t.subject] +
        label(t.subject) +
        (['history', 'geography'].includes(t.subject) ? '社会' : '') +
        (/pos-neg|add-sub/.test(t.slug) ? '正負の数' : '') +
        t.title +
        t.sub +
        (t.slug === 'sci1-solution-properties' ? '質量パーセント濃度' : ''),
      card(t),
      names[t.subject],
    ])
  )
);
const titles = {
  'sci2-weather-observation': '天気と気象観測の問題｜天気記号・乾湿計・圧力',
  'math-g1-inverse': '反比例のグラフと式の練習問題・無料プリント',
  '16-ww2-outbreak': '第二次世界大戦の一問一答・練習問題',
  'math-g3-factoring-formulas': '因数分解の練習問題と解き方・自動出題ドリル',
  'sci1-solution-properties':
    '質量パーセント濃度の求め方・計算問題と水溶液の性質',
};
function directory(slug, title, desc, sections) {
  page(
    hub(slug),
    title,
    desc,
    `<h1>${title}</h1><p>${desc}</p><div class="actions">${sections.map(([name], i) => `<a href="#s${i}">${name}</a>`).join('')}</div>${sections.map(([name, list], i) => `<section id="s${i}"><h2>${name}</h2><div class="rows">${list.map(card).join('')}</div></section>`).join('')}`
  );
}
for (const n of [1, 2, 3]) {
  const sections = ['math', 'english', 'science', 'geography']
    .map((s) => [names[s], pick(s).filter((t) => t.group === '中' + n)])
    .filter(([, list]) => list.length);
  directory(
    'grade' + n,
    `中${n}の練習問題・無料プリント`,
    `中${n}の${sections.map(([k]) => k).join('・')}の定期テスト対策。全${count(sections.flatMap(([, list]) => list))}問。単元ごとに答えと解説を確認し、問題だけを印刷できます。`,
    sections
  );
}
directory(
  'social',
  '中学社会の一問一答・練習問題',
  '歴史は時代別、地理は学年別に選べます。単元ページの「一問一答」で答えを隠して暗記し、選択問題で確かめましょう。',
  ['history', 'geography'].flatMap((s) =>
    [...new Set(pick(s).map((t) => t.group))].map((g) => [
      names[s] + '・' + g,
      pick(s).filter((t) => t.group === g),
    ])
  )
);

const mathGrades = chapters
  .map((units, i) => {
    const grade = '中' + (i + 1);
    const href = hub('math/grade' + (i + 1));
    const sections = units.map((name) => [
      name,
      pick('math').filter((t) => t.group === grade && chapter(t) === name),
    ]);
    directory(
      'math/grade' + (i + 1),
      grade + '数学の練習問題・無料プリント',
      units.join('、') + 'の問題を選んで、解き方を確認できます。',
      sections
    );
    return `<section><h2><a href="${href}">${grade}数学の練習問題　›</a></h2><div class="actions">${units.map((name, j) => `<a href="${href}#s${j}">${name}</a>`).join('')}</div>${sections.map(([name, items]) => `<h3>${name}</h3><div class="rows math-list">${items.map((t) => card(t, true)).join('')}</div>`).join('')}</section>`;
  })
  .join('');
for (const s of subjects) {
  const list = pick(s),
    groups = [...new Set(list.map((t) => t.group))];
  page(
    hub(s),
    `中学${names[s]}の${label(s)}`,
    `中学${names[s]}の全${list.length}単元・${count(list)}問。${groups.join('・')}の範囲から選び、解説付きで無料演習。印刷や解き直しにも対応。`,
    s === 'math'
      ? `<h1>中学数学の練習問題・無料プリント</h1><p>全${count(list)}問。単元を選ぶと、採点・解説・問題と解答の印刷ができます。</p><div class="shortcuts">${[1, 2, 3].map((n) => `<a href="/practice/math/grade${n}/">中${n}数学　›</a>`).join('')}</div><p class="guide"><a href="/practice/qa/algebra/">代数のチャットと四択 ›</a>　<a href="/practice/qa/geometry/">図形・確率・データのチャットと四択 ›</a></p>${mathGrades}`
      : `<h1>中学${names[s]}の${label(s)}</h1><p>${list.length}単元　全${count(list)}問</p><div class="actions">${groups.map((g, i) => `<a href="#g${i}">${g}</a>`).join('')}</div>${groups
          .map(
            (g, i) =>
              `<section id="g${i}"><h2>${g}</h2><div class="rows">${list
                .filter((t) => t.group === g)
                .map((t) => card(t, true))
                .join('')}</div></section>`
          )
          .join('')}`,
    s
  );
  for (const [index, t] of list.entries()) {
    const topicLink = byTopic.get(topicId(t))?.path;
    const id = chatId(t);
    const chat = chatIds.has(id)
      ? '<a href="/chat/' + id + '/">チャット解説</a>'
      : '';
    const typing =
      s === 'history'
        ? eras[t.era - 1]
        : s === 'english'
          ? 'eitango'
          : s === 'geography'
            ? 'chizu'
            : '';
    const choiceLink =
      quizPaths.get(s === 'history' ? typing : t.slug.replace(/^eng-/, '')) ||
      (s === 'geography' ? '/practice/qa/subject/geography/' : '');
    const reference = references.get(choiceLink);
    const name =
      t.slug === 'sci1-solution-properties'
        ? '水溶液の性質と質量パーセント濃度'
        : t.title;
    const level = t.group.startsWith('中') ? t.group : '中学';
    const title =
      (titles[t.slug] || `${name}の${label(s)}`) +
      `｜${level}${names[s]}${s === 'math' && !name.includes(chapter(t)) ? '・' + chapter(t) : ''}`;
    const related = list
      .slice(index + 1, index + 3)
      .concat(list.slice(Math.max(0, index - 2), index))
      .slice(0, 2);
    page(
      url(t),
      title,
      `${level}${names[s]}「${name}」の${t.cards.length ? '一問一答' + t.cards.length + '問と' : ''}練習問題${t.qs.length}問。${t.sub.replace(/。$/, '')}。答えと解説を確認しながら学習でき、問題プリントを無料で印刷できます。`,
      `<article class="${s}"><small>${level}${names[s]}　／　全${t.qs.length}問</small><h1>${esc(name)}</h1><p>${esc(t.sub)}</p>
 ${s === 'math' ? `<p class="guide"><a href="/practice/math/grade${level.at(-1)}/#s${chapters[Number(level.at(-1)) - 1].indexOf(chapter(t))}">${level}数学・${chapter(t)}の問題一覧へ →</a></p>` : ''}<div class="actions"><a href="#quiz">練習問題へ ↓</a>${t.cards.length ? '<a href="#cards">一問一答</a>' : ''}${t.deck?.length ? `<a href="/flashcards/${s}/#${t.slug}">暗記カード</a>` : ''}${typing ? `<a href="/typing/${typing}/">タイピング</a>` : ''}${chat}<button data-print="sheet">問題を印刷</button><button data-print="key">解答を印刷</button></div>
 ${t.slug === 'sci1-solution-properties' ? `<aside id="calc"><h2>質量パーセント濃度の求め方</h2>溶質の質量 ÷ 溶液全体の質量 × 100<br>水と食塩を合わせた重さで割るのがポイントです。<p><label>水 <input type="number" min="0" value="90"> g</label> ＋ <label>食塩 <input type="number" min="0" value="10"> g</label></p><output></output></aside>` : ''}
 ${t.slug === 'math-g3-factoring-formulas' ? `<section id="drill"><h2>因数分解の解き方</h2><p>x² ＋ 5x ＋ 6 なら、足して 5、かけて 6 になる整数を探します。2 と 3 なので、答えは (x＋2)(x＋3) です。</p><h3>何度でも練習</h3><div id="expression"></div><div class="opts"></div><output aria-live="polite"></output><button id="another">別の問題</button></section>` : ''}
 ${lesson(t)}<div class="studybar" id="questions"><h2 id="quiz">練習問題</h2><button id="mode" aria-pressed="false">1問ずつ解く</button></div><div class="score"><output aria-live="polite"></output><button id="retry" disabled>間違いを解き直す</button><button id="reset">最初から</button></div>
 ${t.qs.map(renderQuestion).join('')}
 <div id="step" hidden><button id="prev">前の問題</button><span></span><button id="next">次の問題</button></div><div id="done" hidden></div>
 ${t.cards.length ? `<section id="cards"><h2>${esc(t.title)}の一問一答</h2><div class="actions"><button id="shuffleCards">順番を混ぜる</button><button id="hideCards">答えをすべて表示</button><a href="/practice/qa/">他の単元へ</a></div>${t.cards.map(([q, a]) => `<details><summary>${q}</summary><strong>${a}</strong></details>`).join('')}</section>` : ''}
 <section class="related"><div class="tool-links">${topicLink ? `<a href="${topicLink}">${esc(name)}の解説と確認クイズ　›</a>` : ''}${reference ? `<a href="${reference.href}">${esc(reference.title)}　›</a>` : ''}${choiceLink ? `<a href="${choiceLink}">一問一答で復習　›</a>` : ''}<a href="/game/${s}/#${t.slug}">この単元で4択クイズ　›</a>${t.deck?.length ? `<a href="/flashcards/${s}/#${t.slug}">暗記カードで復習　›</a>` : ''}<a href="/practice/test/?unit=${url(t)}">この範囲で確認テストを作る　›</a><a href="/practice/plan/">1週間の計画表　›</a></div><h2>続けて解く</h2><div class="rows">${related.map(card).join('')}</div><p><a href="${hub(s)}">${names[s]}の単元一覧へ →</a></p></section></article>`,
      s,
      t
    );
  }
}
buildActivities({ page, topics, names, esc, url });
buildLab({ page, names, esc });
fs.writeFileSync('dist/practice/paths.json', JSON.stringify(paths));
console.log('Practice pages:', paths.length);

// Vite copies static typing pages before this build. Include the shared tracker
// once, including on legacy games that have no Google tag of their own.
if (fs.existsSync('dist/typing')) {
  for (const file of fs.readdirSync('dist/typing', {recursive:true})) {
    if (!file.endsWith('.html')) continue;
    const path = 'dist/typing/' + file;
    const html = fs.readFileSync(path,'utf8');
    if (!html.includes('/typing/item-stats.js') || html.includes('/study-metrics.js')) continue;
    fs.writeFileSync(path, html
      .replace('</head>', '<script defer src="/study-metrics.js?v=2"></script></head>')
      .replace(/(drill|study)\.js\?v=(\d+)/g, '$1.js?v=$2-m2'));
  }
}
