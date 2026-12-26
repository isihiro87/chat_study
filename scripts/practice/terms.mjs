import fs from 'node:fs';

const remember = `<aside id="remember"><h2>元素記号の覚え方</h2>
<p>まずは原子番号1〜20を、周期表の行に合わせて区切ろう。最後の2つは第4周期の始まりです。</p>
<ol><li>1〜2　H・He</li><li>3〜10　Li・Be・B・C・N・O・F・Ne</li><li>11〜18　Na・Mg・Al・Si・P・S・Cl・Ar</li><li>19〜20　K・Ca</li></ol>
<p>記号の1文字目は大文字、2文字目は小文字です。炭素の C とカルシウムの Ca、窒素の N とナトリウムの Na をペアで書いてみよう。</p>
<a href="/practice/qa/genso/first/">原子番号1〜20のクイズで確認 ›</a>　<a href="/typing/genso/">タイピングで練習 ›</a></aside>`;
const root = '/practice/terms/';
const trail = [
  ['/', 'ホーム'],
  ['/practice/', '練習問題'],
  [root, '用語一覧'],
];

// One searchable reference per subject or school year. Unit links target
// sections in the same document, including when several quizzes overlap.
export function buildTerms({ choices, page, esc, names }) {
  const links = new Map();
  const index = new Map();
  const group = (slug) => choices.find((g) => g.slug === slug);
  for (const ext of ['css', 'js'])
    fs.copyFileSync(
      new URL('terms.' + ext, import.meta.url),
      'dist/practice/terms.' + ext
    );
  function add(subject, href, title, note) {
    if (!index.has(subject)) index.set(subject, []);
    index
      .get(subject)
      .push(
        `<a href="${href}"><strong>${esc(title)}　›</strong><small>${esc(note)}</small></a>`
      );
  }
  function book(slug, key, title, subtitle, units, grade = '') {
    const g = group(slug);
    const path = root + key + '/';
    const link = { href: path, title };
    links.set(g.path + (grade ? grade + '/' : ''), link);
    const ordered = ['souri', 'tenno'].includes(slug);
    const english = g.subject === 'english';
    const toc = [];
    const rows = units
      .map((unit) => {
        const anchor = 'unit-' + unit.id.replaceAll('/', '-');
        const href = path + '#' + anchor;
        links.set(unit.path, { href, title });
        const name =
          units.length === 1
            ? subtitle
            : unit.name.replace(/^中[123][・ ]/, '');
        toc.push(`<a href="#${anchor}">${esc(name)}</a>`);
        const details = unit.items
          .map((it) => {
            const prompt =
              slug === 'kenchou' ? it.ask.split('の')[0] : it.country || it.ask;
            const note =
              slug === 'history'
                ? it.note
                : english
                  ? ''
                  : slug === 'rika'
                    ? it.ans
                    : ['kenchou', 'souri', 'tenno'].includes(slug)
                      ? [it.ans, it.note].filter(Boolean).join(' ・ ')
                      : it.note;
            const flag =
              slug === 'shuto'
                ? `<img loading="lazy" width="32" height="22" src="/typing/flags/${it.code}.svg" alt="${esc(it.country)}の国旗"> `
                : '';
            const term = `<strong>${esc(it.term)}</strong>`;
            const clue = `<span>${flag}${esc(prompt)}</span>`;
            const hint =
              note && note !== it.term ? `<small>${esc(note)}</small>` : '';
            return `<li>${english || ['history', 'rika'].includes(slug) ? term + hint + clue : clue + term + hint}</li>`;
          })
          .join('');
        return `<section id="${anchor}"><h2>${esc(name)}</h2><a class="check-unit" href="${unit.path}">${esc(unit.name)}の一問一答（${unit.items.length}問） ›</a><ul>${details}</ul><a href="#lookup">一覧の先頭へ ↑</a></section>`;
      })
      .join('');
    if (!rows) throw Error(path);
    const total = units.reduce((n, u) => n + u.items.length, 0);
    const description = `${title}。${subtitle}を${total}件収録。キーワードで絞り込み、${units.length > 1 ? '単元ごとに' : ''}4択の一問一答で確認できます。`;
    const related =
      slug === 'history'
        ? '<a href="/typing/jinbutsu/">歴史人物一覧と読み方 ›</a>'
        : slug === 'shuto'
          ? '<a href="/practice/qa/kokki/">国旗クイズ ›</a>'
          : slug === 'kenchou'
            ? '<a href="/practice/qa/kenchou/diff/">県名と違う県庁所在地のクイズ ›</a>'
            : ordered
              ? `<a href="${g.path}reverse/">今からさかのぼるクイズ ›</a>`
              : '';
    page(
      path,
      title +
        '｜' +
        (slug === 'genso' ? '元素記号の覚え方と原子番号1〜118' : subtitle),
      description,
      `<div class="reference"><h1>${esc(title)}</h1><p>${esc(subtitle)}（全${total}件）</p>${related}${slug === 'genso' ? remember : ''}
       <div id="lookup"><label hidden>一覧を絞り込む<input type="search" placeholder="キーワードを入力"></label><output aria-live="polite"></output></div>
       ${units.length > 1 ? `<nav aria-label="単元の目次">${toc.join('')}</nav>` : ''}
       ${rows}<a href="${root}">ほかの用語一覧を見る ›</a></div>`,
      null,
      null,
      [...trail, [path, title]]
    );
    add(g.subject, path, title, subtitle);
  }
  book(
    'history',
    'history',
    '中学歴史の重要用語一覧',
    '時代別のキーワードと読み方',
    group('history').units.filter((u) => u.id !== 'jinbutsu')
  );
  add(
    'history',
    '/typing/jinbutsu/',
    '中学歴史の人物一覧',
    '読み方と主なできごと'
  );
  for (const [slug, title, subtitle] of [
    ['tenno', '歴代天皇一覧', '歴代順の名前と読み方'],
    ['souri', '歴代内閣総理大臣一覧', '歴代順の名前・読み方・就任年'],
    ['kenchou', '都道府県と県庁所在地一覧', '県庁所在地の読み方と地方区分'],
    ['shuto', '世界の国旗と首都一覧', '国名・国旗・首都の組み合わせ'],
    ['genso', '元素記号一覧', '原子番号順の元素名と記号'],
  ]) {
    const g = group(slug);
    book(slug, slug, title, subtitle, [
      g.units.find((u) => ['all', 'forward'].includes(u.id)),
    ]);
    for (const u of g.units) links.set(u.path, links.get(g.path));
  }
  links.set(group('kokki').path, links.get(group('shuto').path));
  for (const u of group('kokki').units)
    links.set(u.path, links.get(group('shuto').path));
  for (const [slug, label, subtitle] of [
    ['rika', '理科の重要用語一覧', '単元別の重要語句と読み方'],
    ['eitango', '英単語一覧', '単元別の英単語と日本語の意味'],
    ['grammar', '英文法の例文一覧', '文法別の英文と日本語訳'],
  ])
    for (const grade of ['chu1', 'chu2', 'chu3']) {
      const units = group(slug).units.filter(
        (u) => u.grade === grade && !/(?:^|\/)all$|-mix$/.test(u.id)
      );
      book(
        slug,
        slug + '/' + grade,
        '中' + grade.at(-1) + label,
        subtitle,
        units,
        grade
      );
    }
  page(
    root,
    '中学生の用語一覧｜歴史・地理・理科・英語の重要語句',
    '歴史人物や時代別の用語、県庁所在地、世界の首都、理科の重要語句、英単語と英文法の例文を一覧で検索。覚えたら単元別の一問一答で復習できます。',
    `<div class="reference"><h1>中学生の用語一覧</h1><p>教科と範囲を選んで、覚えたい言葉を探そう。</p>${[...index].map(([s, cards]) => `<section id="${s}"><h2>${names[s]}</h2><div class="shelf">${cards.join('')}</div><a href="/practice/qa/subject/${s}/">${names[s]}の一問一答 ›</a></section>`).join('')}</div>`,
    null,
    null,
    trail
  );
  return links;
}
