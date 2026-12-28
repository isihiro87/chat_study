import { climate } from './climate.mjs';
import { chart, graphItems } from '../lib/typing-graphs.mjs';
import { mathText } from './algebra-format.mjs';
import {
  experiments,
  calculations,
  conversations,
  chronology,
  causes,
  applications,
} from './applied-items.mjs';

function water() {
  const sea = graphItems.filter((it) => it.group === 'sea');
  return [
    [
      0,
      'たら類の北海道と岩手の割合を合わせると？',
      '94.1％',
      '85.5％',
      '96.4％',
      '92.1％',
      '89.8＋4.3＝94.1％。宮城は含めない。',
    ],
    [
      1,
      'こんぶ類のうち、北海道以外の割合は？',
      '3.9％',
      '2.4％',
      '1.5％',
      '98.5％',
      '青森とその他を合わせる。100−96.1＝3.9％。',
    ],
    [
      2,
      'さけ類の青森と岩手の差は何ポイント？',
      '0.5ポイント',
      '7.3ポイント',
      '0.9ポイント',
      '1.8ポイント',
      '割合の差は3.9−3.4＝0.5ポイント。',
    ],
    [
      3,
      'ほたての北海道の漁獲量は青森のおよそ何倍？',
      '500倍',
      '50倍',
      '100倍',
      '5倍',
      '99.8÷0.2＝499。およそ500倍になる。',
    ],
    [
      0,
      'たら類のうち、岩手と宮城を合わせると？',
      '6.6％',
      '2.0％',
      '10.2％',
      '7.9％',
      '岩手4.3％に宮城2.3％を加える。',
    ],
    [
      2,
      'さけ類の上位3道県で全国の何％を占める？',
      '98.2％',
      '94.8％',
      '96.6％',
      '90.9％',
      '90.9＋3.9＋3.4＝98.2％。その他の1.8％を除いた値でもある。',
    ],
    [
      1,
      'こんぶ類の全国の漁獲量を仮に1000tとすると、青森の分は？',
      '24t',
      '2.4t',
      '240t',
      '39t',
      '1000×0.024＝24t。2.4％は小数で0.024。',
    ],
    [
      3,
      'ほたての全国の漁獲量を仮に5万tとすると、北海道以外の分は？',
      '100t',
      '10t',
      '1000t',
      '49900t',
      '北海道以外は0.2％。50000×0.002＝100t。',
    ],
  ].map(([i, q, ...values]) => [sea[i].year + '年・' + q, ...values, sea[i]]);
}

export function supplement(games, esc) {
  const unit = (slug, id) => {
    const u = games.find((g) => g.slug === slug).units.find((u) => u.id === id);
    if (!u) throw Error(slug + '/' + id);
    return u;
  };
  function rowsFor(key, rows, kind = '') {
    return rows.map(([q, a, b, c, d, note, figure], i) => {
      const id = 'applied-' + key + '-' + (i + 1);
      const vals = [a, b, c, d];
      if (!q || !note || vals.some((v) => !v) || new Set(vals).size !== 4)
        throw Error(id + ' ' + q + ' ' + vals);
      const format = kind === 'math' ? (s) => mathText(s, esc) : esc;
      const index = (i * 3 + key.length + Math.floor(i / 4)) % 4;
      [vals[index], vals[0]] = [vals[0], vals[index]];
      const level =
        kind === 'grammar'
          ? ' data-level="' + (Math.floor(i / 6) + 1) + '"'
          : '';
      const html =
        '<article data-item="' +
        id +
        '"' +
        level +
        ' data-index="' +
        index +
        '"><h2>' +
        format(q) +
        '</h2>' +
        (figure ? (figure.weather ?? chart(figure)) : '') +
        '<ol>' +
        vals.map((v) => '<li>' + format(v) + '</li>').join('') +
        '</ol><details><summary>答え</summary><strong>' +
        format(a) +
        '</strong><span>' +
        format(note) +
        '</span></details></article>';
      return { id, html, figure };
    });
  }
  function append(u, rows, part) {
    for (const { id, html } of rows) {
      u.items.push(part ? { key: id, part } : { id });
      u.questions.push(
        part
          ? html.replace('<article ', '<article data-part="' + part + '" ')
          : html
      );
    }
    u.desc = u.desc.replace(/全\d+問/, '全' + u.items.length + '問');
  }
  function lesson(slug, id, name, rows, grade = '', chats = []) {
    const game = games.find((g) => g.slug === slug);
    const u = {
      id,
      grade,
      name,
      field: slug === 'rika' ? '実験・計算' : '',
      title: name,
      items: [],
      questions: [],
      path: game.path + id + '/',
      chats,
      desc:
        name +
        'の四択クイズ。全' +
        rows.length +
        '問。解説付きで練習。間違えた問題だけを解き直せます。',
    };
    append(u, rows);
    const before = game.units.findIndex((v) =>
      slug === 'graph'
        ? v.id === 'all'
        : grade &&
          v.grade === grade &&
          (v.id.endsWith('/all') || v.id.endsWith('-mix'))
    );
    game.units.splice(before < 0 ? game.units.length : before, 0, u);
  }
  const climateRows = rowsFor('climate', climate());
  lesson(
    'graph',
    'climate',
    '地理グラフ・気温と降水量の読み取り',
    climateRows,
    '',
    ['geo1-climate-zones', 'geo2-climate']
  );
  for (const id of ['bar', 'all']) append(unit('graph', id), climateRows);
  const fish = rowsFor('fish', water());
  for (const id of ['sea', 'all', 'pie', 'bar'])
    append(
      unit('graph', id),
      fish.filter((r) =>
        id === 'pie' ? r.figure.pie : id === 'bar' ? !r.figure.pie : true
      )
    );
  lesson(
    'history',
    'timeline',
    '歴史の並べ替え・出来事の順序',
    rowsFor('timeline', chronology)
  );
  lesson(
    'history',
    'causes',
    '歴史の原因と結果・政策の目的',
    rowsFor('causes', causes)
  );
  const links = [
    [
      ['sci1-observation', 'sci1-state-change', 'sci1-light'],
      [
        'sci1-substance-properties',
        'sci1-solution-properties',
        'sci1-sound',
        'sci1-force',
      ],
    ],
    [
      [
        'sci2-plant-photo',
        'sci2-mass-conservation',
        'sci2-electromagnetic-induction',
      ],
      ['sci2-ohms-law', 'sci2-electric-energy', 'sci2-humidity-dewpoint'],
    ],
    [
      [
        'sci3-electrolyte-electrolysis',
        'sci3-neutralization',
        'sci3-cell-division',
      ],
      ['sci3-object-motion', 'sci3-energy-work', 'sci3-water-pressure'],
    ],
  ];
  for (let g = 1; g <= 3; g++) {
    const grade = 'chu' + g;
    for (const [idx, [key, name, items]] of [
      ['experiment', '実験・観察の考察', experiments[g - 1]],
      ['calculation', '理科の計算問題', calculations(g)],
    ].entries()) {
      const id = 'sci' + g + '-' + key;
      const rows = rowsFor(id, items);
      lesson(
        'rika',
        id,
        '中' + g + '・' + name,
        rows,
        grade,
        links[g - 1][idx]
      );
      for (const mix of [g + '-mix', 'all']) append(unit('rika', mix), rows);
    }
    const dialog = rowsFor(
      grade + '-dialogue',
      conversations[g - 1],
      'grammar'
    );
    lesson(
      'grammar',
      grade + '/dialogue',
      '中' + g + '英語・会話文の穴埋めと応答',
      dialog,
      grade
    );
    append(unit('grammar', grade + '/all'), dialog);
  }
  const geometry = games.find((g) => g.slug === 'geometry');
  for (const [key, items] of Object.entries(applications())) {
    const u = geometry.units.find((u) => u.id.endsWith('/' + key));
    const bundle = geometry.bundles.find((b) => b.members.includes(u));
    const rows = rowsFor(key, items, 'math');
    u.items.push(...rows.map((r) => r.id));
    u.questions.push(...rows.map((r) => r.html));

    append(bundle, rows, bundle.members.indexOf(u) + 1);
  }
}
