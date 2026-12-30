import { extraGames, extraSlugs } from './typing-extra.mjs';
import { maniaGames } from './typing-mania.mjs';
import { atlasGames } from './typing-atlas.mjs';
import { groups } from './typing-menu.mjs';

const categories = ['geography', 'history', 'english', 'science', 'animals', 'mania'];
const norm = (s) => s.replace(/タイピング$/, '');
export const themes = {
  geography: [
    [
      '国と都道府県',
      ['kenchou', 'kokki', 'shuto', 'chizu/nihon', 'chizu/sekai'],
    ],
    [
      '町と建物',
      [
        'japan-city',
        'world-city',
        'japan-landmark',
        'world-landmark',
      ],
    ],
    ['地形と地域',extraSlugs('地形と地域')],
    ['地理ランキング',extraSlugs('ランキング')],
    ['資料の読み取り', ['graph']],
  ],
  mania: [
    ['鉄道・交通',extraSlugs('鉄道・交通')],
    ['暮らしと名字',extraSlugs('暮らし').filter(s=>!['math-symbols','pi-digits'].includes(s))],
    ['数学',['math-symbols','pi-digits']],
    ['環状線を一周', ['yamanote','meijo','osaka-loop']],
    ['新幹線の駅順', ['tokaido-shinkansen','sanyo-shinkansen','kyushu-shinkansen']],
    ['山・星・鉱物', ['high-mountains','constellations','minerals']],
    ['歴代将軍', ['tokugawa','ashikaga']],
    ['地名と名所', ['station-kanji','province-kanji','castle-kanji','country-kanji']],
    ['生き物と暮らしの漢字', ['fish-kanji','animal-kanji','plant-kanji','produce-kanji','food-kanji','body-kanji','idiom-kanji']],
  ],
  history: [['日本の歴史',['','jinbutsu','tenno','souri']],['歴史と文化',extraSlugs('歴史と文化')]],
  science: [['理科の基本',['rika','genso','atomic-order','chemical-formulas']],['自然と人体',['moons','cosmos','bones','muscles','gemstones','weather-marks']]],
  animals: [
    ['生き物の姿を当てよう',extraSlugs('生き物図鑑')],
    [
      '陸と空の生き物',
      ['dinosaur', 'mammals', 'birds', 'insect', 'reptiles', 'amphibians'],
    ],
    [
      '水の生き物',
      ['fish', 'sharks', 'marine-mammals', 'sea-life', 'deep-sea'],
    ],
  ],
};
export function catalog(games, esc) {
  const cards = new Map(
    games.map((g) => [g.href.slice(8).replace(/\/$/, ''), g])
  );
  const rendered = new Set();
  const tabs = [],
    panels = [];
  for (const [i, [name, links]] of groups.entries()) {
    const id = categories[i],
      label = name.replace('社会・', '');
    const slugs = links.map(([slug]) => slug.replace(/\/$/, ''));
    const sections = themes[id]?.slice() || [[label, slugs]];
    if (id === 'geography' && cards.has('okazaki')) {
      sections.push(['この端末限定', ['okazaki']]);
    }
    const rest = slugs.filter(
      (s) => !sections.some(([, members]) => members.includes(s))
    );
    if (rest.length) sections.push(['その他', rest]);
    tabs.push(`<a href="#${id}" aria-controls="${id}">${label}</a>`);
    function card(slug) {
      let g = cards.get(slug);
      if (slug === 'jinbutsu') return ''; // linked from history
      if (!g || rendered.has(slug)) throw Error('Invalid game ' + slug);
      rendered.add(slug);
      const atlas = atlasGames[slug];
      const game = maniaGames[slug] || extraGames[slug];
      const examples = atlas?.items
        .slice(0, 3)
        .map((x) => x.term)
        .join('・');
      const illustration = g.atlasIcon
        ? 'atlas/' + g.atlasIcon
        : 'art/' + (g.art || 'top-' + g.img);
      const keywords =
        atlas?.items.map((x) => x.term + ' ' + x.ans).join(' ') || game?.data.items.map(x=>[x.ask,x.term,x.ans].join(' ')).join(' ') || '';
      return `<li class="game-card" data-terms="${esc(label + ' ' + keywords)}">
    <a class="game-main" href="${g.href}"><img src="/typing/${illustration}.webp" width="72" height="72" alt="">
    <span class="game-text"><strong>${esc(norm(g.name))}</strong><span class="game-count">${esc(atlas?.levels ? '5段階・'+g.count : g.count)}</span><span class="game-desc">${esc(examples || g.text)}</span></span></a>
    ${g.subs.length ? `<div class="game-subs">${g.subs.map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join('')}</div>` : ''}</li>`;
    }
    panels.push(`<section id="${id}" aria-label="${label}" data-category="${id}">
    ${sections.map(([title, slugs]) => `<section class="game-section"><h2>${title}</h2><ul class="game-grid">${slugs.map(card).join('\n')}</ul></section>`).join('\n')}
   </section>`);
  }
  if (rendered.size !== cards.size) throw Error('Game missing from catalog');
  return `<div class="catalog-head"><h1>勉強タイピング</h1>
 <input id="findGame" type="search" hidden aria-label="ゲームや出題語を検索" placeholder="ゲーム名・駅名・出題語で検索"></div>
 <nav aria-label="カテゴリー" class="game-tabs">${tabs.join('')}</nav>
 <p id="gameMatches" role="status" hidden></p>
 ${panels.join('\n')}
 <script src="/typing/top/catalog.js"></script>`;
}
