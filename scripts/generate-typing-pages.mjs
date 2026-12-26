/**
 * タイプでスタディの単元別ページを生成する
 *
 *   node scripts/generate-typing-pages.mjs
 *
 * public/typing/data-history.js（問題データ）から
 *   - public/typing/{slug}/index.html   … 単元ごとの用語一覧ページ
 *   - public/typing/index.html          … 単元IDとURLの対応表（unitRoutes）
 *   - public/typing/shell.js           … 単元ページと記録画面で使う共通UI
 *   - public/typing/pages.json          … サイトマップ用のURL一覧
 *   - public/sitemap.xml                … 開発時用の静的サイトマップ
 * を作る。トップ画面のHTML・問題データ・下の PAGES を変えたら再実行する。
 */
import { gameMenu } from './lib/typing-menu.mjs';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const TYPING = resolve(ROOT, 'typing');
const BASE = 'https://www.chatstudy.jp/typing/';

// order は用語一覧で節を並べる順（問題データ内の節番号）。ゲーム側の並びには影響しない
const PAGES = [
  { id: 'history-basics', slug: 'basics', h: '歴史の基礎', order: [0],
    intro: '西暦・紀元前・世紀など、年表を読むときに使う用語を5問で確認します。まずは答えを見ながら打ち、次に答えをかくして挑戦しましょう。' },
  { id: 'ancient-world', slug: 'kodai-sekai', h: '古代の世界', order: [3, 0, 1, 2, 4],
    intro: '人類の出現から、エジプトやメソポタミアなどの古代文明、中国の王朝、ギリシャ・ローマ、三大宗教までの用語です。文明ごとに「川・文字・つくったもの」をセットで覚えると、混同しにくくなります。' },
  { id: 'japanese-origins', slug: 'jomon-yayoi-kofun', h: '縄文・弥生・古墳時代', order: [0, 2, 1],
    intro: '旧石器時代から縄文・弥生・古墳時代までの用語です。縄文は狩りと採集、弥生は稲作と「くに」の誕生、古墳は大和政権の広がり、というくらしの変化に注目して覚えましょう。' },
  { id: 'ancient-state', slug: 'asuka-nara-heian', h: '飛鳥・奈良・平安時代', order: [5, 6, 3, 0, 7, 1, 4, 2],
    intro: '聖徳太子の政治から大化の改新、律令国家のしくみ、平安京と摂関政治までの用語です。税の種類（租・調・庸）や、飛鳥・天平・国風の3つの文化の区別がよく問われます。' },
  { id: 'warrior-kamakura', slug: 'kamakura', h: '鎌倉時代', order: [4, 0, 1, 3, 2],
    intro: '武士のおこりから院政、平氏の政治、鎌倉幕府の成立と文化までの用語です。将軍と御家人の「御恩と奉公」の関係と、新しい仏教の開祖と宗派の組み合わせが大事なポイントです。' },
  { id: 'medieval-world', slug: 'muromachi', h: '室町時代', order: [3, 4, 5, 0, 6, 7, 2, 1],
    intro: 'モンゴル帝国と元寇から、室町幕府の成立、日明貿易、産業と民衆の成長、北山文化・東山文化までの用語です。足利義満と足利義政は、建てたものや文化と結びつけて区別しましょう。' },
  { id: 'early-modern', slug: 'sengoku-azuchi-momoyama', h: '戦国・安土桃山時代', order: [0, 1, 4, 5, 2, 3],
    intro: 'ルネサンスと宗教改革、大航海時代から、鉄砲とキリスト教の伝来、織田信長・豊臣秀吉の全国統一、桃山文化までの用語です。信長と秀吉の政策の違いを意識して覚えましょう。' },
  { id: 'edo-establishment', slug: 'edo', h: '江戸時代', order: [0, 8, 7, 5, 6, 2, 4, 3, 1],
    intro: '江戸幕府のしくみ、鎖国への道、産業と交通の発達、三大改革、町人文化までの用語です。享保・寛政・天保の改革は「だれが・何をしたか」を、元禄文化と化政文化は作者と作品を整理しましょう。' },
  { id: 'modern-era', slug: 'sekai-kindai', h: '世界の近代（市民革命・産業革命）', order: [2, 1, 3, 4, 5, 0, 6, 7],
    intro: 'イギリス・アメリカ・フランスの市民革命、産業革命、欧米のアジア侵略までの用語です。それぞれの革命で出された宣言や、ロック・モンテスキュー・ルソーの考えの違いがよく出ます。' },
  { id: 'bakumatsu', slug: 'bakumatsu', h: '幕末', order: [1, 2, 0],
    intro: 'ペリーの来航から開国、不平等条約、倒幕運動、江戸幕府の滅亡までの用語です。日米和親条約と日米修好通商条約の違い、大政奉還までの流れを順番に追って覚えましょう。' },
  { id: 'meiji-early', slug: 'meiji-ishin', h: '明治維新', order: [4, 5, 2, 3, 1, 0],
    intro: '新政府の成立から、学制・兵役・税の三大改革、文明開化、自由民権運動、大日本帝国憲法までの用語です。政策の名前と目的を、セットで言えるようにしておきましょう。' },
  { id: 'meiji-late', slug: 'meiji', h: '明治時代（日清・日露戦争）', order: [5, 4, 3, 1, 0, 2],
    intro: '条約改正、日清戦争と日露戦争、韓国併合、日本の産業革命、明治の文化までの用語です。2つの戦争は、講和条約の名前と結果を比べながら覚えると整理できます。' },
  { id: 'ww1-japan', slug: 'daiichiji-sekai-taisen', h: '第一次世界大戦', order: [3, 0, 2, 1],
    intro: '第一次世界大戦のきっかけから、二十一か条の要求、ロシア革命、戦後の国際秩序とアジアの民族運動までの用語です。三国同盟と三国協商の国の組み合わせも確認しておきましょう。' },
  { id: 'taisho-democracy', slug: 'taisho', h: '大正時代（大正デモクラシー）', order: [1, 2, 0],
    intro: '護憲運動や政党内閣、普通選挙、社会運動の広がり、大衆文化までの用語です。普通選挙法と治安維持法が同じ1925年に成立したことは、よく問われるポイントです。' },
  { id: 'showa-crisis', slug: 'showa-senzen', h: '昭和初期（世界恐慌・満州事変）', order: [0, 1, 2],
    intro: '世界恐慌とファシズムの台頭から、満州事変、軍部の台頭、日中戦争までの用語です。五・一五事件と二・二六事件の違いなど、できごとの順番に注意して覚えましょう。' },
  { id: 'ww2-japan', slug: 'dainiji-sekai-taisen', h: '第二次世界大戦', order: [3, 1, 2, 0],
    intro: '第二次世界大戦の始まりから、太平洋戦争、戦時下のくらし、終戦までの用語です。開戦から降伏までのできごとを、時間の流れにそって覚えましょう。' },
  { id: 'postwar-japan', slug: 'sengo', h: '戦後の日本（占領と民主化）', order: [0, 1],
    intro: '連合国軍による占領と民主化の改革、日本国憲法の制定までの用語です。農地改革や財閥解体など、それぞれの改革で何が変わったのかを説明できるようにしましょう。' },
  { id: 'cold-war-era', slug: 'reisen', h: '冷戦と高度経済成長', order: [0, 2, 4, 1, 3],
    intro: '冷戦の始まりから、日本の独立回復、国際社会への復帰、高度経済成長、戦後の文化までの用語です。平和条約・国連加盟・国交正常化は、首相の名前と合わせて覚えましょう。' },
  { id: 'modern-world', slug: 'gendai', h: '現代の世界と日本', order: [0, 1, 2],
    intro: '冷戦の終結から、平成の日本、現代の課題までの用語です。テスト範囲の最後になりやすく、練習不足で失点しがちなところなので、まとめて確認しておきましょう。' },
  { id: 'people', slug: 'jinbutsu', h: '歴史人物',
    intro: '中学歴史に出てくる人物を、古代から現代まで集めました。「何をした人か」を読んで名前を打つので、人物名と業績がつながります。漢字で書けるかどうかも、あわせて確認しましょう。' },
];

// ---- 問題データと、study.js にあるローマ字エンジン・人物判定を読む ----
const indexPath = resolve(TYPING, 'index.html');
let indexHtml = readFileSync(indexPath, 'utf8').replaceAll('\r\n','\n');
indexHtml = indexHtml.replace(/<!-- game-menu -->[^]*?<!-- end-game-menu -->/, () =>
  '<!-- game-menu -->' + gameMenu('/typing/') + '<!-- end-game-menu -->');
const engine = readFileSync(resolve(TYPING,'study.js'),'utf8');
const between = (a, b) => {
  const i = engine.indexOf(a), j = engine.indexOf(b, i);
  if (i < 0 || j < 0) throw new Error(`index.html に目印がありません: ${a}`);
  return engine.slice(i, j);
};
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(readFileSync(resolve(TYPING, 'data-history.js'), 'utf8'), ctx);
vm.runInContext(
  `${between('/* @engine-start', '/* @engine-end')}\n${between('/* @people-start', '/* @people-end')}
   this.romaji = s => compileKana(s).map(u => u.disp).join('');
   this.isPerson = isPersonQuestion;`, ctx);
const SUBJECTS = ctx.window.HISTORY_SUBJECTS;
vm.runInContext(between('const PART_MIN =', 'function buildPartSubject('), ctx);

const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[m]);

/** ページに載せる [見出し, 問題[]] の並び */
function sectionsOf(page) {
  if (page.id === 'people') {
    return PAGES.filter((p) => p.id !== 'people')
      .map((p) => [p.h, SUBJECTS[p.id].q.filter((q) => ctx.isPerson(q))])
      .filter(([, q]) => q.length > 0);
  }
  const s = SUBJECTS[page.id];
  let pos = 0;
  const secs = s.sections.map(([name, n]) => [name, s.q.slice(pos, (pos += n))]);
  if (pos !== s.q.length) throw new Error(`${page.id}: 節の問題数の合計が合いません`);
  if ([...page.order].sort((a, b) => a - b).join() !== secs.map((_, i) => i).join()) throw new Error(`${page.id}: order が節と合いません`);
  return page.order.map((i) => secs[i]);
}

const GA = `<script async src="https://www.googletagmanager.com/gtag/js?id=G-5QPYB27572"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
if(!/^(localhost|127\\.0\\.0\\.1|\\[::1\\])$/.test(location.hostname)){gtag('js',new Date());gtag('config','G-5QPYB27572');}</script>`;

// Link each theme to the matching question bank, in textbook order.
const highlights = {
  edo: ['江戸時代のキーワード','参勤交代や鎖国のしくみ、享保・寛政・天保の改革を進めた人物、元禄文化と化政文化の違い'],
  'asuka-nara-heian': ['飛鳥時代・奈良時代・平安時代のキーワード','飛鳥時代の聖徳太子と大化の改新、奈良時代の律令政治、平安時代の摂関政治と国風文化'],
  'jomon-yayoi-kofun': ['縄文時代・弥生時代・古墳時代のキーワード','縄文時代の貝塚、弥生時代の稲作と高床倉庫、古墳時代の前方後円墳や埴輪'],
  kamakura: ['鎌倉時代のキーワード','源頼朝と鎌倉幕府、守護と地頭の役割、御恩と奉公、鎌倉仏教の宗派と開祖'],
};
function keywordGuide(page, sections, parts, index) {
  if (!highlights[page.slug]) return '';
  const order = [...new Set(sections.flatMap(([,rows])=>rows.map(row=>index.get(row))))];
  const links = order.map(n => {
    const {title,from,to} = parts[n-1];
    const terms = SUBJECTS[page.id].q.slice(from,to).map(row=>row[2]||row[1]);
    return `<li><a href="/practice/qa/history/${page.slug}/#part-${n}">${esc(title)}の一問一答（${terms.length}問）</a><span>${esc(terms.slice(0,4).join('・'))}</span></li>`;
  });
  return `<details class="keyword-guide"><summary>${highlights[page.slug][0]}と一問一答</summary><ul>${links.join('')}</ul></details>\n`;
}

function render(page) {
  const secs = sectionsOf(page);
  const count = secs.reduce((n, [, q]) => n + q.length, 0);
  const url = `${BASE}${page.slug}/`;
  const people = page.slug === 'jinbutsu';
  const title = people ? '中学歴史の人物一覧｜読み方・主な業績と歴史人物タイピング' : `${page.h}の用語一覧｜中学歴史タイピング 全${count}問`;
  const desc = highlights[page.slug] ? `中学歴史「${page.h}」の重要用語一覧。${highlights[page.slug][1]}を読み方つきで確認。全${count}問のタイピングとテーマ別の一問一答で復習できます。` : people ? `中学歴史の人物を古代から現代まで時代順に掲載。何をした人か、名前の読み方とローマ字を確認し、答えを隠して全${count}問を復習できます。` : `中学歴史「${page.h}」のタイピング練習、全${count}問。${secs.slice(0,3).map(([name])=>name).join("・")}の用語を、読み方とローマ字つきで確認。スマホで予習でき、PCでは無料でタイピング練習ができます。`;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'タイプでスタディ', item: BASE + 'top/' },
      { '@type': 'ListItem', position: 2, name: '歴史タイピング', item: BASE },
      { '@type': 'ListItem', position: 3, name: page.h, item: url },
    ],
  };
  const parts = ctx.eraParts(page.id);
  const index = new Map();
  for(const p of parts) {
    for(const q of SUBJECTS[page.id].q.slice(p.from,p.to)) index.set(q,p.idx+1);
  }
  const list = secs.flatMap(([, qs]) => qs.map((row) => {
    const [ask, yomi, term] = row;
    const part = index.get(row);
    return `<li${part ? ` data-qa-part="${part}"` : ''}><button type="button" class="term-question" aria-expanded="true">${esc(ask)}</button><div class="term-answer"><b>${esc(term || yomi)}</b><span>${esc(yomi)}</span><span class="r">${esc(ctx.romaji(yomi))}</span></div></li>`; })).join('\n');

  return { count, url, html: `<!DOCTYPE html>
<!-- 自動生成: scripts/generate-typing-pages.mjs（直接編集しない） -->
<html lang="ja">
<head>
<meta charset="UTF-8">
<base href="../">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/png" sizes="96x96" href="/favicon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="タイプでスタディ">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${BASE}og-image.png?v=3">
<meta property="og:locale" content="ja_JP">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
${GA}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;700;800&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="study.css?v=15"><link rel="stylesheet" href="selection.css?v=4">
</head>
<body>
<div id="shell"></div>
<main id="guide" data-unit="${page.id}" data-parts="${esc(JSON.stringify(parts.map(p=>p.title)))}">
<header class="terms-head"><img src="art/book.webp" alt="" width="46" height="36"><h1 tabindex="-1">${people ? '中学歴史の人物一覧' : esc(page.h)+'の用語一覧'}</h1><span id="termCount">${count}問</span></header>
<div class="preview-tip">
  <img src="art/noa-point.webp" alt="" width="76" height="96">
  <span>出てくる用語をここで学習しよう！</span>
</div>
<p id="unitIntro">${esc(page.intro)}</p>${people ? '\n<p class="other-units"><a href="/practice/qa/history/jinbutsu/">歴史人物の一問一答</a>　<a href="/practice/terms/history/">時代別の重要用語一覧</a></p>' : ''}
${keywordGuide(page, secs, parts, index)}<div class="answer-tools">
  <button id="toggleAnswers" type="button" class="btn" aria-controls="termList" aria-pressed="false">答えをかくす</button>
  <span class="mask-hint">問題を押すと答えが出ます</span>
</div>
<ol class="terms" id="termList">
${list}
</ol>
<button class="play btn primary" type="button">この範囲でタイピングを始める</button>
${otherUnits(page)}
<footer>© タイプでスタディ ・ <a href="privacy.html">プライバシーポリシー</a></footer>
</main>
${scripts}
</body>
</html>
` };
}

// 単元ページどうしのリンク。検索エンジンが20単元をたどれるように静的HTMLで置く（トップの「時代別の用語一覧」は2026-12-22に削除）
function otherUnits(page) {
  const items = PAGES.map((p) => p.id === page.id
    ? `<li><span aria-current="page">${esc(p.h)}</span></li>`
    : `<li><a href="/typing/${p.slug}/">${esc(p.h)}</a></li>`).join('');
  return `<nav class="other-units" aria-label="ほかの時代の用語一覧"><span class="ou-label">ほかの時代：</span><ul>${items}</ul></nav>`;
}
const scripts = '<script src="device.js"></script><script defer src="/typing/recommend.js?v=2"></script><script src="shell.js?v=5"></script><script src="data-history.js"></script><script src="ranking-config.js"></script><link rel="stylesheet" href="/typing/mix.css"><script defer src="/typing/mix.js"></script><script src="/typing/item-stats.js"></script><script src="ranking.js?v=15"></script><script src="review-timing.js?v=1"></script><script src="study.js?v=30"></script>';
const built = PAGES.map((page) => {
  const r = render(page);
  mkdirSync(resolve(TYPING, page.slug), { recursive: true });
  writeFileSync(resolve(TYPING, page.slug, 'index.html'), r.html);
  return { page, ...r };
});

// 単元のURL解決をトップ画面の表示内容から独立させる。
const routes = JSON.stringify(PAGES.map(({id, slug}) => [id, slug]));
const routeTag = /<script type="application\/json" id="unitRoutes">.*?<\/script>/;
if (!routeTag.test(indexHtml)) throw Error('unitRoutes がありません');
indexHtml = indexHtml.replace(routeTag, `<script type="application/json" id="unitRoutes">${routes}</script>`);
// トップ下部の「時代別の用語一覧」リンク。2026-12-22 に枠ごと削除（目印があるときだけ書き換える）
const eraLinks = /<!-- @era-links-start -->[\s\S]*?<!-- @era-links-end -->/;
if (eraLinks.test(indexHtml)) indexHtml = indexHtml.replace(eraLinks, `<!-- @era-links-start -->\n${built.map((b) => `        <li><a href="${b.page.slug}/">${b.page.h}<small>${b.count}問</small></a></li>`).join('\n')}\n        <!-- @era-links-end -->`);
writeFileSync(indexPath, indexHtml);

// 単元の用語一覧は静的HTML。共通の操作画面は全ページで同じものを読み込む。
// 単元ページからホームへ戻ったときも、トップのHTMLと同じタイトルと説明を使う。
const homeTitle = indexHtml.match(/<title>([^<]+)<\/title>/)[1];
const homeDescription = indexHtml.match(/<meta name="description" content="([^"]+)">/)[1];
const shell = indexHtml.slice(indexHtml.indexOf('<header id="siteHeader">'), indexHtml.indexOf('<main id="guide"'))
  .replace('<section id="title"', `<section id="title" data-home-title="${homeTitle}" data-home-description="${homeDescription}"`);
if (!shell.includes('id="startBtn"')) throw Error('共通画面を抽出できません');
writeFileSync(resolve(TYPING,'shell.js'), '// Generated by scripts/generate-typing-pages.mjs\ndocument.getElementById("shell").outerHTML = ' + JSON.stringify(shell) + ';\n');
for (const [slug, title] of Object.entries({records:'学習記録',random:'ランダム練習',review:'復習', 'time-travel':'タイプでスタディ'})){
  mkdirSync(resolve(TYPING,slug), {recursive:true});
  writeFileSync(resolve(TYPING,slug,'index.html'), `<!DOCTYPE html>
<html lang="ja"><head>
<meta charset="utf-8"><base href="../"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}｜中学歴史タイピング</title>
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="${BASE}">
<link rel="stylesheet" href="study.css?v=15"><link rel="stylesheet" href="selection.css?v=4"><link rel="icon" type="image/png" sizes="96x96" href="/favicon.png">
</head><body><div id="shell"></div><main id="guide" hidden></main>
${scripts}
</body></html>
`);
}
// ---- サイトマップ ----
// 県庁所在地・英単語などのページ（scripts/generate-typing-drills.mjs が書く）も同じ一覧に載せる
const drillList = resolve(TYPING, 'drill-pages.json');
const drillUrls = existsSync(drillList) ? JSON.parse(readFileSync(drillList, 'utf8')) : [];
const urls = [BASE, ...built.map((b) => b.url), ...drillUrls];
writeFileSync(resolve(TYPING, 'pages.json'), `${JSON.stringify(urls, null, 2)}\n`);
writeFileSync(resolve(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['https://www.chatstudy.jp/', ...urls].map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`${built.length}ページ生成 / ${built.map((b) => `${b.page.slug}:${b.count}`).join(' ')}`);
