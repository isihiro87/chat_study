import workbook from '../../src/data/generated/math-workbook.json' with {type:'json'};
import fs from 'node:fs';
const root = '/practice/qa/';
const site = 'https://www.chatstudy.jp';
const art = '/typing/art/';
const escape = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
const subjects = {
  geography: '地理',
  history: '歴史',
  english: '英語',
  science: '理科',
  math: '数学',
  animals: '生き物図鑑',
  mania: 'その他',
};
const visuals = {
  geometry: ['book', '図形・確率・データ', '角度や体積、確率を例題から練習'],
  algebra: ['book', '数学・代数', '例題をチャットで学んで、類題に挑戦'],
  kenchou: ['top-kenchou', '県庁所在地', '都道府県から都市を選ぼう'],
  shuto: ['top-shuto', '世界の首都', '国名から首都を選ぼう'],
  kokki: ['top-kokki', '国旗', '国旗を見て国名を当てよう'],
  'chizu/nihon': ['top-chizu', '日本地図', '色のついた都道府県は？'],
  'chizu/sekai': ['top-sekai', '世界地図', '世界地図から国名を当てよう'],
  graph: ['book', '地理グラフ', '農産物・貿易・工業を読み取ろう'],
  history: ['top-rekishi', '歴史', '時代別に重要語句を確認'],
  people: ['kabuto', '歴史人物', '業績から人物を当てよう'],
  tenno: ['scroll', '歴代天皇', '初代から順番に覚えよう'],
  souri: ['gaslamp', '歴代総理大臣', '就任順と名前を確認'],
  eitango: ['top-eitango', '英単語', '日本語に合う英単語を選ぼう'],
  grammar: ['book', '英文法', '穴埋めと英文選択で文法を練習しよう'],
  rika: ['top-rika', '理科', '学年・分野別に用語を確認'],
  genso: ['top-genso', '元素記号', '元素の名前から記号を選ぼう'],
};
const icon = (id, size = 72) =>
  `<img src="${visuals[id][0].startsWith("atlas/") ? "/typing/" : art}${visuals[id][0]}.webp" alt="" width="${size}" height="${size}">`;
const introductions = {
  geometry: [
    '中学数学の図形・確率・データの活用',
    '学年と単元を選んで、例題から練習',
    '平面図形・空間図形・確率・四分位数・相似・円周角・三平方の定理・標本調査をチャットで解説。解答付きの四択問題を単元別に練習できます。',
  ],
  algebra: [
    '中学数学の代数｜単元別の四択問題',
    '中1から中3まで、学年を選んで練習',
    '正負の数・文字式・一次方程式・連立方程式・一次関数・因数分解・平方根・二次方程式など、代数を単元別に練習。例題のチャット解説と解答付きの四択問題で定期テスト対策ができます。',
  ],
  'chizu/nihon': [
    '都道府県クイズ',
    '日本地図で47都道府県の位置を当てよう',
    '日本地図の赤い部分はどこ？ 北海道・東北から九州・沖縄まで地方別に挑戦。全国47都道府県からランダムに10問ずつ練習できます。',
    'all',
    '全国から出題',
  ],
  kokki: [
    '国旗クイズ',
    '世界197か国の国旗から国名を当てよう',
    '世界197か国の国旗を見て国名を選ぶ4択クイズ。地域別、似ている国旗、よく出る国のほか、世界ミックスは5問・10問・30問・50問・全問から選べます。',
    'all',
    '世界ミックスで挑戦',
  ],
  kenchou: [
    '県庁所在地クイズ',
    '全国47都道府県の一問一答',
    '47都道府県の県庁所在地を4択で確認。地方別の練習に加え、香川県と高松市のように県名と市名が違う範囲だけでも復習できます。',
    'diff',
    '県名と違う18問に挑戦',
  ],
  'chizu/sekai': [
    '世界地図クイズ',
    '地図の位置から国名を当てよう',
    '世界地図で色のついた国を選ぶ地理の一問一答。地域を選んで、国の形や周りの国との位置関係を手がかりに練習できます。',
  ],
  shuto: [
    '世界の首都クイズ',
    '国名から首都を選ぶ一問一答',
    '日本の首都は東京。世界の国名から首都を選ぶ無料の4択クイズです。はじめの10か国や地域別の問題で覚え、国旗つきの一覧で復習できます。',
    'first',
    'はじめの10か国に挑戦',
  ],
  genso: [
    '元素記号クイズ',
    '元素名から記号を選ぶ一問一答',
    '中学理科の基本20元素、原子番号1〜20、全118元素から選べる4択クイズ。元素記号の覚え方と一覧を確認し、間違えた記号だけ解き直せます。',
    'first',
    '原子番号1〜20に挑戦',
  ],
};
const home = ['一問一答', root];
const tile = (path, name, count, extra = '') =>
  `<a class="lesson" href="${path}">${extra}<strong>${escape(name)}</strong><small>${count}</small></a>`;

export function buildQA({
  topics,
  url,
  choices,
  paths,
  eras,
  chatIds,
  chatId,
  bySubject,
  references,
}) {
  // Link only to lessons that cover the quiz topic. Some quizzes span split lessons.
  function reviewChats(slug, unit, subject) {
    const lessons = bySubject[subject] ?? [];
    const id = unit.id.split('/').at(-1);
    const blood = ['sci2-animal-body-unit-2', 'sci2-animal-body-unit-3'];
    if (unit.chats) return lessons.filter((t) => unit.chats.includes(t.id));
    const specific = {
      kenchou: ['geo1-prefectures-unit-2'],
      kokki: ['geo1-world-countries'],
      'chizu/nihon': ['geo1-prefectures-unit-2'],
      'chizu/sekai': [
        'geo1-location-maps-unit-2',
        'geo1-world-countries-unit-2',
      ],
      genso: ['sci2-matter-composition-unit-2'],
      graph: {
        rank: ['geo2-industry', 'geo2-hokkaido-unit-2'],
        farm: ['geo2-industry', 'geo2-hokkaido-unit-2'],
        trade: ['geo2-energy', 'geo2-industry-unit-2'],
        industry: ['geo2-industry-unit-2'],
        sector: ['geo2-industry-unit-2'],
      }[id],
      rika: {
        'sci2-animal-body-extra': blood,
        'sci2-circulation': blood,
      }[id],
      grammar: id === 'can' ? ['eng-modal-verbs'] : undefined,
    }[slug];
    if (specific) return lessons.filter((t) => specific.includes(t.id));
    if (slug === 'grammar' || slug === 'rika') {
      const base = slug === 'grammar' ? 'eng-' + id : id;
      return lessons.filter(
        (t) => t.id === base || t.id.startsWith(base + '-unit-')
      );
    }
    if (slug !== 'history') return [];
    return topics
      .filter(
        (t) =>
          t.subject === subject &&
          chatIds.has(chatId(t)) &&
          eras[t.era - 1] === unit.id
      )
      .map((t) => ({ id: chatId(t), title: t.title }));
  }
  const lessonNames=new Map(bySubject.math.map(t=>[t.id,t.title]));
  const chapterList=(chapters,workUnits)=>chapters.map(c=>{
  const links=c.sections.map(s=>{
    const u=workUnits.find(t=>t.path===s.path);
    const more=s.links.slice(1).map(id=>'<a href="/chat/'+id+'/">'+escape(lessonNames.get(id))+' ›</a>').join('');
    return '<section class="wb-section"><h3><span>'+s.order+'</span>'+escape(s.name)+'</h3><div><a href="/chat/'+s.links[0]+'/">チャットで学ぶ</a><a href="'+s.path+'">四択クイズ（'+u.questions.length+'問）</a></div>'+(more?'<details><summary>テーマ別の解説（'+(s.links.length-1)+'）</summary>'+more+'</details>':'')+'</section>'
  }).join('');
  return '<section class="wb-chapter"><h2>第'+c.chapter+'章　'+escape(c.title)+'</h2>'+links+(c.sections.length>1?'<a href="'+c.path+'">章全体から出題 ›</a>':'')+'</section>';
  }).join('');
  const library = root + 'cards/';
  const categories = Object.entries(subjects);
  for (const game of choices) if (game.visual) visuals[game.slug] = game.visual;
  const games = choices.filter(g => !g.local).flatMap((g) =>
    g.slug === 'history'
      ? [
          g,
          {
            slug: 'people',
            subject: 'history',
            path: g.path + 'jinbutsu/',
            units: [g.units.find((u) => u.id === 'jinbutsu')],
          },
        ]
      : [g]
  );
  const nav = categories
    .map(
      ([s, label]) =>
        `<div><b>${label}</b>${games
          .filter((g) => g.subject === s && !g.section)
          .map((g) => `<a href="${g.path}">${visuals[g.slug][1]}</a>`)
          .join('')}${games.some(g=>g.subject===s && g.section)?'<a href="'+root+'subject/'+s+'/">全テーマを見る ›</a>':''}</div>`
    )
    .join('');
  const menu = (math) =>
    `<header><nav><a class="brand" href="${root}"><i aria-hidden="true">Q</i><span>クイズでスタディ<small>中学生の一問一答</small></span></a><details class="menu"><summary>クイズを選ぶ</summary><div>${nav}</div></details>${math ? '' : `<a class="typing" href="/typing/top/"><img src="/typing/favicon.svg" width="21" height="21" alt="タイピング"><span>タイピング</span></a>`}</nav></header>`;
  for (const file of ['quiz.css', 'quiz.js'])
    fs.copyFileSync(new URL(file, import.meta.url), 'dist' + root + file);
  function publish(path, title, desc, trail, body, kind = 'catalog') {
    if (paths.includes(path)) throw Error(path);
    const local = path.startsWith(root+'okazaki/');
    const single = choices.some(g => g.section && g.units.length === 1 && path.startsWith(g.path));
    const output = local ? 'tmp/local-qa' : 'dist';
    if (!local) paths.push(path);
    const math =
      path.startsWith(root + 'algebra/') ||
      path.startsWith(root + 'geometry/') ||
      path.startsWith(subjectPath('math'));
    const reference = references.get(path);
    const lookup = reference
      ? `<a class="archive lookup-link" href="${reference.href}">${escape(reference.title)}　›</a>`
      : '';
    const canonical = site + path;
    const crumbs = [['チャットでスタディ', '/'], home, ...trail];
    const ld = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: crumbs.map(([name, link], i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name,
            item: site + link,
          })),
        },
        {
          '@type':
            kind === 'play' || kind === 'dialog'
              ? 'LearningResource'
              : 'CollectionPage',
          url: canonical,
          name: title,
          description: desc,
          inLanguage: 'ja',
          isAccessibleForFree: true,
          ...(kind === 'play'
            ? { learningResourceType: '4択クイズ', educationalLevel: '中学校' }
            : {}),
        },
      ],
    };
    const bread = trail.length
      ? `<nav class="bread" aria-label="パンくず">${crumbs
          .slice(1, -1)
          .map(([n, p]) => `<a href="${p}">${escape(n)}</a>`)
          .join('')}<span>${escape(trail.at(-1)[0])}</span></nav>`
      : '';
    fs.mkdirSync(output + path, { recursive: true });
    fs.writeFileSync(
      output + path + 'index.html',
      `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${escape(title)}｜クイズでスタディ</title><meta name="description" content="${escape(desc)}"><link rel="canonical" href="${canonical}">
<meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(desc)}"><meta property="og:url" content="${canonical}"><meta property="og:type" content="website"><meta property="og:locale" content="ja_JP"><meta property="og:site_name" content="クイズでスタディ"><meta property="og:image" content="${site}/practice/share.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.png"><link rel="stylesheet" href="${root}quiz.css?v=17"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;700;800&display=swap">
<script type="application/ld+json">${JSON.stringify(ld).replaceAll('<', '\\u003c')}</script>${kind === 'play' ? '<script defer src="/typing/ranking-config.js"></script><script defer src="/typing/item-stats.js"></script><script defer src="/typing/ranking.js?v=16"></script>' : ''}<link rel="stylesheet" href="/typing/mix.css">${single ? '' : '<script defer src="/typing/mix.js?v=4"></script>'}<script defer src="/study-metrics.js?v=2"></script><script defer src="${root}quiz.js?v=15"></script></head>
<body class="${kind}">${menu(math)}<main>${bread}${body}${lookup}</main><footer><a href="/privacy/">プライバシー</a><a href="/practice/terms/">用語一覧</a><a href="${root}">一問一答トップ</a>${math ? '' : '<a href="/typing/top/">タイプでスタディ</a>'}<a href="/practice/">練習問題</a><a href="/">チャットでスタディ</a></footer></body></html>`
    );
  }
  const subjectPath = (s) => root + 'subject/' + s + '/';
  const tabs = (active) =>
    `<nav class="tabs" aria-label="教科を選ぶ">${[['', 'すべて'], ...categories].map(([s, name]) => `<a id="${s || 'all'}" ${active === s ? 'aria-current="page"' : ''} href="${s ? subjectPath(s) : root}">${name}</a>`).join('')}</nav>`;
  const cards = (list) =>
    `<div class="games">${list
      .map((g) => {
        const [, name, desc] = visuals[g.slug];
        const count = new Set(
          g.units
            .filter((u) => g.slug !== 'history' || u.id !== 'jinbutsu')
            .flatMap((u) => u.items)
        ).size;
        return `<a class="game ${g.subject}" href="${g.path}"><span>${subjects[g.subject]}</span>${icon(g.slug)}<strong>${name}</strong><small>${count.toLocaleString('ja-JP')}問</small><p>${desc}</p></a>`;
      })
      .join('')}</div>`;
  const hero = (title, text) =>
    `<div class="hero"><h1>${escape(title)}</h1><p>${text}</p></div>`;
  const archive = `<a class="archive" href="${library}">答えを隠して覚える　暗記カードへ →</a>`;
  publish(
    root,
    '中学生の一問一答｜地理・歴史・英語・理科・数学の4択クイズ',
    '中学生の定期テスト対策に、地理・歴史・英語・理科・数学の一問一答を単元別に練習。スマホで無料の4択クイズに挑戦し、間違えた問題だけを復習できます。',
    [],
    hero(
      '中学生の一問一答',
      '4択クイズで定期テスト対策！　間違えた問題だけ、もう一度。'
    ) +
      tabs('') +
      cards(games.filter(g=>!g.section)) +
      '<h2>もっと遊べる四択クイズ</h2>' +
      categories.map(([s,n])=>{
        const extra=games.filter(g=>g.subject===s && g.section);
        return extra.length ? '<a class="archive more-games" href="'+subjectPath(s)+'#extra">'+icon(extra[0].slug,42)+'<span>'+n+'（'+extra.length+'種類）<small>'+extra.slice(0,3).map(g=>escape(g.label)).join('・')+' など</small></span> ›</a>':'';
      }).join('') +
      '<a class="archive" href="/practice/terms/">重要用語・英単語を一覧で見る　›</a>' +
      archive,
    'top'
  );
  for (const [s, n] of categories) {
    const path = subjectPath(s),
      list = games.filter((g) => g.subject === s);
    const basic=list.filter(g=>!g.section);
    const prefix=basic.length?'中学':'';
    const sections=[...new Set(list.map(g=>g.section).filter(Boolean))];
    publish(
      path,
      prefix + n + 'の一問一答｜分野から選ぶ4択クイズ',
      prefix +
        n +
        'の一問一答。' +
        list.slice(0,5).map((g) => visuals[g.slug][1]).join('、') +
        'などを収録。スマホで遊べる無料の4択クイズです。',
      [[n, path]],
      hero(n + 'の一問一答', '練習する内容を選ぼう') +
        tabs(s) +
        (s==='math'?'<div class="grades">'+[1,2,3].map(g=>'<a href="'+path+'chu'+g+'/"><b>中'+g+'</b>'+workbook.filter(c=>c.grade===g).length+'章　›</a>').join('')+'</div>':'')+
        (basic.length ? cards(basic) : '') +
        '<div id="extra">'+sections.map(section=>'<h2>'+escape(section)+'</h2>'+cards(list.filter(g=>g.section===section))).join('')+'</div>'+
        (!basic.length ? '' : s === 'math'
          ? '<a class="archive" href="/practice/math/">数学の練習問題とプリント　›</a>'
          : `<a class="archive" href="/practice/terms/#${s}">${n}の一覧で復習　›</a>`),
      'subject'
    );
  }
  for(const g of [1,2,3]){
    const path=subjectPath('math')+'chu'+g+'/';
    const chapters=workbook.filter(c=>c.grade===g);
    const title='中'+g+'数学の一問一答とチャット解説';
    publish(path,title+'｜章別の四択問題',title+'。'+chapters.map(c=>c.title).join('、')+'を章と単元で選んで復習。',[['数学',subjectPath('math')],['中'+g,path]],hero(title,'第1章から順に、学びたい単元を選ぼう')+chapterList(chapters,choices.flatMap(g=>g.workUnits??[])));
  }
  for (const { slug, subject, label, path, units, credits = "", bundles = [],workUnits=[] } of choices) {
    const trail = [
      [subjects[subject], subjectPath(subject)],
      [
        slug === 'history'
          ? '時代別'
          : slug === 'rika'
            ? '学年別'
            : visuals[slug][1],
        path,
      ],
    ];
    const [
      groupTitle = label + 'の一問一答',
      tagline,
      description,
      shortcut,
      linkLabel,
    ] = introductions[slug] || [];
    if (shortcut && !units.some((u) => u.id === shortcut))
      throw Error('Invalid quiz link: ' + slug);
    const grades = ['chu1', 'chu2', 'chu3'].filter((k) =>
      units.some((u) => u.grade === k)
    );
    const gradeName = (k) => '中' + k.at(-1);
    const gradePath = (k) => path + k + '/';
    const heading = (n, sub) =>
      `<div class="caption">${icon(slug, 64)}<div><h1>${escape(n)}</h1><p>${sub}</p></div></div>`;
    function mathCard(u) {
      const chatLabel = 'チャットに進む';
      const talk =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-8l-5 4zM7 9h10M7 13h6"/></svg>';
      const quiz =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="m7 12 3 3 7-7"/></svg>';
      const chat = u.members
        ? `<details><summary>${talk}${chatLabel}</summary><div>${u.members.map((m) => `<a href="/chat/${m.chatId}/">${escape(m.name)} ›</a>`).join('')}</div></details>`
        : `<a href="/chat/${u.chatId}/">${talk}${chatLabel}</a>`;
      return `<section class="math-unit${u.members ? ' combined' : ''}" aria-label="${escape(u.name)}"><h3>${escape(u.name)}<small>${u.items.length}問</small></h3><div class="study-actions">${chat}<a href="${u.path}">${quiz}四択クイズに進む</a></div></section>`;
    }
    const list = (items) =>
      `<div class="lessons${subject === 'math' ? ' algebra-grid' : ''}">${items.map((u) => (subject === 'math' ? mathCard(u) : tile(u.path, u.name, u.items.length + '問'))).join('')}</div>`;
    const sections = (items) =>
      [...new Set(items.map((u) => u.field))]
        .map(
          (f) =>
            (f ? '<h2>' + escape(f) + '</h2>' : '') +
            list(
              [
                ...bundles.filter((b) =>
                  items.some((u) => u.grade === b.grade)
                ),
                ...items,
              ].filter((u) => u.field === f)
            )
        )
        .join('');
    const gradeMenu = grades
      .map(
        (g) =>
          `<a id="${g}" href="${gradePath(g)}"><b>${gradeName(g)}</b>${units.filter((u) => u.grade === g).length}単元　›</a>`
      )
      .join('');
    publish(
      path,
      groupTitle + '｜' + (tagline || '単元別4択クイズ'),
      description ||
        groupTitle +
          'を' +
          units.length +
          'の範囲から選んで練習。' +
          units
            .slice(0, 3)
            .map((u) => u.name)
            .join('、') +
          'などを収録。',
      trail,
      heading(
        groupTitle,
        tagline
          ? escape(tagline) +
              (shortcut
                ? `<br><a href="${path}${shortcut}/">${escape(linkLabel)} ›</a>`
                : '')
          : grades.length
            ? '学年を選ぼう'
            : '練習する範囲を選ぼう'
      ) +
        (grades.length
          ? '<div class="grades">' +
            gradeMenu +
            '</div>' +
            list(units.filter((u) => !grades.includes(u.grade)))
          : sections(units)) + credits +
        (slug === 'genso'
          ? '<a class="archive" href="/practice/terms/genso/#remember">元素記号の覚え方を見る ›</a>'
          : '')
    );
    for (const g of grades) {
      const set = units.filter((u) => u.grade === g);
      const name = gradeName(g) + label.replace(/^中学/, '') + 'の一問一答';
      publish(
        gradePath(g),
        name + '｜単元別4択クイズ',
        subject === 'math'
          ? gradeName(g) +
              '数学の' +
              [...new Set(set.map((u) => u.field))].join('・') +
              'を' +
              set.length +
              '単元に分けて練習。各単元にチャット解説と四択40問以上を収録しています。'
          : name +
              'を' +
              set.length +
              '単元収録。' +
              set
                .slice(0, 3)
                .map((u) => u.name)
                .join('、') +
              'など、授業の範囲に合わせて復習できます。',
        [...trail, [gradeName(g), gradePath(g)]],
        heading(name, '練習する単元を選ぼう') + (subject==='math'?chapterList(workbook.filter(c=>c.slug===slug&&c.grade===Number(g.at(-1))),workUnits)+'<h2>解き方別の集中練習</h2>':'')+ sections(set)
      );
    }
    for (const unit of [...units, ...bundles,...workUnits]) {
      const { grade, parts, questions, desc, title, name, typing } = unit;
      const graded = grades.includes(grade);
      const back = graded ? gradePath(grade) : path;
      const picker = parts?.length
        ? `<label class="range">範囲<select id="range"><option value="">${unit.members ? escape(name) : '時代全体'}（${unit.items.length}問）</option>${parts.map((p, i) => `<option value="${i + 1}">${i + 1}. ${escape(p)}（${unit.items.filter((it) => Number(it.part) === i + 1).length}問）</option>`).join('')}</select></label>`
        : '';
      const related = reviewChats(slug, unit, subject);
      const explain = related.length
        ? `<details class="explore"><summary>この範囲をチャットで学ぶ</summary>${related.map((t) => `<a href="/chat/${t.id}/">${escape(t.title)}　›</a>`).join('')}</details>`
        : '';
      const siblings = (unit.work ? workUnits.filter(u=>!!u.members===!!unit.members) : unit.members ? bundles : units).filter(
        (u) => (u.grade || '') === (grade || '')
      );
      const position = siblings.indexOf(unit);
      const neighbors = [siblings[position - 1], siblings[position + 1]]
        .filter(Boolean)
        .map(
          (other) =>
            `<a class="archive lookup-link" href="${other.path}">${escape(other.name)}の一問一答 ›</a>`
        )
        .join('');
      const worksheet =
        slug === 'grammar'
          ? topics.find(
              (t) =>
                t.subject === 'english' &&
                t.slug === 'eng-' + unit.id.split('/').at(-1)
            )
          : null;
      const succession = ['tenno', 'souri'].includes(slug);
      const reignOptions = (step) => {
        const spans = [];
        for (let from = 1; from <= questions.length; from += step) {
          const to = Math.min(from + step - 1, questions.length);
          if (
            step === 5 &&
            from % 10 === 1 &&
            to - from === 4 &&
            to === questions.length
          )
            continue;
          // Keep the last five accessible even when the total ends in a single generation.
          const first = step === 5 ? Math.max(1, to - 4) : from;
          spans.push(
            `<option value="${first}-${to}">第${first}〜${to}代（${to - first + 1}問）</option>`
          );
        }
        if (unit.id === 'reverse') spans.reverse();
        return spans.join('');
      };
      const mathTopic = unit.members
        ? unit.field
        : unit.field + '「' + name + '」';
      const mathTitle = unit.work ? title+'｜四択クイズ・解説付き' :
        gradeName(grade || '') +
        '数学｜' +
        mathTopic +
        'の練習問題・四択' +
        questions.length +
        '問';
      const body = `<div class="quiz-heading">${icon(visuals[slug][0].startsWith("atlas/")?"graph":slug, 42)}<h1>${escape(title)}の一問一答</h1></div>${picker}
    <section id="setup" hidden>
      ${unit.chatId ? `<a class="learn-first" href="/chat/${unit.chatId}/">チャットで解き方を学ぶ ›</a>` : ''}<div class="greeting"><img src="/typing/art/noa-guide.webp" width="86" height="88" alt=""><span>4つの中から答えを選ぼう！</span></div>
      ${
        succession
          ? `<label class="range">出題範囲<select id="reigns"><optgroup label="10代ごとの区切り">${reignOptions(10)}</optgroup><optgroup label="5問ずつ">${reignOptions(5)}</optgroup><option value="">全範囲（第1〜${questions.length}代）</option></select></label>`
          : `${slug === 'grammar' ? '<fieldset id="levels"><legend>難易度（複数選択可）</legend><div>' + ['低い', 'ふつう', '高い'].map((name, i) => '<label><input type="checkbox" name="level" value="' + (i + 1) + '" ' + (i < 2 ? 'checked' : '') + '><span>' + name + '</span></label>').join('') + '</div><button type="button" id="allLevels">すべて選択</button></fieldset>' : ''}
      <fieldset><legend>問題数</legend><div id="counts"></div></fieldset>
      <fieldset><legend>出題順</legend><div><label><input type="radio" name="order" value="sequence" ><span>順番どおり</span></label><label><input type="radio" name="order" value="random" checked><span>ランダム</span></label></div></fieldset>`
      }
      <fieldset class="pace"><legend>解き方</legend><div><label><input type="radio" name="pace" value="continuous" checked><span>続けて問題を解く</span></label><label><input type="radio" name="pace" value="each"><span>一問ずつ解説を確認する</span></label></div></fieldset>
      <button class="primary" id="begin">スタート　▶</button><button class="secondary" id="resume" hidden></button>
    </section>
    <div id="stage" hidden></div>
    <div class="below"><a href="${back}">‹ 単元を選ぶ</a><button id="restart" hidden>設定に戻る</button>${unit.chatId ? `<a href="/chat/${unit.chatId}/">解き方を復習</a>` : !typing ? '' : `<a href="${typing}">タイピングで練習</a>`}</div>
    <details id="bank"><summary>問題と答えの一覧（全${questions.length}問）</summary>${questions.join('\n')}</details>${explain}${neighbors}${credits}${worksheet ? `<a class="archive lookup-link" href="${url(worksheet)}">${escape(worksheet.title)}の練習問題・無料プリント ›</a>` : ''}`;
      publish(
        unit.path,
        subject === 'math'
          ? mathTitle
          : title +
              'の一問一答｜' +
              subjects[subject] +
              '・4択' +
              questions.length +
              '問',
        unit.work ? desc : subject === 'math'
          ? unit.members
            ? desc + '範囲全体からも、単元を絞っても練習できます。'
            : gradeName(grade) +
              '数学の' +
              mathTopic +
              'を解答・解説付きの四択問題で練習。数字を変えた類題を5問から解いて、間違えた問題だけを復習できます。'
          : desc,
        [
          ...trail,
          ...(graded ? [[gradeName(grade), back]] : []),
          [name, unit.path],
        ],
        body,
        'play'
      );
    }
  }
  const cardsByTopic = topics.filter((t) => t.cards.length);
  const grouped = ['geography', 'history', 'science']
    .map(
      (s) =>
        '<h2>' +
        subjects[s] +
        '</h2><div class="lessons">' +
        cardsByTopic
          .filter((t) => t.subject === s)
          .map((t) => tile(url(t) + '#cards', t.title, t.cards.length + '枚'))
          .join('') +
        '</div>'
    )
    .join('');
  publish(
    library,
    '中学社会・理科の暗記カード｜単元別の一問一答',
    '中学地理・歴史・理科の重要語句を暗記カードで復習。問題を読んで、答えをタップして確認できます。',
    [['暗記カード', library]],
    hero('社会・理科の暗記カード', 'タップして答えを確認しよう') + grouped
  );
}
