/**
 * タイプでスタディの「歴史以外」のページを生成する（県庁所在地・中学英単語）
 *
 *   node scripts/generate-typing-drills.mjs
 *
 * 書き出すもの:
 *   - public/typing/romaji.js            … study.js のローマ字判定（@engine-start〜end）を切り出したもの
 *   - public/typing/kenchou/index.html    … 県庁所在地タイピング
 *   - public/typing/eitango/index.html    … 中学英単語タイピング（入口）
 *   - public/typing/eitango/chu{1,2,3}/index.html … 学年別
 *   - public/typing/drill-pages.json      … サイトマップ用URL（generate-typing-pages.mjs が合流させる）
 * 最後に generate-typing-pages.mjs を実行して pages.json / sitemap.xml を更新する。
 * ゲーム本体は public/typing/drill.js / drill.css（手書き）。歴史の study.js には手を入れない。
 * 英単語の原本: data/content/english/vocabulary/（読み取りのみ）
 */
import { execFileSync } from 'node:child_process';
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
// [都道府県, よみ, 県庁所在地, よみ, 地方]
const PREFS = [
  ['北海道','ほっかいどう','札幌市','さっぽろ','北海道・東北'],
  ['青森県','あおもりけん','青森市','あおもり','北海道・東北'],
  ['岩手県','いわてけん','盛岡市','もりおか','北海道・東北'],
  ['宮城県','みやぎけん','仙台市','せんだい','北海道・東北'],
  ['秋田県','あきたけん','秋田市','あきた','北海道・東北'],
  ['山形県','やまがたけん','山形市','やまがた','北海道・東北'],
  ['福島県','ふくしまけん','福島市','ふくしま','北海道・東北'],
  ['茨城県','いばらきけん','水戸市','みと','関東'],
  ['栃木県','とちぎけん','宇都宮市','うつのみや','関東'],
  ['群馬県','ぐんまけん','前橋市','まえばし','関東'],
  ['埼玉県','さいたまけん','さいたま市','さいたま','関東'],
  ['千葉県','ちばけん','千葉市','ちば','関東'],
  ['東京都','とうきょうと','東京','とうきょう','関東'],
  ['神奈川県','かながわけん','横浜市','よこはま','関東'],
  ['新潟県','にいがたけん','新潟市','にいがた','中部'],
  ['富山県','とやまけん','富山市','とやま','中部'],
  ['石川県','いしかわけん','金沢市','かなざわ','中部'],
  ['福井県','ふくいけん','福井市','ふくい','中部'],
  ['山梨県','やまなしけん','甲府市','こうふ','中部'],
  ['長野県','ながのけん','長野市','ながの','中部'],
  ['岐阜県','ぎふけん','岐阜市','ぎふ','中部'],
  ['静岡県','しずおかけん','静岡市','しずおか','中部'],
  ['愛知県','あいちけん','名古屋市','なごや','中部'],
  ['三重県','みえけん','津市','つ','近畿'],
  ['滋賀県','しがけん','大津市','おおつ','近畿'],
  ['京都府','きょうとふ','京都市','きょうと','近畿'],
  ['大阪府','おおさかふ','大阪市','おおさか','近畿'],
  ['兵庫県','ひょうごけん','神戸市','こうべ','近畿'],
  ['奈良県','ならけん','奈良市','なら','近畿'],
  ['和歌山県','わかやまけん','和歌山市','わかやま','近畿'],
  ['鳥取県','とっとりけん','鳥取市','とっとり','中国・四国'],
  ['島根県','しまねけん','松江市','まつえ','中国・四国'],
  ['岡山県','おかやまけん','岡山市','おかやま','中国・四国'],
  ['広島県','ひろしまけん','広島市','ひろしま','中国・四国'],
  ['山口県','やまぐちけん','山口市','やまぐち','中国・四国'],
  ['徳島県','とくしまけん','徳島市','とくしま','中国・四国'],
  ['香川県','かがわけん','高松市','たかまつ','中国・四国'],
  ['愛媛県','えひめけん','松山市','まつやま','中国・四国'],
  ['高知県','こうちけん','高知市','こうち','中国・四国'],
  ['福岡県','ふくおかけん','福岡市','ふくおか','九州・沖縄'],
  ['佐賀県','さがけん','佐賀市','さが','九州・沖縄'],
  ['長崎県','ながさきけん','長崎市','ながさき','九州・沖縄'],
  ['熊本県','くまもとけん','熊本市','くまもと','九州・沖縄'],
  ['大分県','おおいたけん','大分市','おおいた','九州・沖縄'],
  ['宮崎県','みやざきけん','宮崎市','みやざき','九州・沖縄'],
  ['鹿児島県','かごしまけん','鹿児島市','かごしま','九州・沖縄'],
  ['沖縄県','おきなわけん','那覇市','なは','九州・沖縄'],
];
if (PREFS.length !== 47) throw new Error('都道府県が47ではありません');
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

const NAV = [
  ['history', '/typing/', '歴史'],
  ['kenchou', '/typing/kenchou/', '県庁所在地'],
  ['eitango', '/typing/eitango/', '英単語'],
];

function page({ path, nav, title, description, h1, catch: lead, crumbs, data, listHtml, extraPanel = '', speak = false, about = '', faq = [] }) {
  const url = SITE + path;
  const brandName = nav === 'kenchou' ? '県庁所在地タイピング' : '英単語タイピング';
  const brandHref = nav === 'kenchou' ? '/typing/kenchou/' : '/typing/eitango/';
  const faqLd = faq.length ? `\n<script type="application/ld+json">${json({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, ans]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ans.replace(/<[^>]+>/g, '') } })) })}</script>` : '';
  const ld = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [['タイプでスタディ', SITE + '/typing/'], ...crumbs].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  };
  return `<!DOCTYPE html>
<!-- 自動生成: scripts/generate-typing-drills.mjs（直接編集しない） -->
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="index,follow">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/typing/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="タイプでスタディ">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/typing/og-image.png?v=3">
<meta property="og:locale" content="ja_JP">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${json(ld)}</script>${faqLd}
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
if(!/^(localhost|127\\.0\\.0\\.1|\\[::1\\])$/.test(location.hostname)){gtag('js',new Date());gtag('config','${GA}');}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;700;800&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/typing/drill.css?v=4">
<link rel="stylesheet" href="/typing/selection.css">
</head>
<body class="subj-${nav}">
<header id="siteHeader"><nav aria-label="メインメニュー">
  <a class="brand" href="${brandHref}" aria-label="${esc(brandName)}（タイプでスタディ）のトップへ"><img src="/typing/favicon.svg" width="32" height="32" alt=""><span class="brand-copy">${esc(brandName)}<small>タイプでスタディ</small></span></a>
${NAV.map(([k, href, label]) => `  <a class="subject-tab" href="${href}"${k === nav ? ' aria-current="page"' : ''}>${label}</a>`).join('\n')}
  <a class="home-link" href="${path}"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9"/></svg>ホーム</a>
</nav></header>
<div class="wrap">
<section id="home">
  <div class="logo"><h1>${esc(h1)}</h1><p>${esc(lead)}</p></div>
  <section class="panel ready-card" id="ready" hidden>
    <button class="btn" type="button" id="backToSets">← 選びなおす</button>
    <div id="readyLabel">タイピング練習</div>
    <h2 id="readyName"></h2>
    <div class="flow-switch" aria-label="練習方法" role="group">
      <button type="button" class="chip" data-flow="auto">見て打つ</button>
      <button type="button" class="chip" data-flow="test">かくして打つ</button>
    </div>
    <div class="flow-switch" id="countRow" role="group" aria-label="問題数">
      <button type="button" class="chip" data-count="10">10問</button>
      <button type="button" class="chip" data-count="99999">全問</button>
    </div>
    <p id="readyFlow"></p>
    <button type="button" class="quick" id="startBtn">
      <img src="/typing/art/haru-joy.webp" alt="" width="84" height="90">
      <span>スタート<small>Enter でもOK</small></span>
    </button>
    ${speak ? '<div class="opts"><button type="button" class="chip" id="speakBtn" aria-pressed="true">🔊 発音あり</button></div>' : ''}
  </section>
  <p class="touch-note">スマホでは「答えをかくす」で復習できます。タイピングはパソコンで遊んでね。</p>
  <div class="panel choice-panel">
    ${speak ? '<h2>単元をえらぶ</h2><p id="gradeProgress"></p>' : '<h2>練習する範囲をえらぶ</h2><div class="set-grid" id="setGrid"></div>'}
    ${speak ? `<nav class="grades" aria-label="学年をえらぶ">${GRADES.map(g => `<a href="/typing/eitango/${g.slug}/" data-grade="${g.slug}"><strong>${g.name}</strong><small>${g.lessons.length}単元</small></a>`).join('')}</nav>` : ''}
    ${speak ? '<div class="lesson-menu"><div class="set-grid lessons" id="setGrid"></div><div id="gradeReview"></div></div>' : ''}
  </div>
  <button class="lesson-start" type="button" id="prepareBtn" hidden>
    <img src="/typing/art/noa-run.webp" alt="" width="76" height="78">
    <span class="lesson-summary"><strong id="chosenLesson"></strong><span id="startSub"></span></span>
    <span class="lesson-action">スタート <span aria-hidden="true">▶</span></span>
  </button>
${extraPanel}
  <section class="panel lesson-preview">
    <header class="preview-head"><img src="/typing/art/book.webp" width="46" height="36" alt=""><h2 id="previewName">${speak ? '英単語一覧' : '県庁所在地の一覧'}</h2><span id="previewCount"></span></header>
    <div class="preview-tip"><img src="/typing/art/noa-point.webp" alt="" width="76" height="96"><span>出てくる${speak ? '英単語' : '県庁所在地'}をここで学習しよう！</span></div>
    <div class="list-tools"><button id="toggleAnswers" type="button" class="btn" aria-pressed="false" aria-controls="termList">答えをかくす</button><span>問題を押すと、1問ずつ答えを確認できます</span></div>
    <div id="termList">${listHtml}</div>
  </section>
${about}${faq.length ? `\n  <section class="panel faq"><h2>よくある質問</h2>\n${faq.map(([q, ans]) => `    <details><summary>${esc(q)}</summary><p>${ans}</p></details>`).join('\n')}\n  </section>` : ''}
  <div class="foot">© タイプでスタディ<br>学習の進み具合はこの端末に保存します。<a href="/typing/privacy.html">プライバシーポリシー</a></div>
</section>

<section id="play" hidden>
  <div class="topbar"><button type="button" class="btn" id="quitBtn">← やめる</button><span class="nm" id="plSet"></span><button type="button" class="btn" id="restartBtn" aria-keyshortcuts="Escape">やり直す（Esc）</button></div>
  <div class="playbar"><span class="phase" id="plPhase"></span><span class="pos mono" id="plPos"></span></div>
  <div class="timewrap"><div id="timebar"></div></div>
  <div class="stage">
    <div class="ask" id="ask" aria-live="polite"></div>
    <div class="ask-note" id="askNote"></div>
    <div class="term" id="term"></div>
    <div class="answerbox" id="answerBox"><div class="kana-line" id="kanaLine"></div><div class="roman-line" id="romanLine"></div></div>
    <div class="study-actions"><button type="button" class="btn" id="revealBtn">わからない（スペース）</button></div>
    <p class="help-line">${speak ? '英語のつづりを打とう。大文字・小文字はどちらでもOK。' : 'ローマ字で打とう。shi でも si でもOK。日本語入力はオンでもオフでも遊べます。'} Esc でスタート画面に戻れます。</p>
  </div>
</section>

<section id="result" hidden>
  <div class="panel result-main">
    <div id="resLabel">見ずに打てた</div>
    <div class="big mono" id="resMain"></div>
    <div class="msg" id="resMsg"></div>
    <div id="resScore"></div>
    <div class="stats" id="resStats"></div>
    <div class="result-btns">
      <button type="button" class="btn primary" id="tryHidden" hidden>同じ問題をかくして打つ</button>
      ${speak ? '<button type="button" class="btn primary" id="nextLesson"></button>' : ''}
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
<script src="/typing/ranking.js?v=5"></script>
<script src="/typing/device.js"></script>
<script src="/typing/romaji.js"></script>
<script src="/typing/drill.js?v=5"></script>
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
  ['答えがわからないときは？', '「わからない」を押すか、スペースキーを押すと答えが出ます。正しいキーを7.5秒間打てなかったときや、3回続けてまちがえたときも、自動で答えが表示されます。答えを見た問題は、結果画面の「おぼえなおす」に出ます。'],
];
const OTHER = (except) => [['/typing/', '歴史タイピング（中学歴史の用語1,158問）'], ['/typing/kenchou/', '県庁所在地タイピング'], ['/typing/eitango/', '中学英単語タイピング']]
  .filter(([h]) => h !== except).map(([h, t]) => `<a href="${h}">${t}</a>`).join('');
const aboutPanel = (heading, body, except) => `  <section class="panel about"><h2>${esc(heading)}</h2>\n${body}\n    <h3>ほかのタイピング</h3><div class="links">${OTHER(except)}</div>\n  </section>`;

const written = [];
function write(path, html) {
  const dir = resolve(TYPING, ...path.replace(/^\/typing\//, '').split('/').filter(Boolean));
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, 'index.html'), html.replace(/[ \t]+$/gm, ''));
  written.push(SITE + path);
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

// 英単語（学年別）
const totalWords = GRADES.reduce((n, g) => n + g.items.length, 0);
const courses = GRADES.map(g => ({
  grade: g.slug, label: g.name, subject: 'eitango-' + g.slug, mode: 'en', items: g.items,
  sets: [...g.lessons, { id: 'all', name: `${g.name}ぜんぶ`, items: g.items.map((_, i) => i) }],
}));
for (const g of GRADES) {
  const tables = g.lessons.map((l) => table(l.name, ['意味', '英語'],
    l.items.map((i) => [esc(g.items[i].ask) + (g.items[i].note ? `<small style="color:var(--sub)">（${esc(g.items[i].note)}）</small>` : ''), esc(g.items[i].ans)])));
  const path = `/typing/eitango/${g.slug}/`;
  write(path, page({
    path, nav: 'eitango',
    title: `${g.name}英単語タイピング｜${g.name}で習う英単語${g.items.length}語をスペルで覚える`,
    description: `${g.name}の英単語${g.items.length}語を、日本語の意味を見てスペルで打つ無料タイピングゲーム。答えをかくすと文字数だけが見えるので、つづりを思い出す練習になります。発音の読み上げつき・一覧つき・登録不要。`,
    h1: `${g.name}英単語タイピング`, catch: `意味を見て、英語のつづりを打とう（${g.items.length}語）`,
    crumbs: [['中学英単語タイピング', SITE + '/typing/eitango/'], [`${g.name}英単語タイピング`, SITE + path]],
    data: courses.find(c => c.grade === g.slug),
    speak: true,
    listHtml: tables.join('\n'),
    about: aboutPanel(`${g.name}英単語タイピングについて`, `    <p>${g.name}の英語で習う単語・熟語${g.items.length}語を、${g.lessons.length}の単元に分けてあります。単元は「${g.lessons.slice(0, 3).map((l) => esc(l.name)).join('」「')}」など。授業で習ったところを選んで練習しましょう。</p>
    <p>日本語の意味を見て、英語のつづりを打ちます。「見て打つ」のあと、同じ問題で「かくして打つ」に挑戦できるので、<b>読めるだけでなく書ける</b>ようになります。打ち終わると発音が流れるので、つづりと音をいっしょに覚えられます。</p>`, '/typing/eitango/'),
    faq: [['大文字と小文字は区別しますか？', 'しません。New Zealand なども、すべて小文字で打ってOKです。'], ['発音を消せますか？', 'はい。「発音あり」のボタンを押すと、発音なしにできます。'], ...FAQ_COMMON],
  }));
}

// 英単語（入口）
{
  write('/typing/eitango/', page({
    path: '/typing/eitango/', nav: 'eitango',
    title: `中学英単語タイピング｜中1〜中3の英単語${totalWords.toLocaleString()}語をスペルで覚える無料ゲーム`,
    description: `中学で習う英単語${totalWords.toLocaleString()}語を、日本語の意味を見てスペルで打つ無料タイピングゲーム。学年別・単元別に練習でき、答えをかくすと文字数だけが見えます。発音の読み上げつき・登録不要。`,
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
    faq: [['何年生向けですか？', `中学1年生から3年生までです。中1は${GRADES[0].items.length}語、中2は${GRADES[1].items.length}語、中3は${GRADES[2].items.length}語あります。`], ['大文字と小文字は区別しますか？', 'しません。すべて小文字で打ってOKです。'], ...FAQ_COMMON],
    listHtml: '',
  }));
}

writeFileSync(resolve(TYPING, 'drill-pages.json'), `${JSON.stringify(written, null, 2)}\n`);
execFileSync(process.execPath, [resolve(REPO, 'scripts', 'generate-typing-pages.mjs')], { stdio: 'inherit' });
console.log(`drillページ ${written.length}枚 / 英単語 ${GRADES.map((g) => `${g.name}:${g.items.length}語・${g.lessons.length}単元`).join(' ')} / 県名とちがう:${PREFS.filter(differs).length}`);
