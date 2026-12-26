// 全ゲーム共通。新しいゲームは教科ごとの配列に追加する。
const groups = [
  ['社会・地理', [
    ['kenchou/', '県庁所在地'], ['shuto/', '世界の首都'], ['kokki/', '国旗'],
    ['chizu/nihon/', '日本地図'], ['chizu/sekai/', '世界地図'], ['graph/', '地理グラフ'],
  ]],
  ['社会・歴史', [['', '歴史'], ['jinbutsu/', '歴史人物'], ['tenno/', '歴代天皇'], ['souri/', '歴代総理大臣']]],
  ['英語', [['eitango/', '英単語'], ['grammar/', '英文法・例文']]],
  ['理科', [['rika/', '理科の一問一答'], ['genso/', '元素記号']]],
];

export function gameMenu(path) {
  const links = groups.map(([title, games]) => {
    const items = games.map(([slug, label]) => {
      const href = '/typing/' + slug;
      const current = path === href || (['eitango/', 'grammar/'].includes(slug) && path.startsWith(href));
      return `<a href="${href}"${current ? ' aria-current="page"' : ''}>${label}</a>`;
    });
    return `<section><strong>${title}</strong><div>${items.join('')}</div></section>`;
  });
  return `<button type="button" class="game-switch" popovertarget="gameMenu">
    <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M1 1h8v8H1zM11 1h8v8h-8zM1 11h8v8H1zM11 11h8v8h-8z"/></svg>
    <span>ゲーム<span>を選ぶ</span></span>
  </button>
  <div id="gameMenu" popover aria-label="ゲームを選ぶ">
    ${links.join('\n    ')}
  </div>`;
}
