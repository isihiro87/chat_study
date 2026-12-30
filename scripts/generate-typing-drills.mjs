import { catalog } from './lib/typing-catalog.mjs';
/**
 * タイプでスタディの「歴史以外」のページを生成する（県庁所在地・中学英単語・国旗・世界の首都・地図）
 *
 *   node scripts/generate-typing-drills.mjs
 *
 * 書き出すもの:
 *   - public/typing/romaji.js            … study.js のローマ字判定（@engine-start〜end）を切り出したもの
 *   - public/typing/shuto/index.html     … 世界の首都タイピング
 *   - public/typing/kenchou/index.html    … 県庁所在地タイピング
 *   - public/typing/eitango/index.html    … 中学英単語タイピング（入口）
 *   - public/typing/eitango/chu{1,2,3}/index.html … 学年別
 *   - public/typing/kokki/index.html      … 国旗タイピング（国旗SVGは public/typing/flags/。FLAG_SVG_DIR=svg-country-flags の svg フォルダ で取り直す）
 *   - public/typing/drill-pages.json      … サイトマップ用URL（generate-typing-pages.mjs が合流させる）
 * 最後に generate-typing-pages.mjs を実行して pages.json / sitemap.xml を更新する。
 * ゲーム本体は public/typing/drill.js / drill.css（手書き）。歴史の study.js には手を入れない。
 * 英単語の原本: data/content/english/vocabulary/（読み取りのみ）
 */
import { gameMenu } from './lib/typing-menu.mjs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { capitalItems } from './lib/capitals.mjs';
import { AREAS, COMMON, COUNTRIES as WORLD } from './lib/countries.mjs';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const TYPING = resolve(REPO, 'public', 'typing');
const SITE = 'https://www.chatstudy.jp';
const GA = 'G-5QPYB27572';

/* ---------- ローマ字判定を study.js から切り出す ---------- */
const engine = readFileSync(resolve(TYPING, 'study.js'), 'utf8');
const a = engine.indexOf('/* @engine-start'), b = engine.indexOf('/* @engine-end');
if (a < 0 || b < 0) throw new Error('study.js に @engine の目印がありません');
writeFileSync(resolve(TYPING, 'romaji.js'),
  `// 自動生成: scripts/generate-typing-drills.mjs が study.js から切り出し（直接編集しない）\n(function(){\n${engine.slice(a, b)}\nwindow.TDS_ROMAJI={compileKana,compileRaw};\n})();\n`);

/* ---------- 47都道府県 ---------- */
import { PREFS } from './lib/prefectures.mjs';
const REGIONS = [...new Set(PREFS.map((p) => p[4]))];
const shortName = (p) => (p === '北海道' ? p : p.replace(/[都府県]$/, ''));
// 県名と県庁所在地の名前がちがう県（東京都は「東京」なので含めない）
const differs = (p) => shortName(p[0]) !== p[2].replace(/市$/, '');
const officeWord = (p) => (p === '北海道' ? '道庁' : p.endsWith('都') ? '都庁' : p.endsWith('府') ? '府庁' : '県庁');

const regionSets = (items) => REGIONS.map((r, k) => ({
  id: 'r' + k, name: r, items: items.map((it, i) => (it.group === r ? i : -1)).filter((i) => i >= 0),
}));

const kenItems = PREFS.map((p, i) => ({
  id: 'k' + (i + 1), ask: `${p[0]}の${officeWord(p[0])}所在地は？`, ans: p[3], term: p[2],
  note: p[4], group: p[4], short: shortName(p[0]),
}));

/* ---------- 国旗 ---------- */
// 国の一覧は scripts/lib/countries.mjs（世界地図と共通・197か国）。ここでは [国名, よみ, コード, 地域名] に並べかえて使う
const AREA_NAME = Object.fromEntries(AREAS);
const COUNTRIES = WORLD.map(([code, name, yomi, area]) => [name, yomi, code, AREA_NAME[area]]);
// 「にている国旗」セット。ならべて覚えると、ちがいに気づける組み合わせ
const SIMILAR = [['id', 'mc', 'pl'], ['ro', 'td'], ['nl', 'lu'], ['ie', 'ci', 'it'], ['au', 'nz'], ['no', 'is', 'dk', 'se', 'fi'], ['co', 'ec', 've']];
const FLAG_REGIONS = AREAS.map(([, name]) => name);
// 中学の地理でよく出る国（79か国）。はじめての人はここから
const commonSet = (items) => ({ id: 'common', name: `よく出る国（${COMMON.size}か国）`, items: items.map((it, i) => (COMMON.has(it.code) ? i : -1)).filter((i) => i >= 0) });
// 国旗の画像は svg-country-flags（Wikipedia の国旗・パブリックドメイン）。国ごとの本当の縦横比のまま使う
// （4:3 などにそろえた素材は使わない。日本 2:3、スイス 1:1、ネパールは四角でない）。
// FLAG_SVG_DIR に svg-country-flags パッケージの svg/ フォルダを渡すとコピーし直す
const FLAG_RATIO = {};
{
  const out = resolve(TYPING, 'flags');
  const src = process.env.FLAG_SVG_DIR;
  mkdirSync(out, { recursive: true });
  for (const [, , code] of COUNTRIES) {
    const dest = resolve(out, code + '.svg');
    if (src) {
      const svg = readFileSync(resolve(src, code + '.svg'), 'utf8');
      if (/<script|\son\w+\s*=|javascript:|<foreignObject|xlink:href\s*=\s*"(?!#)/i.test(svg)) throw new Error(`${code}.svg に外部参照か実行できる中身があります`);
      writeFileSync(dest, svg);
    }
    const head = readFileSync(dest, 'utf8').match(/<svg[^>]*>/)[0];
    const vb = head.match(/viewBox="([^"]+)"/);
    const [w, h] = vb ? vb[1].trim().split(/[\s,]+/).slice(2).map(Number) : [head.match(/width="([\d.]+)/)[1], head.match(/height="([\d.]+)/)[1]].map(Number);
    if (!(w > 0 && h > 0)) throw new Error(code + '.svg の大きさが読めません');
    FLAG_RATIO[code] = Math.round((w / h) * 1000) / 1000;   // 横 ÷ 縦
  }
  if (src) writeFileSync(resolve(out, 'LICENSE.txt'), '国旗の画像は svg-country-flags ( https://github.com/hjnilsson/country-flags ) を使っています。\n元は Wikipedia (Wikimedia Commons) の国旗の画像で、パブリックドメインです。縦横比は各国の国旗のとおりです。\n');
  for (const group of SIMILAR) for (const code of group) if (!COUNTRIES.some((c) => c[2] === code)) throw new Error('SIMILAR に一覧にない国: ' + code);
}
const flagItems = COUNTRIES.map(([name, yomi, code, region]) => ({
  id: 'f-' + code, code, ask: 'この国旗の国は？', ans: yomi, term: name, flag: code, ratio: FLAG_RATIO[code], note: region, group: region, short: name,
}));

/* ---------- 中学英単語 ---------- */
const VOCAB = resolve(REPO, 'data', 'content', 'english', 'vocabulary');
const GRADES = [
  { dir: '01-english-grade1', slug: 'chu1', name: '中1' },
  { dir: '02-english-grade2', slug: 'chu2', name: '中2' },
  { dir: '03-english-grade3', slug: 'chu3', name: '中3' },
];
const MAX_SET = 30;
const SPELLABLE = /^[A-Za-z][A-Za-z'.\- ]*$/;
for (const g of GRADES) {
  const seen = new Set();
  const lessons = [];
  const files = readdirSync(resolve(VOCAB, g.dir)).filter((f) => f.endsWith('.json'));
  const docs = files.map((f) => JSON.parse(readFileSync(resolve(VOCAB, g.dir, f), 'utf8')))
    .sort((x, y) => (x.order ?? 0) - (y.order ?? 0) || String(x.topicId).localeCompare(String(y.topicId), 'en', { numeric: true }));
  g.items = [];
  for (const doc of docs) {
    const idx = [];
    for (const c of doc.flashcards || []) {
      const word = String(c.front || '').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
      if (!word || word.includes('...') || word.length > 22 || !SPELLABLE.test(word)) continue;
      if (seen.has(word.toLowerCase())) continue;
      seen.add(word.toLowerCase());
      const back = String(c.back || '').trim();
      const m = back.match(/^(.*?)\s*※\s*(.*)$/);
      idx.push(g.items.length);
      g.items.push({ id: c.id, ask: (m ? m[1] : back) || back, note: m ? m[2] : '', ans: word, term: word });
    }
    if (!idx.length) continue;
    const label = String(doc.subtitle || doc.name || '').replace(/の(語彙|単語)$/, '').trim();
    const name = label.length > 18 ? label.slice(0, 17) + '…' : label;
    // 1セットは30語まで。超える単元は均等に分ける（60語→30×2、34語→17×2）
    const parts = Math.ceil(idx.length / MAX_SET);
    for (let k = 0; k < parts; k++) {
      const chunk = idx.slice(Math.round((idx.length * k) / parts), Math.round((idx.length * (k + 1)) / parts));
      lessons.push({ id: parts > 1 ? `${doc.topicId}-${k + 1}` : doc.topicId, name: parts > 1 ? `${name}（${k + 1}/${parts}）` : name, items: chunk });
    }
  }
  g.lessons = lessons;
}

/* ---------- HTML ---------- */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

const CSS_V = 46;
// ヘッダー左上（○○タイピング）はそのゲームのはじめへ、右上の「ホーム」はゲーム一覧（/typing/top/）へ。
// 地図は日本地図・世界地図それぞれのページがはじめ（GAME_TOP に無いときは今のページ）
// SNS で共有したときの画像（scripts/generate-typing-og.mjs で作る）。歴史は public/typing/og-image.png
const OG_IMAGE = { shuto: () => 'shuto', kenchou: () => 'kenchou', eitango: () => 'eitango', kokki: () => 'kokki', chizu: (path) => (path.includes('/sekai/') ? 'sekai' : 'nihon') };
const GAME_TOP = { grammar:'/typing/grammar/', shuto: '/typing/shuto/', kenchou: '/typing/kenchou/', eitango: '/typing/eitango/', kokki: '/typing/kokki/' };
import { graphItems, graphSets, chart, source } from './lib/typing-graphs.mjs';
import { emperors, premiers } from './lib/typing-leaders.mjs';
const BRAND = { grammar:'英文法タイピング', tenno:'歴代天皇タイピング', souri:'歴代総理大臣タイピング', graph: '地理グラフタイピング', rika: '理科タイピング', genso: '元素記号タイピング', shuto: '世界の首都タイピング', kenchou: '県庁所在地タイピング', eitango: '英単語タイピング', kokki: '国旗タイピング', chizu: '地図タイピング' };
// 一覧の見出しと、プレイ画面の案内。教科ごとにちがう文
const LIST_WORD = { grammar:'英語の例文', tenno:'歴代天皇', souri:'歴代総理大臣', graph: '地理グラフ', rika: '理科用語', genso: '元素記号', shuto: '首都', kenchou: '県庁所在地', eitango: '英単語', kokki: '国旗', chizu: '場所' };

function page({ path, nav, title, description, h1, catch: lead, crumbs, data, listHtml, extraPanel = '', speak = false, about = '', faq = [], switcher = '', listNote = '' }) {
  const url = SITE + path;
  const brandName = BRAND[nav];
  const resource = {
    '@context': 'https://schema.org', '@type': 'LearningResource',
    name: h1, url, description, inLanguage: 'ja', isAccessibleForFree: true,
    learningResourceType: 'タイピングゲーム', educationalLevel: '中学校',
    teaches: data.lessonId ? data.sets.find(set => set.id === data.lessonId).name : LIST_WORD[nav],
  };
  const faqLd = faq.length ? `\n<script type="application/ld+json">${json({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, ans]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ans.replace(/<[^>]+>/g, '') } })) })}</script>` : '';
  const ld = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [['タイプでスタディ', SITE + '/typing/top/'], ...crumbs].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  };
  return `<!DOCTYPE html>
<!-- 自動生成: scripts/generate-typing-drills.mjs（直接編集しない） -->
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="index,follow,max-image-preview:large">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/png" sizes="96x96" href="/favicon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="タイプでスタディ">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/typing/og/${OG_IMAGE[nav] ? OG_IMAGE[nav](path) : 'top'}.png?v=1">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="ja_JP">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${json(ld)}</script>
<script type="application/ld+json">${json(resource)}</script>${faqLd}
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
if(!/^(localhost|127\\.0\\.0\\.1|\\[::1\\])$/.test(location.hostname)){gtag('js',new Date());gtag('config','${GA}');}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;700;800&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/typing/drill.css?v=${CSS_V}${nav === 'kokki' ? '-flag' : nav === 'dinosaur' ? '-grid' : ''}">
<link rel="stylesheet" href="/typing/selection.css?v=4">
</head>
<body class="subj-${nav}${data.extra ? ' extra-game' : ''}${data.atlas ? ' atlas-game' : data.mania ? ' mania-game mania-'+data.mania : ''}">
  <noscript><style>body:not([data-screen]) .lesson-preview{display:block}.list-tools,.preview-tip,.lesson-menu,#ready>:not(h1){display:none}</style><p>ゲームにはJavaScriptが必要です。学習用の一覧はそのまま読めます。</p></noscript>
<header id="siteHeader"><nav aria-label="メインメニュー">
  <a class="brand" href="${GAME_TOP[nav] || path}" aria-label="${esc(brandName)}のはじめへ"><img src="/typing/favicon.svg" width="32" height="32" alt=""><span class="brand-copy">${esc(brandName)}<small>タイプでスタディ</small></span></a>
${gameMenu(path)}
  <a class="home-link" href="/typing/top/" aria-label="タイピングゲーム一覧へ"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9"/></svg>ホーム</a>
</nav></header>
<div class="wrap">
<section id="home">
  ${data.lessonId ? '' : `<div class="logo"><h1>${esc(h1)}</h1><p>${esc(lead)}</p></div>`}
  <section class="panel ready-card" id="ready"${data.lessonId ? '' : ' hidden'}>
    <button class="btn" type="button" id="backToSets">← 選びなおす</button>
    <div id="readyLabel">タイピング練習</div>
    ${data.lessonId ? `<h1 id="readyName">${esc(h1)}</h1>` : '<h2 id="readyName"></h2>'}
    <div class="flow-switch"${data.recallOnly ? ' hidden' : ''} aria-label="練習方法" role="group">
      <button type="button" class="chip" data-flow="auto">見て打つ</button>
      <button type="button" class="chip" data-flow="test">かくして打つ</button>
    </div>
    <div class="flow-switch" id="countRow" role="group" aria-label="問題数">
      <button type="button" class="chip" data-count="10">10問</button>
      <button type="button" class="chip" data-count="99999">全問</button>
    </div>
    ${data.sentences ? `<div id="sentenceFilters">
      <div class="filters-title"><strong>難易度</strong><small>複数選択OK</small><button type="button" id="resetFilters">すべて選択</button></div>
      <div class="sentence-row" role="group" aria-label="難易度">${['低い','ふつう','高い'].map((label,i) =>
        `<label><input type="checkbox" data-filter="level" value="${i+1}"${i < 2 ? ' checked' : ''}><span>${label}</span></label>`).join('')}</div>
    </div>` : ''}
    ${speak ? `<details class="english-settings">
      <summary>入力設定 <span id="inputSummary"></span></summary>
      <fieldset><legend>正確に入力する項目を選択</legend>
      <label><input type="checkbox" data-rule="space">スペース</label>
      <label><input type="checkbox" data-rule="case">大文字・小文字</label>
      <label><input type="checkbox" data-rule="comma">カンマ（,）</label>
      <label><input type="checkbox" data-rule="period">ピリオド（.）</label>
      </fieldset><small>チェックなしなら省略OK。設定はこの端末に保存します。</small>
    </details>` : ''}
    <p id="readyFlow" aria-live="polite"></p>
    <button type="button" class="quick" id="startBtn">
      <img src="/typing/art/haru-joy.webp" alt="" width="84" height="90">
      <span>スタート<small>Enter でもOK</small></span>
    </button>
  </section>
  <p class="touch-note">このページでは「答えをかくす」で復習できます。</p>
  <div class="panel choice-panel">
${switcher}    ${speak ? '<h2>単元をえらぶ</h2><p id="gradeProgress"></p>' : '<h2>' + (data.ordered && !data.extra ? '打つ順番をえらぶ' : '練習する範囲をえらぶ') + '</h2><div class="set-grid" id="setGrid"></div>'}
    ${speak ? `<nav class="grades" aria-label="学年をえらぶ">${GRADES.map(g => `<a href="${data.sentences ? '/typing/grammar/#' + g.slug : '/typing/eitango/' + g.slug + '/'}" data-grade="${g.slug}"><strong>${g.name}</strong><small>${data.sentences ? grammarCourses.find(c=>c.grade===g.slug).sets.length-1 : g.lessons.length}単元</small></a>`).join('')}</nav>` : ''}
    ${speak ? '<div class="lesson-menu"><div class="set-grid lessons" id="setGrid"></div><div id="gradeReview"></div></div>' : ''}
  </div>
  ${speak && !data.lessonId ? `<details class="panel unit-index"><summary>${esc(h1)}の単元一覧</summary>
    ${(data.courses || [data]).map(c => `<nav aria-label="${esc(c.label)}の単元"><h3>${esc(c.label)}</h3>
      ${c.sets.filter(s => s.path).map(s => `<a href="${s.path}">${esc(s.name)}</a>`).join('\n      ')}
    </nav>`).join('\n    ')}
  </details>` : ''}
  <button class="lesson-start" type="button" id="prepareBtn" hidden>
    <img src="/typing/art/noa-run.webp" alt="" width="76" height="78">
    <span class="lesson-summary"><strong id="chosenLesson"></strong><span id="startSub"></span></span>
    <span class="lesson-action">スタート <span aria-hidden="true">▶</span></span>
  </button>
${extraPanel}
  <section class="panel lesson-preview">
    <header class="preview-head"><img src="/typing/art/book.webp" width="46" height="36" alt=""><h2 id="previewName">${LIST_WORD[nav]}の一覧</h2><span id="previewCount"></span></header>
    <div class="preview-tip"><img src="/typing/art/noa-point.webp" alt="" width="76" height="96"><span>出てくる${LIST_WORD[nav]}をここで学習しよう！</span></div>
    <div class="list-tools">${nav === 'chizu' ? '' : '<button id="toggleAnswers" type="button" class="btn" aria-pressed="false" aria-controls="termList">答えをかくす</button><span class="mask-hint">' + (nav === 'kokki' ? '国旗を押すと国名が出ます' : '問題を押すと答えが出ます') + '</span>'}${listNote ? `<span>${esc(listNote)}</span>` : ''}</div>
    <div id="termList">${listHtml}</div>
  </section>
${about}${faq.length ? `\n  <section class="panel faq"><h2>よくある質問</h2>\n${faq.map(([q, ans]) => `    <details><summary>${esc(q)}</summary><p>${ans}</p></details>`).join('\n')}\n  </section>` : ''}
  <div class="foot">© タイプでスタディ<br>学習の進み具合はこの端末に保存します。<a href="/typing/privacy.html">プライバシーポリシー</a>${nav === 'kokki' ? '<br>国旗の画像: Wikipedia（パブリックドメイン）・<a href="/typing/flags/LICENSE.txt">くわしく</a>' : ''}${['chizu','pref-shape'].includes(nav) ? '<br>地図: Natural Earth（パブリックドメイン）・<a href="/typing/maps/LICENSE.txt">くわしく</a>' : ''}</div>
</section>

<section id="play" hidden>
  <div class="topbar"><button type="button" class="btn" id="quitBtn">← やめる</button><span class="nm" id="plSet"></span><button type="button" class="btn" id="restartBtn" aria-keyshortcuts="Escape">やり直す（Esc）</button></div>
  <div class="playbar"><span class="phase" id="plPhase"></span><span class="pos mono" id="plPos"></span></div>
  <div class="timewrap"${data.recallOnly ? ' hidden' : ''}><div id="timebar"></div></div>
  <div class="stage">
    <div class="countdown" id="countdown" hidden><span id="countNum"></span></div>
${['kokki', 'shuto'].includes(nav) ? '    <img class="ask-flag" id="askFlag" alt="" width="240" height="180" hidden>\n' : ''}${nav === 'chizu' ? '    <div class="ask-map" id="askMap" aria-hidden="true"></div>\n' : ''}    <div class="ask" id="ask" aria-live="polite"></div>
    <div class="term" id="term"></div>
    <div class="answerbox" id="answerBox"><div class="kana-line" id="kanaLine"></div><div class="roman-line" id="romanLine"></div></div>
    <div class="study-actions"><button type="button" class="btn" id="revealBtn">${speak ? '答えを見る（Enter）' : 'わからない（スペース）'}</button></div>
    <p class="help-line">${data.sentences ? '入力設定はスタート画面で変更できます。' : data.mode === 'number' ? '小数点の後の数字だけを半角で打とう。' : data.mode === 'code' ? '半角英数字で打とう。大文字でも小文字でもOK。' : data.mode === 'symbol' ? '元素記号を半角英字で打とう。Na は na でもOK。' : speak ? '英語のつづりを打とう。入力設定はスタート画面で変更できます。' : 'ローマ字で打とう。shi でも si でもOK。日本語入力はオンでもオフでも遊べます。'} Esc でスタート画面に戻れます。</p>
  </div>
</section>

<section id="result" hidden>
  <button type="button" id="backToSettings" aria-label="問題数・モードの選択に戻る">← 戻る</button>
  <div class="panel result-main">
    <div id="resLabel">見ずに打てた</div>
    <div class="big mono" id="resMain"></div>
    <div class="msg" id="resMsg"></div>
    <div id="resScore"></div>
    <div class="stats" id="resStats"></div>
    <div class="result-btns">
      <button type="button" class="btn primary" id="tryHidden" hidden>同じ問題をかくして打つ</button>
      ${speak ? '<button type="button" class="btn primary" id="nextLesson"></button>' : ''}
      <button type="button" class="btn primary" id="retryAllBtn" hidden></button>
      <button type="button" class="btn${speak ? '' : ' primary'}" id="againBtn">もう一回</button>
      <button type="button" class="btn" id="retryMissBtn">まちがえた問題だけ</button>
      <button type="button" class="btn" id="homeBtn">${speak ? "単元をえらぶ" : "範囲をえらぶ"}</button>
    </div>
  </div>
  <section class="panel drill-ranking" id="drillRanking" hidden>
    <h2 id="rankingTitle"></h2>
    <form id="rankForm">
      <input id="rankName" maxlength="12" required placeholder="ニックネーム" aria-label="ニックネーム" autocomplete="off">
      <button class="btn" id="registerRank" type="submit">ランキングに登録</button>
    </form>
    <p id="rankNotice" role="status"></p>
    <ol id="rankEntries"></ol>
  </section>
  <div class="panel review" id="reviewBox"><h2>おぼえなおす</h2><ul id="reviewList"></ul></div>
</section>
</div>
<script type="application/json" id="drillData">${json(data)}</script>
<script src="/typing/ranking-config.js"></script>
<link rel="stylesheet" href="/typing/mix.css"><script defer src="/typing/mix.js?v=3"></script><script src="/typing/item-stats.js"></script><script src="/typing/ranking.js?v=15"></script>
<script src="/typing/device.js"></script>
<script src="/typing/romaji.js"></script>
<script src="/typing/review-timing.js?v=1"></script>
<script src="/typing/drill.js?v=62"></script>
<script defer src="/typing/recommend.js?v=4"></script>
</body>
</html>
`;
}

function table(caption, head, rows) {
  return `<table class="terms"><caption>${esc(caption)}</caption><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>
${rows.map((r) => `<tr><td>${r[0]}</td><td class="a">${r[1]}</td></tr>`).join('\n')}
</tbody></table>`;
}
const tilesPanel = `  <section class="panel map-panel"><div class="head-row"><h2>地方を制覇しよう</h2><span id="tileCount"></span></div>
    <p style="margin:0 0 6px; font-size:13px; color:var(--sub);">答えを見ずに打てるたび、地図の色が濃くなります。地方の全県に色がついたら制覇！</p>
    <div class="map-key"><span>未達成</span><span>1回</span><span>2回</span><span>3回</span><span>5回以上</span></div>
    <div id="tiles"></div><div id="regionScores"></div></section>`;

const FAQ_COMMON = [
  ['無料で遊べますか？', 'はい。会員登録なしで、すべての問題を練習できます。学習の進み具合はこの端末に保存します。'],
  ['スマホでも練習できますか？', 'スマホでは範囲を選び、一覧で「答えをかくす」を押すと、答えを思い出す練習ができます。'],
  ['答えがわからないときは？', '答えを表示するボタンを押すと確認できます。1問ごとの時間（答えの長さに合わせて8秒から）がなくなったときや、3回続けてまちがえたときも、自動で答えが表示されます。のこり時間はバーでわかります。答えを見た問題は、結果画面の「おぼえなおす」に出ます。'],
];
const OTHER = (except) => [['/typing/top/', 'タイピングゲーム一覧'], ['/typing/', '歴史タイピング（中学歴史の用語1,158問）'], ['/typing/rika/', '理科タイピング'], ['/typing/genso/', '元素記号タイピング'], ['/typing/tenno/', BRAND.tenno], ['/typing/souri/', BRAND.souri], ['/typing/graph/', '地理グラフタイピング'], ['/typing/kenchou/', '県庁所在地タイピング'], ['/typing/eitango/', '中学英単語タイピング'], ['/typing/grammar/', BRAND.grammar], ['/typing/kokki/', '国旗タイピング'], ['/typing/shuto/', '世界の首都タイピング'], ['/typing/chizu/nihon/', '日本地図タイピング'], ['/typing/chizu/sekai/', '世界地図タイピング']]
  .filter(([h]) => h !== except).map(([h, t]) => `<a href="${h}">${t}</a>`).join('');
const aboutPanel = (heading, body, except) => `  <section class="panel about"><h2>${esc(heading)}</h2>\n${body}\n    <h3>ほかのタイピング</h3><div class="links">${OTHER(except)}</div>\n  </section>`;

const written = [];
function write(path, html, local = false) {
  const dir = resolve(local ? resolve(REPO, 'local-typing') : TYPING, ...path.replace(/^\/typing\//, '').split('/').filter(Boolean));
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, 'index.html'), html.replace(/[ \t]+$/gm, ''));
  if (!local) written.push(SITE + path);
}

let scienceCount;
// 中学理科。元教材への依存なしで再生成できるよう、設問とよみを一緒に管理する。
// 参考: ai-tutor2/data/{science-upper-workbooks,flash-review-science,science-data}.js
// insta-short1/datas/science/grade{1,2,3}/**/4choice/*FourChoiceData.tsx
{
  const details = JSON.parse(readFileSync(resolve(REPO, 'scripts/lib/typing-science-lessons.json'), 'utf8'));
  const path = '/typing/rika/';
  const items = [], sets = [];
  for (const grade of [1,2,3]) {
    const gradeItems = [];
    for (const unit of details.filter(u => u.grade === grade)) {
      const indices = [];
      for (const [ask, term, ans] of unit.questions) {
        if (!ask || !term || !/^[ぁ-んー]+$/.test(ans)) throw Error('理科の読みを確認: ' + ask);
        const it = { id: unit.id + '-' + term, ask, term, ans };
        indices.push(items.length);
        items.push(it);
      }
      gradeItems.push(...indices);
      sets.push({ id: unit.id, name: '中' + grade + '・' + unit.title, field: unit.field, grade, items: indices });
    }
    sets.push({ id: grade + '-mix', name: '中' + grade + '・全分野', field: 'まとめ', review: true, grade, items: gradeItems });
  }
  sets.push({ id:'all', name:'全学年ミックス', field:'総復習', review:true, items:items.map((_,i)=>i) });
  if (new Set(items.map(it=>it.id)).size !== items.length) throw Error('理科の問題IDが重複しています');
  const rows = items.map(it => {
    return `<tr data-id="${esc(it.id)}"><td>${esc(it.ask)}</td><td class="a">${esc(it.term)}<small>${esc(it.ans)}</small></td></tr>`;
  });
  if (new Set(items.map(it=>it.ask)).size !== items.length) throw Error('理科の設問が重複しています');
  for (const set of sets) {
    if (set.items.length < 8) throw Error('理科の問題数が8問未満です: ' + set.name);
  }
  scienceCount = items.length;
  write(path, page({
    path, nav:'rika', title:'理科タイピング｜中1・中2・中3の重要語句を一問一答で練習',
    description:`中学理科の生物・化学・物理・地学を全${items.length}問で復習。問題文を読み、答えをローマ字で入力する無料ゲームです。`,
    h1:'理科タイピング', catch:`中1〜中3の重要語句を一問一答で練習 ・ 全${items.length.toLocaleString('ja-JP')}問`,
    switcher:`<div class="science-filter">
      <div id="scienceGrades" role="group" aria-label="学年">${[1,2,3].map(g=>`<button type="button" data-year="${g}">中${g}</button>`).join('')}</div>
      <div id="scienceFields" role="group" aria-label="分野">${['生物','化学','物理','地学','環境','総復習'].map(f=>`<button type="button" data-field="${f}">${f}</button>`).join('')}</div>
    </div>`,
    crumbs:[['理科タイピング', SITE + path]],
    data:{subject:'rika', mode:'kana', title:'理科', listSuffix:'の重要語句', items, sets},
    listHtml:`<table class="terms"><thead><tr><th>問題</th><th>答え・よみ</th></tr></thead><tbody>${rows.join('\n')}</tbody></table>`,
    about:aboutPanel('理科の用語を覚えるコツ', '<p>問題文を読んで、答えを声に出してみよう。名前が似ている「道管」と「師管」は、何が通るかを比べると覚えやすいよ。</p>', path),
    faq:FAQ_COMMON,
  }));
}

// 元素記号
{
  // 原子番号順。復習でも同じ問題キーを使う。
  const elements = `
  水素:H ヘリウム:He
  リチウム:Li ベリリウム:Be ホウ素:B 炭素:C 窒素:N 酸素:O フッ素:F ネオン:Ne
  ナトリウム:Na マグネシウム:Mg アルミニウム:Al ケイ素:Si リン:P 硫黄:S 塩素:Cl アルゴン:Ar
  カリウム:K カルシウム:Ca スカンジウム:Sc チタン:Ti バナジウム:V クロム:Cr マンガン:Mn 鉄:Fe コバルト:Co ニッケル:Ni 銅:Cu 亜鉛:Zn ガリウム:Ga ゲルマニウム:Ge ヒ素:As セレン:Se 臭素:Br クリプトン:Kr
  ルビジウム:Rb ストロンチウム:Sr イットリウム:Y ジルコニウム:Zr ニオブ:Nb モリブデン:Mo テクネチウム:Tc ルテニウム:Ru ロジウム:Rh パラジウム:Pd 銀:Ag カドミウム:Cd インジウム:In スズ:Sn アンチモン:Sb テルル:Te ヨウ素:I キセノン:Xe
  セシウム:Cs バリウム:Ba ランタン:La セリウム:Ce プラセオジム:Pr ネオジム:Nd プロメチウム:Pm サマリウム:Sm ユウロピウム:Eu ガドリニウム:Gd テルビウム:Tb ジスプロシウム:Dy ホルミウム:Ho エルビウム:Er ツリウム:Tm イッテルビウム:Yb ルテチウム:Lu
  ハフニウム:Hf タンタル:Ta タングステン:W レニウム:Re オスミウム:Os イリジウム:Ir 白金:Pt 金:Au 水銀:Hg タリウム:Tl 鉛:Pb ビスマス:Bi ポロニウム:Po アスタチン:At ラドン:Rn
  フランシウム:Fr ラジウム:Ra アクチニウム:Ac トリウム:Th プロトアクチニウム:Pa ウラン:U ネプツニウム:Np プルトニウム:Pu アメリシウム:Am キュリウム:Cm バークリウム:Bk カリホルニウム:Cf アインスタイニウム:Es フェルミウム:Fm メンデレビウム:Md ノーベリウム:No ローレンシウム:Lr
  ラザホージウム:Rf ドブニウム:Db シーボーギウム:Sg ボーリウム:Bh ハッシウム:Hs マイトネリウム:Mt ダームスタチウム:Ds レントゲニウム:Rg コペルニシウム:Cn ニホニウム:Nh フレロビウム:Fl モスコビウム:Mc リバモリウム:Lv テネシン:Ts オガネソン:Og
  `.trim().split(/\s+/).map(pair=>pair.split(':'));
  const elementCourses = [
    ['basic','基本20元素', [1,2,6,7,8,11,12,13,14,15,16,17,19,20,26,29,30,47,79,80].map(n=>elements[n-1])],
    ['first','原子番号1〜20',elements.slice(0,20)],
    ['all','全118元素',elements]
  ];

  const items = elements.map(([ask, ans], i) => ({
    id: 'element-' + (i + 1), ask, ans, term: ans, note: '原子番号 ' + (i + 1),
  }));
  const sets = elementCourses.map(([id, name, rows]) => ({
    id, name, items: rows.map(row => elements.indexOf(row)),
  }));
  const path = '/typing/genso/';
  write(path, page({
    path, nav: 'genso', title: '元素記号タイピング｜中学理科の基本20元素から全118元素まで',
    description: '水素はH、鉄はFe。元素名を見て元素記号を入力する無料タイピングゲーム。基本20元素、原子番号1〜20、全118元素の3コースと暗記用の一覧つき。',
    h1: '元素記号タイピング', catch: '元素名を見て記号を打とう！　鉄 → Fe（fe でもOK）',
    crumbs: [['元素記号タイピング', SITE + path]],
    data: { subject: 'genso', title: '元素記号', mode: 'symbol', listSuffix: 'の元素記号一覧', sets, items },
    listHtml: table('原子番号順', ['元素名', '元素記号'], elements.map(([name,symbol]) => [name,symbol])),
    about: aboutPanel('元素記号の書き方', '<p>最初の文字は大文字、2文字目は小文字です。例えば、炭素は C、カルシウムは Ca、銅は Cu です。ゲームでは小文字でも打てます。ノートに書くときは大文字と小文字を区別しましょう。</p>', path),
    faq: FAQ_COMMON,
  }));
}

{
  const path = '/typing/graph/'
  const rows = graphItems.map(it => `<tr data-id="${it.id}"><td>${chart(it)}${esc(it.ask)}<small>${esc(it.note)}</small></td><td class="a">${esc(it.term)}<small>${esc(it.ans)}</small></td></tr>`)
  write(path,page({
    path,nav:'graph',title:'地理グラフタイピング｜農産物の県別ランキング・日本の輸出入',
    description:'都道府県の生産量ランキングや円グラフ・棒グラフを読み取り、農産物や貿易相手国、工業地域の名前をローマ字で答えよう。',
    h1:'地理グラフタイピング',catch:'割合から品目や地域を当てよう！　全'+graphItems.length+'問',
    crumbs:[['地理グラフタイピング',SITE+path]],
    data:{subject:'graph',mode:'kana',title:'地理グラフ',listSuffix:'の資料一覧',sets:graphSets,items:graphItems.map(({id,ask,term,ans,note})=>({id,ask,term,ans,note}))},
    listHtml:`<table class="terms"><thead><tr><th>資料と問題</th><th>答え</th></tr></thead><tbody>${rows.join('')}</tbody></table>`,
    about:aboutPanel('グラフの読み方',`<p>最初に年と単位を確認しよう。県別ランキングは生産量の上位と全国に占める割合を示しています。工業の種類当てでは「機械」「化学」「金属」「食料品」「繊維」から選び、「工業」をつけずに打ちます。地域を比べる棒グラフでは、各地域の工業出荷額がそれぞれ100％です。グラフの「その他」は表示した項目以外の合計です。</p><p>日本の貿易は<a href="${source}">財務省の2024年貿易統計資料</a>、2025年の果実は<a href="https://www.maff.go.jp/j/tokei/kouhyou/sakumotu/sakkyou_kazyu/">農林水産省の果樹生産出荷統計</a>、その他の農水産物・工業は地理ワークと新ワーク掲載の2017〜2019年、2021年の統計をもとに作成。2025年の割合は整数に丸めた値で、同率は同じ順位です。品目名は一部短くしています。</p><p><a href="/practice/lab/climate/">雨温図の都市当てにも挑戦</a></p>`,path),faq:FAQ_COMMON,
  }))
}

// 歴代順の2コースは、同じ代の学習記録を共有する。
for (const [nav, names] of [['tenno', emperors], ['souri', premiers]]) {
  const imperial = nav === 'tenno';
  const path = '/typing/' + nav + '/';
  const title = LIST_WORD[nav];
  const items = names.map(([n, name, ans, year], index) => {
    if (n !== index+1 || !name || !/^[ぁ-んー]+$/.test(ans) || (!imperial && !year)) {
      throw Error(title+' 第'+(index+1)+'代のデータを確認してください');
    }
    const term = !imperial ? name : n === 125 ? '上皇陛下（明仁）' : n === 126 ? '今上天皇（徳仁）' : name+'天皇';
    const ask = '第'+n+'代'+(imperial ? ' 天皇' : ' 内閣総理大臣');
    return {id:nav+'-'+n, ask, term, ans, note:year ? year+'年就任' : ''};
  });
  const order = items.map((_,i)=>i);
  const sets = [
    {id:'forward',name:'昔から進む',items:order},
    {id:'reverse',name:'今からさかのぼる',items:order.slice().reverse()},
  ];
  const span = names[0][1]+(imperial?'天皇':'')+'から'+(imperial?'今上天皇':names.at(-1)[1])+'までの全'+items.length+'代';
  const guide = imperial
    ? '「神武天皇」は「じんむ」のように「天皇」を省いて打ちます。第125代は「あきひと」、第126代は「なるひと」と入力します。'
    : '姓と名の間にスペースを入れずに打ちます。同じ人が続けて就任した場合も、代ごとに入力します。';
  const reference = imperial
    ? '<a href="https://www.kunaicho.go.jp/learn/about/kosei/keizu.html">宮内庁の天皇系図</a>'
    : '<a href="https://www.kantei.go.jp/jp/rekidainaikaku/index.html">首相官邸の歴代内閣</a>';
  const rows = items.map(it=>`<tr data-id="${it.id}"><td>${it.ask}${it.note?'<small>　'+it.note+'</small>':''}</td><td class="a">${it.term}<small>${it.ans}</small></td></tr>`);
  write(path,page({
    path, nav, title: BRAND[nav]+'｜'+span,
    description:span+'をローマ字で順番に入力。初代から、または最新の代から逆順で練習できる無料ゲーム。読み方つきの一覧もあります。',
    h1:BRAND[nav],catch:span+(imperial?'。「天皇」を省いて入力。':'。姓名を続けて入力。'),
    crumbs:[[BRAND[nav],SITE+path]],
    data:{subject:nav,title,mode:'kana',ordered:true,listSuffix:'・代数順の一覧',sets,items},
    listHtml:'<table class="terms"><thead><tr><th>代数'+(imperial?'':'・就任年')+'</th><th>名前・入力するよみ</th></tr></thead><tbody>'+rows.join('')+'</tbody></table>',
    about:aboutPanel('入力のしかた', '<p>'+guide+'</p><p>代数は'+reference+'に合わせ、漢字は一部を新字体で表示しています。</p>',path),
    faq: FAQ_COMMON,
  }));
}

// 県庁所在地
{
  const sets = [
    { id: 'all', name: '全国47', items: kenItems.map((_, i) => i) },
    { id: 'diff', name: '県名とちがう' + PREFS.filter(differs).length, items: PREFS.map((p, i) => (differs(p) ? i : -1)).filter((i) => i >= 0) },
    ...regionSets(kenItems),
  ];
  const tables = REGIONS.map((r) => table(`${r}地方`, ['都道府県', '県庁所在地'],
    PREFS.filter((p) => p[4] === r).map((p) => [esc(p[0]), `${esc(p[2])}<small>${esc(p[3])}</small>`])));
  write('/typing/kenchou/', page({
    path: '/typing/kenchou/', nav: 'kenchou',
    title: '県庁所在地タイピング｜47都道府県の県庁所在地を打って覚える無料ゲーム',
    description: '47都道府県の県庁所在地を、ローマ字で打って覚える無料タイピングゲーム。地方ごとや「県名と名前がちがう18市」だけでも練習できます。一覧つきで、スマホでも答えをかくして確認できます。登録不要。',
    h1: '県庁所在地タイピング', catch: '47都道府県の県庁所在地を打って覚えよう',
    crumbs: [['県庁所在地タイピング', SITE + '/typing/kenchou/']],
    data: { subject: 'kenchou', mode: 'kana', sets, items: kenItems, tiles: regionSets(kenItems) },
    extraPanel: tilesPanel,
    about: aboutPanel('県庁所在地の覚え方', `    <p>県庁所在地は47ありますが、県名と同じ名前の市が29あるので、まず覚えたいのは<b>名前がちがう18市</b>です。地方ごとに分けると、ぐっと覚えやすくなります。</p>
    <ul>
      <li><b>北海道・東北</b>: 札幌（北海道）・盛岡（岩手県）・仙台（宮城県）</li>
      <li><b>関東</b>: 水戸（茨城県）・宇都宮（栃木県）・前橋（群馬県）・さいたま（埼玉県）・横浜（神奈川県）</li>
      <li><b>中部</b>: 金沢（石川県）・甲府（山梨県）・名古屋（愛知県）</li>
      <li><b>近畿</b>: 津（三重県）・大津（滋賀県）・神戸（兵庫県）</li>
      <li><b>中国・四国</b>: 松江（島根県）・高松（香川県）・松山（愛媛県）</li>
      <li><b>九州・沖縄</b>: 那覇（沖縄県）</li>
    </ul>
    <p>このページでは「県名とちがう18」のセットでこの18市だけを練習できます。答えを見ながら打ったあと、答えをかくして打ち、思い出せるかを確かめましょう。地理の定期テストや高校受験の前の確認にも使えます。</p>`, '/typing/kenchou/'),
    faq: [['県名と県庁所在地の名前がちがうのはいくつですか？', '18です（札幌・盛岡・仙台・水戸・宇都宮・前橋・さいたま・横浜・金沢・甲府・名古屋・津・大津・神戸・松江・高松・松山・那覇）。東京都の都庁所在地は「東京」として数えていません。'],
      ['「市」まで打つ必要はありますか？', 'いいえ。「金沢」なら kanazawa のように、市の名前だけを打ちます。'], ...FAQ_COMMON],
    listHtml: tables.join('\n'),
  }));
}

// 世界の首都
{
  const items = capitalItems(flagItems);
  const groups = FLAG_REGIONS.map(name => ({
    name, items: items.flatMap((it, i) => it.group === name ? [i] : []),
  }));
  const subset = (id, name, codes) => ({
    id, name, items: codes.split(' ').map(code => {
      const i = items.findIndex(it => it.code === code);
      if (i < 0) throw new Error('未登録の国コード: ' + code);
      return i;
    }),
  });
  const sets = [
    subset('first', 'はじめの10か国', 'jp cn kr gb fr de it us eg au'),
    commonSet(items),
    subset('tricky', 'まちがえやすい首都', 'ca au br tr us nz in ae za ch ma ng pk vn mm kz'),
    ...groups.map((group, i) => ({ ...group, id: AREAS[i][0] })),
    { id: 'all', name: `ぜんぶ（${items.length}か国）`, items: items.map((_, i) => i) },
  ];
  const tables = groups.map(g => `<table class="terms capitals"><caption>${esc(g.name)}</caption><thead><tr><th scope="col">国名</th><th scope="col">首都</th></tr></thead><tbody>
${g.items.map(i => {
    const it = items[i];
    const label = it.ask === it.country + 'の首都は？' ? it.country : it.ask;
    return `<tr data-id="${it.id}"><td><img class="flag" src="/typing/flags/${it.code}.svg" alt="" width="36" height="24" loading="lazy">${esc(label)}</td><td class="a">${esc(it.term)}<small>${esc(it.ans)}</small></td></tr>`;
  }).join('\n')}
</tbody></table>`);
  const path = '/typing/shuto/';
  write(path, page({
    path, nav: 'shuto',
    title: `世界の首都タイピング｜国名と国旗から首都を覚える無料ゲーム・${items.length}か国`,
    description: `国名と国旗を見て首都をローマ字で打つ無料タイピングゲーム。世界${items.length}か国の首都を地域別に練習できます。首都一覧はスマホでも答えをかくして復習できます。登録不要。`,
    h1: '世界の首都タイピング', catch: `国名と国旗を見て、首都を打とう（${items.length}か国）`,
    crumbs: [['世界の首都タイピング', SITE + path]],
    data: { subject: 'shuto', mode: 'kana', title: '世界の首都', listSuffix: 'の首都一覧', sets, items, groups },
    listHtml: tables.join('\n'),
    extraPanel: `  <section class="panel map-panel flag-panel"><div class="head-row"><h2>首都を覚えた国</h2><span id="tileCount"></span></div>
    <p>答えを見ずに打てると、その国の国旗に色がつきます。</p>
    <div id="flagBook"></div><div id="regionScores"></div></section>`,
    about: aboutPanel('まちがえやすい世界の首都', `    <p>オーストラリアの首都はキャンベラ、カナダはオタワ、ブラジルはブラジリアです。シドニーやトロント、リオデジャネイロと区別して覚えましょう。</p>
    <p>国の位置が気になったら、<a href="/typing/chizu/sekai/">世界地図タイピング</a>で場所も確認できます。</p>`, path),
    faq: [
      ['首都が複数ある国はどう答えますか？', '問題文をヒントにしてください。南アフリカは行政の中心のプレトリア、ボリビアは憲法上の首都スクレを出題します。'],
      ['長い首都名はどう打ちますか？', '中点「・」は打たず、長音「ー」はハイフンで打ちます。ワシントンD.C.は「わしんとん」までで正解です。'],
      ...FAQ_COMMON,
    ],
  }));
}

// 国旗
{
  const byCode = (code) => flagItems.findIndex((it) => it.flag === code);
  const maxCountries = 20;
  const common = commonSet(flagItems).items;
  const regions = FLAG_REGIONS.map((name, k) => ({
    id: 'r' + k, name,
    items: flagItems.flatMap((it, i) => it.group === name ? [i] : []),
  }));
  const parts = (id, name, items, size) => Array.from({ length: Math.ceil(items.length / size) }, (_, i) => ({
    id: id + '-' + (i + 1), name: name + ' ' + (i + 1),
    items: items.slice(i * size, (i + 1) * size),
  }));
  const regional = regions.flatMap(r => {
    if (r.items.length <= maxCountries) return [r];
    if (r.name === '北アメリカ・中米・カリブ海') {
      const caribbean = r.items.findIndex(i => flagItems[i].flag === 'cu');
      return [
        { id: r.id + '-1', name: '北アメリカ・中米', items: r.items.slice(0, caribbean) },
        { id: r.id + '-2', name: 'カリブ海', items: r.items.slice(caribbean) },
      ];
    }
    return parts(r.id, r.name, r.items, Math.ceil(r.items.length / 2));
  });
  const commonParts = parts('common', 'よく出る国', common, maxCountries);
  commonParts[0].heading = 'よく出る国';
  const sets = [
    ...regional,
    { id: 'similar', name: 'にている国旗', items: SIMILAR.flat().map(byCode) },
    { id: 'all', name: `世界ミックス（${flagItems.length}か国）`, items: flagItems.map((_, i) => i) },
    ...commonParts,
  ];
  if (sets.some(s => !s.items.length || (s.id !== 'all' && s.items.length > maxCountries) || s.items.some(i => !flagItems[i]))) {
    throw Error('国旗の単元は1〜20か国にしてください');
  }
  const flagImg = (it) => `<img class="flag" src="/typing/flags/${it.flag}.svg" alt="${esc(it.term)}の国旗" width="${Math.round(32 * it.ratio)}" height="32" loading="lazy">`;
  const tables = FLAG_REGIONS.map((r) => `<table class="terms flags"><caption>${esc(r)}</caption><thead><tr><th scope="col">国旗</th><th scope="col">国名</th></tr></thead><tbody>
${flagItems.filter((it) => it.group === r).map((it) => `<tr data-id="${it.id}"><td>${flagImg(it)}</td><td class="a">${esc(it.term)}</td></tr>`).join('\n')}
</tbody></table>`);
  const bookPanel = `  <section class="panel map-panel flag-panel"><div class="head-row"><h2>国旗ずかん</h2><span id="tileCount"></span></div>
    <p style="margin:0 0 6px; font-size:13px; color:var(--sub);">答えを見ずに国名を打てた国旗に色がつきます。何回も打つと、わくの色が濃くなります。</p>
    <div class="map-key"><span>未達成</span><span>1回</span><span>2回</span><span>3回</span><span>5回以上</span></div>
    <div id="flagBook"></div><div id="regionScores"></div></section>`;
  const similarText = SIMILAR.map((g) => g.map((c) => flagItems[byCode(c)].term).join('・')).join(' ／ ');
  write('/typing/kokki/', page({
    path: '/typing/kokki/', nav: 'kokki',
    title: `国旗タイピング｜世界の国旗${flagItems.length}か国を見て国名を打つ無料ゲーム`,
    description: `世界の国旗を見て、国名をローマ字で打つ無料タイピングゲーム。世界の${flagItems.length}か国ぜんぶの国旗を、東アジア・西ヨーロッパなど10の地域ごとに練習できます。地理でよく出る国や「にている国旗」のセット、打てた国旗が色づく国旗ずかんつき。登録不要。`,
    h1: '国旗タイピング', catch: `国旗を見て、国の名前を打とう（${flagItems.length}か国）`,
    crumbs: [['国旗タイピング', SITE + '/typing/kokki/']],
    data: { subject: 'kokki', mode: 'kana', title: '国旗', listSuffix: 'の国旗一覧', sets, items: flagItems, groups: regions },
    extraPanel: bookPanel,
    about: aboutPanel('国旗の覚え方', `    <p>国旗は、色の並びがにているものが多くあります。<b>にている国旗をならべて、ちがいを1つ見つける</b>と覚えやすくなります。</p>
    <ul>
      <li><b>インドネシア・モナコ・ポーランド</b>: どれも赤と白の2色。ポーランドだけ白が上です。</li>
      <li><b>ルーマニア・チャド</b>: 青・黄・赤のたて3色で、ほとんど同じです。</li>
      <li><b>オーストラリア・ニュージーランド</b>: どちらも左上にイギリスの国旗と南十字星。星の色と数がちがいます。</li>
      <li><b>北ヨーロッパの国旗</b>: ノルウェー・アイスランド・デンマーク・スウェーデン・フィンランドは、どれも十字が左寄りです（スカンディナビア十字）。</li>
    </ul>
    <p>「にている国旗」のセットでは、${esc(similarText)} をまとめて練習できます。まずは見て打ち、次は国名をかくして、国旗だけで思い出せるか試しましょう。地理の授業や定期テストで出てくる国から覚えるのがおすすめです。</p>`, '/typing/kokki/'),
    faq: [['何か国の国旗がありますか？', `世界の${flagItems.length}か国ぜんぶです。世界ミックスは全${flagItems.length}か国、ほかの単元は最大20か国です。はじめての人は「よく出る国 1」から始めましょう。地域別の全${regional.length}単元で世界中の国旗を練習できます。`], ['ぜんぶで何か国ですか？', '197か国です。日本が国として認めている195か国に、日本と北朝鮮を加えました。台湾やパレスチナは、日本が国として数えていないので入れていません。'],
      ['国名は正式な名前で打ちますか？', 'いいえ。「アメリカ」「イギリス」のように、ふだん使う名前で打ちます。'], ...FAQ_COMMON],
    listHtml: tables.join('\n'),
  }));
}

// 地図（日本地図＝都道府県 / 世界地図＝国）。地図は scripts/generate-typing-maps.mjs が作った public/typing/maps/
{
  const MAPS = JSON.parse(readFileSync(resolve(TYPING, 'maps', 'maps.json'), 'utf8'));
  // 地図を作り直したら URL も変わるよう、中身から短い印を作る（古い地図がブラウザに残らないように）
  const mapVersion = createHash('sha1').update(Object.keys(MAPS).map((v) => readFileSync(resolve(TYPING, 'maps', v + '.svg'))).join('')).digest('hex').slice(0, 8);
  const viewOf = (code) => WORLD.find((c) => c[0] === code)[3];   // 地図は練習セットごと（maps/east.svg など）
  // 地図ごとの大きさと、このページで出す場所の印だけをページに入れる
  const viewsFor = (items) => {
    const out = {};
    for (const it of items) {
      const m = MAPS[it.view];
      const mark = m.marks[it.map];
      if (!mark) throw new Error(`${it.view} の地図に ${it.map}（${it.term}）がありません`);
      (out[it.view] ||= { w: m.w, h: m.h, marks: {} }).marks[it.map] = mark;
    }
    return out;
  };
  const suffixYomi = { 県: 'けん', 府: 'ふ', 都: 'と' };
  const nihonItems = PREFS.map((p, i) => {
    const end = p[0].slice(-1);
    const ans = p[0] === '北海道' ? p[1] : p[1].slice(0, -suffixYomi[end].length);
    if (p[0] !== '北海道' && !p[1].endsWith(suffixYomi[end])) throw new Error('よみの終わりが合いません: ' + p[0]);
    return { id: 'mj-' + String(i + 1).padStart(2, '0'), ask: '色のついた都道府県は？', ans, term: p[0], map: 'jp-' + String(i + 1).padStart(2, '0'), view: 'nihon', note: p[4], group: p[4], short: shortName(p[0]) };
  });
  const sekaiItems = COUNTRIES.map(([name, yomi, code, region]) => ({
    id: 'mw-' + code, code, ask: '色のついた国は？', ans: yomi, term: name, map: code, view: viewOf(code), note: region, group: region, short: name,
  }));
  const groupSets = (items, groups) => groups.map((g, k) => ({ id: 'r' + k, name: g, items: items.map((it, i) => (it.group === g ? i : -1)).filter((i) => i >= 0) }));
  // 一覧は地図が主役: 練習する範囲の場所を地図にぬり、押すと名前が出る（drill.js renderMapPreview）。
  // 名前のボタンは地図の下に。押すと地図の場所が光る。地図は押すまで名前が出ないので「答えをかくす」は付けない
  const listOf = (items, groups) => `<div class="map-preview" id="mapPreview"></div>
<p class="map-caption" id="mapCaption" aria-live="polite">地図の色のついた場所を押すと、名前が出ます</p>
<div class="place-chips">${groups.map((g) => `<div class="chip-group"><h3>${esc(g)}</h3><ul>${items.filter((it) => it.group === g).map((it) => `<li data-id="${it.id}"><button type="button">${esc(it.term)}</button></li>`).join('')}</ul></div>`).join('\n')}</div>`;
  const switcher = (here) => `    <nav class="map-switch" aria-label="地図をえらぶ">${[['/typing/chizu/nihon/', '日本地図', '47都道府県'], ['/typing/chizu/sekai/', '世界地図', `${sekaiItems.length}か国`]]
    .map(([href, label, sub]) => `<a href="${href}"${href === here ? ' aria-current="page"' : ''}><strong>${label}</strong><small>${sub}</small></a>`).join('')}</nav>\n`;
  const bookPanel = (heading, note) => `  <section class="panel map-panel"><div class="head-row"><h2>${heading}</h2><span id="tileCount"></span></div>
    <p style="margin:0 0 6px; font-size:13px; color:var(--sub);">${note}</p>
    <div class="map-key"><span>未達成</span><span>1回</span><span>2回</span><span>3回</span><span>5回以上</span></div>
    <div id="mapBook"></div><div id="regionScores"></div></section>`;
  const common = { nav: 'chizu', listNote: '地図の色のついた場所を押すと、名前が出ます。名前を思い出してから押してみよう' };

  write('/typing/chizu/nihon/', page({
    path: '/typing/chizu/nihon/', ...common,
    title: '日本地図タイピング｜47都道府県の場所を地図で覚える無料ゲーム',
    description: '日本地図で色のついた都道府県の名前を、ローマ字で打って覚える無料タイピングゲーム。地方ごとに練習でき、答えを見ずに打てた都道府県から白地図に色がついていきます。登録不要。',
    h1: '日本地図タイピング', catch: '色のついた都道府県の名前を打とう（47都道府県）',
    crumbs: [['日本地図タイピング', SITE + '/typing/chizu/nihon/']],
    data: { subject: 'chizu-nihon', mode: 'kana', title: '日本地図', listSuffix: 'の都道府県', sets: [...groupSets(nihonItems, REGIONS), { id: 'all', name: '全国47', items: nihonItems.map((_, i) => i) }], items: nihonItems, groups: groupSets(nihonItems, REGIONS), views: { nihon: { ...viewsFor(nihonItems).nihon, zoom: [560, 470] } }, mapVersion },
    switcher: switcher('/typing/chizu/nihon/'),
    extraPanel: bookPanel('白地図をぬろう', '答えを見ずに打てた都道府県に色がつきます。何回も打つと色が濃くなります。地方の全部に色がついたら制覇！'),
    about: aboutPanel('都道府県の場所の覚え方', `    <p>都道府県は、名前だけでなく<b>地図のどこにあるか</b>まで覚えると、地理の問題で迷わなくなります。地図で色のついた場所を見て、名前を打ちましょう。</p>
    <ul>
      <li><b>まずは地方ごとに</b>: 北海道・東北、関東、中部、近畿、中国・四国、九州・沖縄の順に練習すると、となりどうしの県がつながって覚えられます。</li>
      <li><b>海に面していない県</b>: 栃木・群馬・埼玉・山梨・長野・岐阜・滋賀・奈良の8県は、地図で見ると内陸にあるのがよくわかります。</li>
      <li><b>見ずに打てたら白地図に色がつく</b>: 全国47を塗りつぶせるか挑戦してみましょう。</li>
    </ul>
    <p>県庁所在地もいっしょに覚えたいときは、<a href="/typing/kenchou/">県庁所在地タイピング</a>で練習できます。</p>`, '/typing/chizu/nihon/'),
    faq: [['「県」まで打つ必要はありますか？', 'いいえ。「長野県」なら nagano、「大阪府」なら oosaka のように、県・府・都をつけずに打ちます。北海道だけは hokkaidou と打ちます。'],
      ['北方領土は地図にのっていますか？', 'はい。日本の教科書と同じく、北方領土（択捉島・国後島・色丹島・歯舞群島）は北海道として色をつけています。'], ...FAQ_COMMON],
    listHtml: listOf(nihonItems, REGIONS),
  }));

  write('/typing/chizu/sekai/', page({
    path: '/typing/chizu/sekai/', ...common,
    title: `世界地図タイピング｜世界の国${sekaiItems.length}か国の場所を地図で覚える無料ゲーム`,
    description: `世界地図で色のついた国の名前を、ローマ字で打って覚える無料タイピングゲーム。世界の${sekaiItems.length}か国ぜんぶを、東アジア・西ヨーロッパなど10の地域ごとに練習できます。打てた国から白地図に色がつきます。登録不要。`,
    h1: '世界地図タイピング', catch: `色のついた国の名前を打とう（${sekaiItems.length}か国）`,
    crumbs: [['日本地図タイピング', SITE + '/typing/chizu/nihon/'], ['世界地図タイピング', SITE + '/typing/chizu/sekai/']],
    data: { subject: 'chizu-sekai', mode: 'kana', title: '世界地図', listSuffix: 'の国', sets: [commonSet(sekaiItems), ...groupSets(sekaiItems, FLAG_REGIONS), { id: 'all', name: `ぜんぶ（${sekaiItems.length}か国）`, items: sekaiItems.map((_, i) => i) }], items: sekaiItems, groups: groupSets(sekaiItems, FLAG_REGIONS), views: viewsFor(sekaiItems), mapVersion },
    switcher: switcher('/typing/chizu/sekai/'),
    extraPanel: bookPanel('白地図をぬろう', '答えを見ずに打てた国に色がつきます。何回も打つと色が濃くなります。'),
    about: aboutPanel('世界の国の場所の覚え方', `    <p>世界の国は、<b>地域ごとに、となりの国といっしょに</b>覚えるのがコツです。地図で色のついた国を見て、名前を打ちましょう。</p>
    <ul>
      <li><b>大きな国から</b>: ロシア・中国・アメリカ・ブラジル・オーストラリアなど、大きな国を先に覚えると、まわりの国の場所が決まります。</li>
      <li><b>小さな国は拡大図で</b>: シンガポール・モナコ・カリブ海や太平洋の島国などは、地図のすみに拡大図が出ます。地図の赤い四角が、拡大した場所です。</li>
      <li><b>国旗といっしょに</b>: <a href="/typing/kokki/">国旗タイピング</a>と同じ${sekaiItems.length}か国なので、国旗と場所をセットで覚えられます。</li>
    </ul>`, '/typing/chizu/sekai/'),
    faq: [['どの国が出ますか？', `世界の${sekaiItems.length}か国ぜんぶです。国旗タイピングと同じ国です。はじめての人は、中学の地理でよく出る${COMMON.size}か国のセットから始めましょう。`], ['ぜんぶで何か国ですか？', '197か国です。日本が国として認めている195か国に、日本と北朝鮮を加えました。台湾やパレスチナは、日本が国として数えていないので入れていません。'],
      ['地図はどの資料をもとにしていますか？', 'Natural Earth という地図データ（パブリックドメイン）から作りました。北方領土は日本、クリミア半島はウクライナとして描いています。'], ...FAQ_COMMON],
    listHtml: listOf(sekaiItems, FLAG_REGIONS),
  }));
}

// 文法別の英文。例文は data/content/english/grade1〜3 の教材から選び、補足したもの。
const grammar = JSON.parse(readFileSync(resolve(REPO, 'scripts/lib/typing-grammar.json'), 'utf8'));
const grammarCourses = GRADES.map((g, index) => {
  const items = [];
  const sets = grammar.filter(unit => unit.grade === index + 1).map(unit => {
    for (const level of [1, 2, 3]) {
      const count = unit.items.filter(item => item[2] === level).length;
      if (count < 6 || count > 8) throw Error(unit.name + ' は難易度ごとに6〜8文にしてください');
    }
    if (new Set(unit.items.map(item => item[0])).size !== unit.items.length) throw Error(unit.name + ' に重複した例文があります');
    // [英文, 日本語訳, 単元内の難易度（1〜3）]
    const indices = unit.items.map(([ans, ask, level], i) => {
      if (![1,2,3].includes(level)) throw Error(unit.name + 'の難易度を確認してください');
      if (!ask || !/^[A-Z][a-zA-Z ,]+[.?!]$/.test(ans) || /  /.test(ans)) throw Error('英文を確認してください ' + ans);
      return items.push({ id: 'sentence-' + unit.id + '-' + i, ask, term: ans, ans, level }) - 1;
    });
    return { id: unit.id, name: unit.name, items: indices };
  });
  if (new Set(sets.map(s => s.id)).size !== sets.length) throw Error('英文の単元IDが重複しています');
  sets.push({id:'all', name:g.name+'ぜんぶ', items:items.map((_,i)=>i)});
  return {grade:g.slug, label:g.name, subject:'grammar-'+g.slug, mode:'en', title:'英文法', sets, items};
});
// 各学年の一覧と個別ページで同じ単元ID・記録を使用する。
function attachLessonPaths(list, nav) {
  for (const c of list) {
    for (const s of c.sets) {
      if (s.id !== 'all') s.path = '/typing/' + nav + '/' + c.grade + '/' + s.id + '/';
    }
  }
}
const grammarTips = {
  'be-verbs': '主語が I なら am、you なら are、he や she なら is を使います。',
  'general-verbs': '「だれが・何をする・何を」の順に、主語と動詞を見つけてみましょう。',
  can: 'can の後ろは動詞の原形です。疑問文では Can を主語の前に置きます。',
  nouns: '数えられる名詞は、1つなら a や an、複数なら語尾の s などに注目しましょう。',
  'question-words': '人は who、場所は where、時は when。何をたずねるかで最初の語が決まります。',
  'nouns-advanced': '数えられるものは how many、量をたずねるときは how much を使います。',
  'question-patterns': 'what time や how old をひとまとまりで覚え、後ろの疑問文の語順を確認しましょう。',
  imperatives: '命令文は動詞の原形で始めます。丁寧に頼むときは please を添えます。',
  'third-person-singular': '主語が he や she の現在形では、一般動詞の語尾に s や es を付けます。',
  pronouns: '「彼女は」は she、「彼女を」は her、「彼女のもの」は hers。文の中の役割で使い分けます。',
  'present-progressive': '今している動作は「be動詞＋動詞のing形」で表します。',
  exclamatives: 'How の直後には形容詞や副詞を置き、What では名詞を含むまとまりを続けます。',
  'past-tense': '「〜していた」は was や were に動詞のing形を続けます。過去形との違いに注目しましょう。',
  future: 'will と be going to の後ろはどちらも動詞の原形です。',
  'sentence-structures': '動詞の後ろに「何を」が続くか、主語の状態を説明する語が続くかを確認しましょう。',
  conjunctions: 'when は時、if は条件、because は理由を表します。接続詞の後ろの主語と動詞を探しましょう。',
  infinitives: 'to に動詞の原形を続けます。「〜すること」「〜するために」など、文に合う訳を考えましょう。',
  gerund: '「〜すること」を表す動詞のing形が、主語になる文と動詞の後ろに来る文を比べましょう。',
  there: 'There の後ろの be動詞は、続く名詞が単数なら is、複数なら are が基本です。',
  'modal-verbs': 'must は義務、should は助言、may は可能性などを表します。直後の動詞は原形です。',
  comparison: '比較級の than は「〜より」、最上級の the は「最も〜」の目印です。as … as は「同じくらい」を表します。',
  'passive-voice': '「〜される」は「be動詞＋過去分詞」で表し、誰による動作かを示すときは by を使います。',
  'present-perfect': 'have または has に過去分詞を続けます。since は始まった時点、for は期間を示します。',
  'make-show': 'make の後ろに人と形容詞を置くと「人を〜な状態にする」という意味になります。',
  'present-perfect-progressive': '過去から今まで続く動作は「have または has＋been＋動詞のing形」で表せます。',
  'infinitives-advanced': 'want 人 to … と let 人 … を比べて、動詞の前に to が入るか確認しましょう。',
  'indirect-questions': '文の中に入る疑問文では、where she lives のように疑問詞の後ろが「主語＋動詞」の順になります。',
  'past-participle-modifier': 'a book written in English のように、何かを「される」側の名詞を過去分詞から始まる語句で説明します。',
  'present-participle-modifier': 'the girl playing the piano では、playing 以下が直前の女の子の動作を説明します。',
  'contact-clause': 'the book I bought では I bought が直前の book を説明します。文全体の動詞と区別しましょう。',
  'relative-pronouns': '人を説明する who、ものを説明する which、どちらにも使える that に注目しましょう。',
  subjunctive: '今の事実と違う願いは I wish の後ろに過去形を置いて表せます。',
};
function writeEnglishLessons(list, nav) {
  const sentences = nav === 'grammar';
  const root = '/typing/' + nav + '/';
  for (const course of list) {
    const back = root + (sentences ? '#' + course.grade : course.grade + '/');
    const lessons = course.sets.filter(s => s.path);
    lessons.forEach((unit, index) => {
      const name = course.label + ' ' + unit.name;
      const rows = unit.items.map(i => course.items[i]);
      const count = rows.length + (sentences ? '文' : '語');
      const heading = name + '｜' + BRAND[nav];
      const link = (s, text) => s ? '<a href="' + s.path + '">' + text + ' ' + esc(s.name) + '</a>' : '';
      const neighbors = '<nav class="lesson-links" aria-label="単元の移動">' +
        link(lessons[index-1], '←') + '<a href="' + back + '">単元一覧</a>' + link(lessons[index+1], '次へ →') + '</nav>';
      write(unit.path, page({
        path:unit.path, nav, title:heading + '｜日本語訳付き' + (sentences ? '例文' : '') + count,
        description:name + 'の' + (sentences ? '例文' : '英単語・熟語') + count + 'を日本語訳から練習。「' + rows[0].ans + '」などを見て打つ・かくして打つの2通りで復習できます。',
        h1:heading, catch:count+'のタイピング練習', crumbs:[[BRAND[nav],SITE+root],[name,SITE+unit.path]],
        data:{...course, sentences, lessonId:unit.id, back}, speak:true,
        listHtml:(sentences ? '<p class="grammar-tip">' + esc(grammarTips[unit.id]) + '</p>' : '') + table(unit.name,['意味',sentences?'例文':'英語'],rows.map(it=>[esc(it.ask)+(it.note?'（'+esc(it.note)+'）':''),esc(it.ans)]))+neighbors,
      }));
    });
  }
}
attachLessonPaths(grammarCourses, 'grammar');
writeEnglishLessons(grammarCourses, 'grammar');
const sentenceCount = grammarCourses.reduce((n,c)=>n+c.items.length,0);
{
  const path = '/typing/grammar/';
  write(path, page({
    path, nav:'grammar', title:'英文法タイピング｜中学英語の例文'+sentenceCount+'文を学年別に練習',
    description:'中1のbe動詞から中3の仮定法まで、文法別に日本語を見て英語の例文を打つ無料ゲーム。1単元18文で、例文一覧と復習機能つき。',
    h1:BRAND.grammar, catch:'日本語を見て英文を打とう（中1〜中3・'+grammar.length+'単元・'+sentenceCount+'文）',
    crumbs:[[BRAND.grammar,SITE+path]],
    data:{courses:grammarCourses, sentences:true}, speak:true, listHtml:'',
    about:aboutPanel('英文の打ち方','<p>各単元は18文です。まず「見て打つ」で語順を確認し、次は「かくして打つ」で例文を思い出しましょう。日本語訳に合う別の表現もありますが、ここでは一覧の英文を練習します。</p><p>初期設定では単語の間にスペースを1回入れます。スペース、大文字・小文字、カンマ、ピリオドの判定は「入力設定」で変更できます。疑問符と感嘆符は自動で入ります。答えを見るときはEnterを押してください。</p>',path),
  }));
}

// 英単語（学年別）
const totalWords = GRADES.reduce((n, g) => n + g.items.length, 0);
const courses = GRADES.map(g => ({
  grade: g.slug, label: g.name, subject: 'eitango-' + g.slug, mode: 'en', items: g.items,
  sets: [...g.lessons, { id: 'all', name: `${g.name}ぜんぶ`, items: g.items.map((_, i) => i) }],
}));
attachLessonPaths(courses, 'eitango');
writeEnglishLessons(courses, 'eitango');
for (const g of GRADES) {
  const tables = g.lessons.map((l) => table(l.name, ['意味', '英語'],
    l.items.map((i) => [esc(g.items[i].ask) + (g.items[i].note ? `<small style="color:var(--sub)">（${esc(g.items[i].note)}）</small>` : ''), esc(g.items[i].ans)])));
  const path = `/typing/eitango/${g.slug}/`;
  write(path, page({
    path, nav: 'eitango',
    title: `${g.name}英単語タイピング｜${g.name}で習う英単語${g.items.length}語をスペルで覚える`,
    description: `${g.name}の英単語${g.items.length}語を、日本語の意味を見てスペルで打つ無料タイピングゲーム。答えをかくすと文字数だけが見えるので、つづりを思い出す練習になります。一覧つき・登録不要。`,
    h1: `${g.name}英単語タイピング`, catch: `意味を見て、英語のつづりを打とう（${g.items.length}語）`,
    crumbs: [['中学英単語タイピング', SITE + '/typing/eitango/'], [`${g.name}英単語タイピング`, SITE + path]],
    data: courses.find(c => c.grade === g.slug),
    speak: true,
    listHtml: tables.join('\n'),
    about: aboutPanel(`${g.name}英単語タイピングについて`, `    <p>${g.name}の英語で習う単語・熟語${g.items.length}語を、${g.lessons.length}の単元に分けてあります。単元は「${g.lessons.slice(0, 3).map((l) => esc(l.name)).join('」「')}」など。授業で習ったところを選んで練習しましょう。</p>
    <p>日本語の意味を見て、英語のつづりを打ちます。「見て打つ」のあと、同じ問題で「かくして打つ」に挑戦できるので、<b>読めるだけでなく書ける</b>ようになります。</p>`, '/typing/eitango/'),
    faq: [['大文字と小文字は区別しますか？', '初期設定では区別しません。「入力設定」で変更できます。'], ...FAQ_COMMON],
  }));
}

// 英単語（入口）
{
  write('/typing/eitango/', page({
    path: '/typing/eitango/', nav: 'eitango',
    title: `中学英単語タイピング｜中1〜中3の英単語${totalWords.toLocaleString()}語をスペルで覚える無料ゲーム`,
    description: `中学で習う英単語${totalWords.toLocaleString()}語を、日本語の意味を見てスペルで打つ無料タイピングゲーム。学年別・単元別に練習でき、答えをかくすと文字数だけが見えます。登録不要。`,
    h1: '中学英単語タイピング', catch: `意味を見て、英語のつづりを打とう（中1〜中3・${totalWords.toLocaleString()}語）`,
    crumbs: [['中学英単語タイピング', SITE + '/typing/eitango/']],
    data: { courses },
    speak: true,
    about: aboutPanel('英単語をタイピングで覚えるコツ', `    <p>英単語は、見て意味がわかるだけでは定期テストの「書く問題」で点が取れません。このゲームでは<b>日本語の意味から英語のつづりを打つ</b>ので、書く練習をそのままタイピングでできます。</p>
    <ul>
      <li><b>まずは見ながら打つ</b>: つづりを指で覚えます。</li>
      <li><b>つぎに答えをかくして打つ</b>: 文字数ぶんの下線だけが見えます。思い出せなかった単語は、結果画面の「おぼえなおす」で確認しましょう。</li>
      <li><b>まちがえた単語だけもう一回</b>: 結果画面のボタンで、まちがえた単語だけをすぐに練習できます。</li>
    </ul>
    <p>中1・中2・中3の${totalWords.toLocaleString()}語を収録しています。各学年の75％の単語を見ずに打てると、その学年の「ぜんぶ」で復習できます。</p>`, '/typing/eitango/'),
    faq: [['何年生向けですか？', `中学1年生から3年生までです。中1は${GRADES[0].items.length}語、中2は${GRADES[1].items.length}語、中3は${GRADES[2].items.length}語あります。`], ['大文字と小文字は区別しますか？', '初期設定では区別しません。「入力設定」で変更できます。'], ...FAQ_COMMON],
    listHtml: '',
  }));
}

import { atlasGames } from './lib/typing-atlas.mjs';
const atlasCards=[];
for(const [slug,game] of Object.entries(atlasGames)){
  const path='/typing/'+slug+'/';
  const {title,items:sourceItems}=game;
  const maps=!!sourceItems[0].mapFile,art=!!sourceItems[0].art;
  const h1=title+'タイピング';
  BRAND[slug]=h1;
  LIST_WORD[slug]=title;
  const lead=game.levels?'入門から超マニアまで5段階。イラストを見て名前を打とう。':slug==='okazaki'?'赤い点の町名を打とう。右の点線は周辺の町の境界だよ。':slug==='japan-city'?'赤い点の市を打とう。右の地図は市町村の境界を点線で表示しているよ。':maps?(art?'地図とイラストから、名所の名前を打とう。':'赤い点の都市名を打とう。青い点は周りの都市だよ。'):'イラストを見て名前を打とう。';
  const items=sourceItems.map(({term,ans,ask,note,mapFile,art})=>({id:slug+'-'+term,ask,term,ans,note,mapFile,art}));
  const sets=[];
  for(const group of new Set(sourceItems.map(x=>x.group))){
    const ids=sourceItems.flatMap((x,i)=>x.group===group?[i]:[]);
    const parts=ids.length<=20 ? 1 : Math.ceil(ids.length/16);
    for(let j=0;j<parts;j++){
      const indices=ids.slice(Math.floor(ids.length*j/parts),Math.floor(ids.length*(j+1)/parts));
      const name=slug==='okazaki'?items[indices[0]].term+'〜'+items[indices.at(-1)].term:group+(parts>1?' '+(j+1):'');
      sets.push({id:(game.levels?'level-':'unit-')+(sets.length+1),name,items:indices})
    }
  }
  if(sets.length>1) sets.push({id:'all',name:title+'ミックス',items:items.map((_,i)=>i)});
  const data={subject:slug,title,mode:'ja',atlas:true,listSuffix:'の一覧',items,sets};
  const img=(id,alt)=>'<img loading="lazy" class="atlas-'+(alt==='地図'?'map':'art')+'" src="/typing/atlas/'+id+'.webp" alt="'+alt+'">';
  const listHtml='<table class="terms"><colgroup><col style="width:56%"><col><col style="width:38px"></colgroup><thead><tr><th>問題</th><th>答え・よみ</th><th></th></tr></thead><tbody>'+items.map(x=>'<tr data-id="'+esc(x.id)+'"><td><div class="atlas-assets">'+(maps?img(x.mapFile,'地図'):'')+(art?img(x.art,'イラスト'):'')+'</div>'+esc(maps?x.ask:x.note)+'</td><td class="a">'+esc(x.term)+'<small>'+esc(x.ans)+'</small></td></tr>').join('')+'</tbody></table>';
  const attribution=slug==='okazaki'?'町名は<a href="https://github.com/geolonia/japanese-addresses">Geolonia 住所データ</a>（<a href="https://creativecommons.org/licenses/by/4.0/deed.ja">CC BY 4.0</a>）の代表点を加工。読みは日本郵便、町の境界は<a href="https://www.e-stat.go.jp/gis">令和2年国勢調査の小地域境界</a>を町ごとに統合・簡略化しています。現在の町界と異なる場合があり、康生通南と真伝吉祥は着色していません。市境は国土数値情報（行政区域データ、2024年）を加工。':'地図は<a href="https://www.naturalearthdata.com/">Natural Earth</a>を加工。'+(slug==='japan-city'?'市役所の位置は<a href="https://github.com/code4fukui/localgovjp">localgovjp</a>を使用。点線は<a href="https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-v3_1.html">国土数値情報（行政区域データ、2024年）</a>を市町村ごとに統合・簡略化しています。':'');
  const about='<section class="panel about"><h2>'+title+'の見方</h2><p>'+(maps?'赤い点はおおよその位置です。地図は北が上で、問題ごとに縮尺が変わります。'+attribution:'')+(art?'イラストはこのゲーム用にAIで生成したイメージです。色や細部は実物と異なる場合があります。':'')+'</p></section>';
  const description=title+'を'+(maps?'地図':'画像')+'で覚える無料のローマ字タイピングゲーム。全'+items.length+'問。'+lead+' '+items.slice(0,3).map(x=>x.term).join('・')+'などを収録。';
  write(path,page({path,nav:slug,h1,catch:lead,title:h1+'｜'+(maps?'地図':'画像')+'で覚える全'+items.length+'問｜タイプでスタディ',description,crumbs:[[h1,SITE+path]],data,listHtml,about,faq:FAQ_COMMON}), slug === 'okazaki');
  atlasCards.push({href:path,img:maps?'chizu':'rika',atlasIcon:items[0].art||items[0].mapFile,name:h1,count:items.length+'問',text:lead,subs:[],maps});
}

import { maniaGames } from './lib/typing-mania.mjs';
import { extraGames } from './lib/typing-extra.mjs';
const maniaCards=[];
for(const [slug,game] of Object.entries({...maniaGames,...extraGames})){
  const {title,lead,data,icon,source}=game;
  const path='/typing/'+slug+'/';
  const h1=title+'タイピング';
  BRAND[slug]=h1;
  LIST_WORD[slug]=title;
  const rail=['loop','rail'].includes(data.mania);
  const rows=data.items.map((x,i)=>{
    const prompt=x.art ? '<div class="atlas-assets"><img loading="lazy" class="atlas-art" src="/typing/atlas/'+esc(x.art)+'.webp" alt="問題の画像"></div>'+(slug==='castle-kanji'?esc(x.ask.slice(0,3)):'') : esc(rail?(i+1)+'駅目':x.ask);
    const answer=!rail && x.term===x.ans?esc(x.ans):esc(rail?x.ask:x.term)+'<small>'+esc(x.ans)+'</small>';
    return '<tr data-id="'+esc(x.id)+'"><td>'+prompt+'</td><td class="a">'+answer+'</td></tr>';
  }).join('');
  const listHtml='<table class="terms"><thead><tr><th>'+(rail?'順番':'問題')+'</th><th>答え・よみ</th><th></th></tr></thead><tbody>'+rows+'</tbody></table>';
  const imageNotes = {
    'castle-kanji': '城や城跡のイラストはAIによるイメージです。建物の形や周囲の景色は現地と異なる場合があります。',
    minerals: '同じ鉱物でも色や形はさまざまです。AI生成の標本イラストは一例で、実物の鑑定には使えません。',
    constellations: '北が上、東が左の星図です。星の結び方は一例です。<a href="https://github.com/ofrohn/d3-celestial">D3-Celestial</a> の星と星座線のデータから作成。<a href="/typing/atlas/stars-license.txt">出典・ライセンス</a>',
    'province-kanji': '陸奥・出羽の分割前の旧国を表示しています。<a href="https://commons.wikimedia.org/wiki/File:Provinces_of_Japan.svg">Provinces of Japan.svg（Ash Crow）</a>を着色・拡大して作成。地図は<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>で提供します。',
  };
  const about=imageNotes[slug] ? '<section class="panel about"><p>'+imageNotes[slug]+'</p></section>' : data.extra ? (source?'<section class="panel about"><a href="'+esc(source)+'">参考資料（'+new URL(source).hostname+'）</a></section>':data.items[0].art?.startsWith('extra-')?'<section class="panel about">イラストはAIで生成したイメージです。色や細部は実物と異なる場合があります。</section>':'') : source?'<section class="panel about"><h2>標高と順位について</h2><p><a href="'+source+'">国土地理院の標高ランキング</a>掲載の上位20山を収録。標高は掲載時の値で、同じ高さは同順位としています。</p></section>':'';
  const count=data.items.length+(rail?'駅':'問');
  const description=title+'を覚える無料のタイピングゲーム。全'+count+'。'+lead;
  write(path,page({path,nav:slug,h1,catch:lead,title:h1+'｜全'+count+'｜タイプでスタディ',description,crumbs:[[h1,SITE+path]],data,listHtml,about,faq:data.recallOnly ? [FAQ_COMMON[0],['答えの確認方法は？','プレイ中は「わからない」で読みを表示します。学習一覧では漢字を押すと一つずつ読みを確認できます。']] : FAQ_COMMON}));
  maniaCards.push({href:path,atlasIcon:icon,name:h1,count,text:rail?[...new Set(data.sets.map(s=>s.name.split('・')[0]))].join('・')+'の駅順で練習':lead,subs:[]});
}

// タイピングのトップ（各ゲームへの入口）。歴史は /typing/ のまま（検索順位を守るため）、トップは /typing/top/ に置く
{
  for (const local of [false,true]) {
  const path = '/typing/top/';
  const url = SITE + path;
  const title = '勉強タイピング｜地理・歴史・英語・理科・生き物図鑑・鉄道｜タイプでスタディ';
  const description = `中学生向けの無料タイピングゲーム。山手線などの駅名、難読漢字、恐竜や魚の図鑑、地図・国旗・地理グラフ、時代別の歴史用語、英単語${totalWords.toLocaleString()}語、英文法の例文${sentenceCount}文、理科の一問一答と元素記号を練習できます。定期テストの範囲を選んで、登録なしでスタート。`;
  const GAMES = [
    { href: '/typing/kenchou/', img: 'kenchou', name: '県庁所在地タイピング', count: '47都道府県', text: '都道府県から県庁所在地を打つ。地方ごとに練習。', subs: [] },
    { href: '/typing/kokki/', img: 'kokki', name: '国旗タイピング', count: `${flagItems.length}か国`, text: '国旗を見て国名を打つ。国旗ずかんつき。', subs: [] },
    { href: '/typing/shuto/', img: 'shuto', name: '世界の首都タイピング', count: `${flagItems.length}か国`, text: '国名と国旗を見て首都を打つ。地域ごとに練習。', subs: [] },
    { href: '/typing/chizu/nihon/', img: 'chizu', name: '日本地図タイピング', count: '47都道府県', text: '地図で色のついた都道府県を打つ。', subs: [] },
    { href: '/typing/chizu/sekai/', img: 'sekai', name: '世界地図タイピング', count: `${flagItems.length}か国`, text: '地図で色のついた国を打つ。白地図をぬろう。', subs: [] },
    ...atlasCards.filter(g=>g.maps && (local || g.href !== '/typing/okazaki/')),
    { href: '/typing/graph/', img: 'kenchou', name: '地理グラフタイピング', count: graphItems.length+'問', text: '農産物の県別ランキングや日本の輸出入を読み取ろう。', subs: [] },
    { href: '/typing/', img: 'rekishi', name: '歴史タイピング', count: '1,158問', text: '中学歴史の用語を時代順に。縄文から現代まで20単元。', subs: [['/typing/jomon-yayoi-kofun/', '縄文・弥生'], ['/typing/edo/', '江戸'], ['/typing/meiji/', '明治'], ['/typing/jinbutsu/', '歴史人物']] },
    { href: '/typing/tenno/', img: 'scroll', art:'scroll', name: BRAND.tenno, count: emperors.length+'代', text:'神武天皇から順番に。今上天皇から逆順にも挑戦。', subs: [] },
    { href: '/typing/souri/', img: 'book', art:'book', name: BRAND.souri, count: premiers.length+'代', text:'初代から、または現在から。歴代首相の名前を打とう。', subs: [] },
    { href: '/typing/eitango/', img: 'eitango', name: '英単語タイピング', count: `${totalWords.toLocaleString()}語`, text: '意味を見てつづりを打つ。', subs: GRADES.map((g) => [`/typing/eitango/${g.slug}/`, g.name]) },
    { href: '/typing/grammar/', img:'book', art:'book', name:BRAND.grammar, count:sentenceCount+'文', text:'中学英語の例文を文法別に練習。1単元18文。', subs:[] },
    ...atlasCards.filter(g=>!g.maps),
    ...maniaCards,
    { href: '/typing/rika/', img: 'rika', name: '理科タイピング', count: scienceCount.toLocaleString('ja-JP') + '問', text: '中1〜中3の理科。一問一答で重要語句を復習。', subs: [] },
    { href: '/typing/genso/', img: 'genso', name: '元素記号タイピング', count: '118元素', text: '元素名から記号を打つ。まずは基本の20元素から。', subs: [] },
  ];
  const faq = [
    ['無料で遊べますか？', 'はい。会員登録なしで、すべてのタイピングゲームを無料で遊べます。学習の進み具合は、使っている端末に保存します。'],
    ['ローマ字入力がまだ苦手でも大丈夫ですか？', 'はい。打つキーが画面に出る「見て打つ」から始められます。shi でも si でもOKなど、ふつうのローマ字の打ち方はどれでも正解になります。'],
    ['スマホでも使えますか？', 'タイピングはパソコン向けです。スマホでは、各ゲームの一覧で答えをかくして、思い出す練習ができます。'],
    ['どれから始めればいいですか？', 'いま学校で習っている教科がおすすめです。テスト前なら、範囲の単元だけを選んで「かくして打つ」で確認しましょう。'],
  ];
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'タイプでスタディ', item: url }] },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: '勉強タイピングゲーム', itemListElement: GAMES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.name, url: SITE + g.href })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, ans]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ans } })) },
  ];
  write(path, `<!DOCTYPE html>
<!-- 自動生成: scripts/generate-typing-drills.mjs（直接編集しない） -->
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="index,follow,max-image-preview:large">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/png" sizes="96x96" href="/favicon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="タイプでスタディ">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/typing/og/top.png?v=1">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="ja_JP">
<meta name="twitter:card" content="summary_large_image">
${ld.map((o) => `<script type="application/ld+json">${json(o)}</script>`).join('\n')}
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
if(!/^(localhost|127\\.0\\.0\\.1|\\[::1\\])$/.test(location.hostname)){gtag('js',new Date());gtag('config','${GA}');}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;700;800&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/typing/drill.css?v=${CSS_V}">
<link rel="stylesheet" href="/typing/selection.css?v=4">
</head>
<body class="subj-top catalog-page">
<header id="siteHeader"><nav aria-label="メインメニュー">
  <a class="brand" href="${path}" aria-label="タイプでスタディのトップへ"><img src="/typing/favicon.svg" width="32" height="32" alt=""><span class="brand-copy">タイプでスタディ<small>勉強タイピング</small></span></a>
${gameMenu(path)}
</nav></header>
<div class="wrap top-wrap">
  ${catalog(GAMES,esc)}
  <section class="panel about"><h2>タイプでスタディのあそび方</h2>
    <ul>
      <li><b>見て打つ</b>: 答えと打つキーを見ながら打って、指と頭で覚えます。</li>
      <li><b>かくして打つ</b>: 答えをかくして、思い出しながら打ちます。わからないときは答えを表示するボタンを押しましょう。</li>
      <li><b>おぼえなおす</b>: 結果画面で、まちがえた問題だけをすぐにやり直せます。</li>
    </ul>
    <p>どのゲームも、見ずに打てた問題が増えるほど記録が育ちます。ランキングにも挑戦できます。</p>
  </section>
  <section class="panel faq"><h2>よくある質問</h2>
${faq.map(([q, ans]) => `    <details><summary>${esc(q)}</summary><p>${esc(ans)}</p></details>`).join('\n')}
  </section>
  <div class="foot">© タイプでスタディ<br>学習の進み具合はこの端末に保存します。<a href="/typing/privacy.html">プライバシーポリシー</a></div>
</div>
<script src="/typing/device.js"></script>
<script defer src="/typing/recommend.js?v=4"></script>
</body>
</html>
`, local);
  }
}

/* ---------- /typing/chizu/: 日本地図と世界地図をえらぶだけのページ ----------
   日本地図は /typing/chizu/nihon/ にある。/typing/chizu/ に来た人がどちらかを選べるように。
   中身が薄いので検索には出さない（noindex・サイトマップにも入れない） */
{
  const cards = [
    { href: '/typing/shuto/', img: 'shuto', name: '世界の首都タイピング', count: `${flagItems.length}か国`, text: '国名と国旗を見て首都を打つ。地域ごとに練習。', subs: [] },
    { href: '/typing/chizu/nihon/', img: 'chizu', name: '日本地図タイピング', count: '47都道府県', text: '地図で色のついた都道府県を打つ。地方ごとに練習。' },
    { href: '/typing/chizu/sekai/', img: 'sekai', name: '世界地図タイピング', count: `${flagItems.length}か国`, text: '地図で色のついた国を打つ。白地図をぬろう。' },
  ];
  const dir = resolve(TYPING, 'chizu');
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, 'index.html'), `<!DOCTYPE html>
<!-- 自動生成: scripts/generate-typing-drills.mjs（直接編集しない） -->
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex,follow">
<title>地図タイピング｜日本地図・世界地図をえらぶ｜タイプでスタディ</title>
<link rel="icon" type="image/png" sizes="96x96" href="/favicon.png">
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
if(!/^(localhost|127\\.0\\.0\\.1|\\[::1\\])$/.test(location.hostname)){gtag('js',new Date());gtag('config','${GA}');}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/typing/drill.css?v=${CSS_V}">
<link rel="stylesheet" href="/typing/selection.css?v=4">
</head>
<body class="subj-top">
<header id="siteHeader"><nav aria-label="メインメニュー">
  <a class="brand" href="/typing/top/" aria-label="タイプでスタディのトップへ"><img src="/typing/favicon.svg" width="32" height="32" alt=""><span class="brand-copy">タイプでスタディ<small>勉強タイピング</small></span></a>
${gameMenu('/typing/chizu/')}
</nav></header>
<div class="wrap top-wrap">
  <div class="logo"><h1>地図タイピング</h1><p>どちらの地図で練習する？</p></div>
  <ul class="game-grid map-choice">
${cards.map((g) => `    <li class="game-card">
      <a class="game-main" href="${g.href}"><img src="/typing/art/top-${g.img}.webp" alt="" width="72" height="72">
        <span class="game-text"><strong>${esc(g.name)}</strong><span class="game-count">${esc(g.count)}</span><span class="game-desc">${esc(g.text)}</span></span></a>
    </li>`).join('\n')}
  </ul>
  <div class="foot">© タイプでスタディ<br><a href="/typing/top/">タイピングゲーム一覧へ</a></div>
</div>
<script src="/typing/device.js"></script>
<script defer src="/typing/recommend.js?v=4"></script>
</body>
</html>
`);
}

writeFileSync(resolve(TYPING, 'drill-pages.json'), `${JSON.stringify(written, null, 2)}\n`);
execFileSync(process.execPath, [resolve(REPO, 'scripts', 'generate-typing-pages.mjs')], { stdio: 'inherit' });
console.log(`drillページ ${written.length}枚 / 英単語 ${GRADES.map((g) => `${g.name}:${g.items.length}語・${g.lessons.length}単元`).join(' ')} / 県名とちがう:${PREFS.filter(differs).length}`);
