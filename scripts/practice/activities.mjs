import fs from 'node:fs';
import { PREFS } from '../lib/prefectures.mjs';

const elements =
  '水素:H ヘリウム:He リチウム:Li ベリリウム:Be ホウ素:B 炭素:C 窒素:N 酸素:O フッ素:F ネオン:Ne ナトリウム:Na マグネシウム:Mg アルミニウム:Al ケイ素:Si リン:P 硫黄:S 塩素:Cl アルゴン:Ar カリウム:K カルシウム:Ca 鉄:Fe 銅:Cu 亜鉛:Zn 銀:Ag 金:Au 水銀:Hg 鉛:Pb バリウム:Ba'
    .split(' ')
    .map((pair) => pair.split(':'));
function pairs(rows, question) {
  return rows.map(([term, answer], i) => {
    const options = [0, 1, 3, 7].map(
      (offset) => rows[(i + offset) % rows.length][1]
    );
    return [question(term), options, 0, term + ' は ' + answer + ' です。'];
  });
}
function emblem(game) {
  return `<svg aria-hidden="true" viewBox="0 0 260 165" fill="none" stroke="#193954" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
 <ellipse cx="130" cy="148" rx="92" ry="8" fill="#163650" opacity=".09" stroke="none"/>
 <path fill="#ffcd55" d="M28 36q1 13 14 14-13 1-14 14-1-13-14-14 13-1 14-14ZM216 12q2 17 17 18-15 1-17 18-1-17-17-18 16-1 17-18Z" stroke-width="3"/>
 ${
   game
     ? `<g transform="rotate(-9 130 90)"><path fill="#fb9365" d="M55 61Q65 30 100 46H160Q195 30 205 61L224 120Q223 156 193 141L165 116H95L67 141Q37 156 36 120Z"/>
 <path fill="#fffaf1" d="M55 52Q65 21 100 37H160Q195 21 205 52L224 111Q223 147 193 132L165 107H95L67 132Q37 147 36 111Z"/>
 <path fill="#1aa598" d="M70 53h14v13h13v14H84v13H70V80H57V66h13Z"/><circle cx="170" cy="79" r="10" fill="#ffbb37"/><circle cx="190" cy="59" r="10" fill="#ff7a68"/>
 <path d="M115 68v4m30-4v4m-23 9q8 10 16 0"/></g>`
     : `<g transform="rotate(-14 100 85)"><rect x="46" y="23" width="134" height="101" rx="14" fill="#fabd42"/><path d="M61 44h40m-40 12h23"/></g>
 <g transform="rotate(9 160 80)"><rect x="86" y="35" width="135" height="101" rx="14" fill="#42bda8"/><rect x="86" y="28" width="135" height="101" rx="14" fill="#fff"/><path d="M110 52h28m-28 11h49" stroke="#a5d5e6"/><path d="M125 88v4m47-4v4m-33 9q9 10 18 0"/><path d="m173 55 7 7 15-20" stroke="#008879"/></g>`
 }
 </svg>`;
}
export function buildActivities({ page, topics, names, esc, url }) {
  const themes = [
    [
      'years',
      '歴史年号',
      'history',
      '歴史の出来事と年号を結びつけよう。',
      topics
        .filter((t) => t.subject === 'history')
        .flatMap((t) =>
          t.qs
            .filter((q) => q[1].every((v) => /^\d+年$/.test(v)))
            .map((q) => [...q.slice(0, 5), url(t)])
        ),
    ],
    [
      'elements',
      '元素記号',
      'science',
      '元素の名前から記号を答えよう。大文字と小文字にも注目。',
      pairs(elements, (n) => n + 'の元素記号は？'),
    ],
    [
      'prefectures',
      '都道府県・県庁所在地',
      'geography',
      '都道府県名から県庁所在地を思い出そう。',
      pairs(
        PREFS.map(([p, , c]) => [p, p === '東京都' ? '新宿区' : c]),
        (n) =>
          n === '東京都'
            ? '東京都庁のある区は？'
            : n +
              'の' +
              (n === '北海道' ? '道' : n.endsWith('府') ? '府' : '県') +
              '庁所在地は？'
      ),
    ],
  ];
  for (const game of [false, true]) {
    const root = game ? '/game/' : '/flashcards/';
    const label = game ? '勉強ゲーム' : '暗記カード';
    const other = game ? '/flashcards/' : '/game/';
    const units = topics.filter((t) => game || t.deck?.length);
    const groups = Object.keys(names).filter((s) =>
      units.some((t) => t.subject === s)
    );
    const count = (t) => (game ? t.qs.length : t.deck.length);
    const suffix = game ? '問' : '枚';
    const total = (list) =>
      list.reduce((n, t) => n + count(t), 0).toLocaleString('ja-JP') + suffix;
    const trail = [
      ['/', 'ホーム'],
      [root, label],
    ];
    const mainTitle = game ? '中学生の勉強ゲーム' : '中学生の暗記カード';
    const intro = game
      ? '4択クイズで腕試し。10問コースと60秒チャレンジから選べます。'
      : '答えをめくって「知ってた」「知らなかった」を選ぼう。苦手なカードは数枚あとにもう一度。';
    const home = `<section class="play-hero"><div><small>中学1〜3年　·　無料　·　登録不要</small><h1>${mainTitle}</h1><p>${intro}</p></div>${emblem(game)}</section>
 <div id="resume" hidden></div><h2>教科から選ぶ</h2><div class="subjects">${groups.map((s) => `<a class="${s}" href="${root + s}/"><b>${names[s][0]}</b><strong>${names[s]}</strong><span>${total(units.filter((t) => t.subject === s))}</span></a>`).join('')}</div>
 <h2>テーマで挑戦</h2><div class="topics">${themes.map(([id, name, s, desc, bank]) => `<a class="${s}" href="${root + id}/"><small>${names[s]}　${bank.length}${suffix}</small><strong>${name}　›</strong><p>${desc}</p></a>`).join('')}</div>
 <div class="tool-links"><a href="${other}">${game ? '暗記カードで覚える' : '勉強ゲームで試す'}　›</a><a href="/typing/">タイピングで覚える　›<small>パソコン向け</small></a></div><p>学習記録はこのブラウザに保存されます。</p>`;
    const wrap = (body) =>
      `<div id="activity" data-mode="${game ? 'game' : 'cards'}">${body}</div>`;
    page(
      root,
      mainTitle +
        (game
          ? '｜無料の4択クイズ・60秒チャレンジ'
          : '｜社会・理科・英語の無料フラッシュカード'),
      mainTitle +
        '。' +
        groups.map((s) => names[s]).join('・') +
        'の単元別教材' +
        total(units) +
        '。' +
        intro,
      wrap(home),
      null,
      null,
      trail
    );
    function course(id, title, subject, desc, list, theme = false) {
      const path = root + id + '/';
      const groups = [...new Set(list.map((t) => t.group))];
      const bank = list.map((t) => ({
        id: t.slug,
        title: t.title,
        group: t.group,
        practice: theme ? '' : url(t),
        cross: theme || t.deck?.length,
        items: game ? t.qs : t.deck,
      }));
      const examples = (
        theme
          ? bank[0].items.slice(0, 4).map((q) => [bank[0], q])
          : groups.slice(0, 5).map((g) => {
              const unit = bank.find((u) => u.group === g);
              return [unit, unit.items[0]];
            })
      )
        .map(([unit, q]) => {
          const answer = game ? q[1][q[2]] : q[1];
          const figure =
            game && q[4]
              ? '<img loading="lazy" src="/graphs/' + q[4] + '" alt="問題の図">'
              : '';
          return (
            '<article>' +
            (theme
              ? ''
              : '<a href="' +
                unit.practice +
                '">' +
                esc(unit.title) +
                'の練習問題へ ›</a>') +
            '<p>' +
            q[0] +
            '</p>' +
            figure +
            '<details><summary>答えを見る</summary><strong>' +
            answer +
            '</strong>' +
            (game ? '<p>' + q[3] + '</p>' : '') +
            '</details></article>'
          );
        })
        .join('');
      const body = `<div id="browse" class="${subject}">
 <div class="course-head"><div><small>${total(list)}　·　${game ? '4択クイズ' : 'フラッシュカード'}</small><h1>${title}</h1><p>${esc(desc)}</p></div>${emblem(game)}</div>
 <div class="setup"><div class="switch" aria-label="学習方法">${game ? '<button data-choice="ten" aria-pressed="true">10問コース</button><button data-choice="speed" aria-pressed="false">60秒チャレンジ</button>' : '<button data-choice="normal" aria-pressed="true">未学習から</button><button data-choice="random" aria-pressed="false">シャッフル</button>'}</div>
 ${game ? '' : '<label>目標 <select id="goal"><option value="10">10枚</option><option value="20">20枚</option><option value="0">すべて</option><option value="-3">3分</option><option value="-5">5分</option></select></label>'}<button class="launch" id="begin">▶　${theme ? 'スタート' : '全範囲からスタート'}</button>
 <div id="review-actions"></div><output id="message" aria-live="polite"></output></div>
 ${
   theme
     ? ''
     : `<h2>単元から選ぶ</h2><div class="jump">${groups.map((g, i) => `<a href="#group-${i}">${g}</a>`).join('')}</div>${groups
         .map(
           (g, i) =>
             `<section id="group-${i}"><div class="group-head"><h3>${g}</h3><button data-group="${g}">この範囲から出題</button></div><div class="rows">${list
               .filter((t) => t.group === g)
               .map(
                 (t) =>
                   `<button type="button" class="row" id="${t.slug}" data-unit="${t.slug}"><strong>${esc(t.title)}</strong><span>${count(t)}${suffix} ›</span><small></small></button>`
               )
               .join('')}</div></section>`
         )
         .join('')}`
 }
 <section class="sample"><h2>${title}の例題</h2>${examples}</section>
 <div class="tool-links">${id !== 'math' ? `<a href="${other + id}/">${game ? '暗記カードで覚える' : '4択クイズで確認'}　›</a>` : ''}<a href="/practice/${subject}/">${names[subject]}の練習問題　›</a></div></div>
 <div id="session" hidden></div><div id="paper-cards" aria-hidden="true"></div>`;
      page(
        path,
        title + (game ? '｜無料の4択勉強ゲーム' : '｜無料でめくって復習・印刷'),
        title + ' ' + total(list) + '。' + desc + intro,
        wrap(body),
        null,
        null,
        [...trail, [path, title]]
      );
      fs.writeFileSync('dist' + path + 'bank.json', JSON.stringify(bank));
    }
    for (const s of groups) {
      const list = units.filter((t) => t.subject === s);
      const info = {
        history: '古代から現代まで、時代別に歴史用語を復習。',
        geography: '世界の地理と日本の地方を復習。',
        science: '中1から中3の生物・化学・物理・地学から出題。',
        math: '正負の数から二次方程式、図形まで、学年や単元別に挑戦。',
        english: '英単語の意味や英文法を学年別に確認。',
      };
      course(
        s,
        '中学' + names[s] + (game ? 'クイズ' : 'の暗記カード'),
        s,
        info[s],
        list
      );
    }
    for (const [id, name, s, desc, qs] of themes)
      course(
        id,
        name + (game ? 'クイズ' : 'の暗記カード'),
        s,
        desc,
        [
          {
            slug: id,
            group: name,
            title: name,
            qs,
            deck: qs.map((q) => [q[0], q[1][q[2]]]),
          },
        ],
        true
      );
  }
}
