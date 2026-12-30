import { mapCities } from './geo-options.mjs';
import fs from 'node:fs';
import { themes } from '../lib/typing-catalog.mjs';
import { extraGames } from '../lib/typing-extra.mjs';
import { maniaGames } from '../lib/typing-mania.mjs';
import { atlasGames } from '../lib/typing-atlas.mjs';

// Keep the answer key stable for saved results. quiz.js shuffles the buttons on each play.
function hash(text) {
  let n = 2166136261;
  for (const ch of text) n = Math.imul(n ^ ch.codePointAt(0), 16777619);
  return (n ^ (n >>> 16)) >>> 0;
}

const readings = [
  'rare-surnames',
  'bones',
  'muscles',
  'islands',
  'shinsengumi',
];
const hints = {
  'airport-codes': '空港コードは？',
  'atomic-order': '元素記号は？',
  'chemical-formulas': 'この化学式の物質は？',
  'math-symbols': '読み方は？',
  'world-money': '通貨は？',
  'train-series': '車両形式は？',
  'era-names': 'この年に始まった元号は？',
  ogura: '下の句は？',
  'pi-digits': '円周率のこの部分は？',
  'japan-landmark': 'この建物は？',
  'world-landmark': 'この建物は？',
  'surname-rank': 'この順位の名字は？',
};

function station(slug, data, set, index) {
  const { items, mania, title } = data;
  if (mania === 'rail' || mania === 'loop') {
    const step = set.id.startsWith('reverse') ? -1 : 1;
    const prev = index - step;
    const first = mania === 'rail' && !items[prev];
    const anchor =
      items[first ? index + step : (prev + items.length) % items.length].ask;
    const direction = set.name.split('・')[0];
    return [
      title +
        '（' +
        direction +
        '）で、' +
        anchor +
        'の' +
        (first ? '一つ前' : '次') +
        'の駅は？',
      anchor,
    ];
  }
  if (!['tokyo-metro', 'meitetsu', 'nagoya-subway'].includes(slug)) return;
  if (items[index].ask === '名城線・平安通の大曽根側の隣駅')
    return [
      '名城線の駅順は？　平安通 → ？ → ナゴヤドーム前矢田',
      '平安通',
      'ナゴヤドーム前矢田',
    ];
  const line = items[index].ask.split('　')[0];
  const route = items.filter((x) => x.ask.split('　')[0] === line);
  const pos = route.indexOf(items[index]);
  if (route.length === 1) return [line + 'の駅は？'];
  const anchor = route[pos ? pos - 1 : 1].term;
  // Use the previous two stops to establish direction even on branches and loops.
  if (pos === 1 && route.length > 2)
    return [
      line + 'の駅順は？　' + anchor + ' → ？ → ' + route[2].term,
      anchor,
      route[2].term,
    ];
  const from = pos > 1 ? route[pos - 2].term + ' → ' : '';
  const to = !pos && route.length > 2 ? ' → ' + route[2].term : '';
  const seq = pos ? from + anchor + ' → ？' : '？ → ' + anchor + to;
  return [line + 'の駅順は？　' + seq, anchor, route[pos ? pos - 2 : 2]?.term];
}

function question(slug, d, set, i, esc, it) {
  const rail = ['rail', 'loop'].includes(d.mania);
  const reading =
    readings.includes(slug) || (slug.endsWith('-kanji') && !it.art);
  const value = (x) => (rail ? x.ask : reading ? x.ans : x.term);
  const correct = value(it);
  const stops = station(slug, d, set, i);
  let prompt = it.ask;
  if (stops) prompt = stops[0];
  else if (reading) prompt = '「' + it.ask + '」の読み方は？';
  else if (slug === 'world-city') prompt = '赤い点の都市は？';
  else if (slug === 'japan-city')
    prompt = it.ask.replace('のどの市？', 'で、赤い点の市は？');
  else if (hints[slug]) prompt += '　' + hints[slug];
  else if (it.ask === 'この名前は？') prompt = 'この画像に合う名前は？';
  else if (!prompt.endsWith('？')) prompt += '　当てはまるのは？';

  const seed = slug + '/' + set.id + '/' + i;
  const pool = new Set(set.items);
  const priority = (x, j) => {
    if (it.mapFile && it.ask === x.ask) return 0;
    if (stops) return 1 + Math.floor(Math.abs(j - i) / 5);
    if (reading && x.ans[0] === it.ans[0]) return 1;
    return pool.has(j) ? 2 : 3;
  };
  const candidates = d.items
    .map((x, j) => ({
      v: value(x),
      score: priority(x, j) + hash(seed + '/' + j) / 2 ** 32,
    }))
    .sort((a, b) => a.score - b.score);
  const opts = new Set([correct]);
  if (slug === 'japan-city') {
    const pref = it.ask.split('のどの市')[0];
    const cities = new Set([
      ...d.items.filter((x) => x.ask === it.ask).map(value),
      ...mapCities(pref),
    ]);
    for (const city of [...cities].sort(
      (a, b) => hash(seed + a) - hash(seed + b)
    )) {
      if (opts.size === 4) break;
      opts.add(city);
    }
    if (opts.size !== 4) throw Error('Insufficient cities for ' + pref);
  }
  if (slug === 'pi-digits') {
    for (const offset of [1, 4, 7]) {
      const at = (hash(seed) + offset) % correct.length;
      opts.add(
        correct.slice(0, at) +
          ((Number(correct[at]) + offset) % 10) +
          correct.slice(at + 1)
      );
    }
  }
  for (const { v } of candidates) {
    if (opts.size === 4) break;
    if (!stops?.includes(v)) opts.add(v);
  }
  if (opts.size !== 4 || opts.has(undefined) || !correct)
    throw Error(seed + ' options');
  const answers = [...opts],
    pos = hash(seed) % 4;
  [answers[0], answers[pos]] = [answers[pos], answers[0]];
  const media = [it.mapFile, it.art]
    .filter(Boolean)
    .map((id) => {
      const file = '/typing/atlas/' + id + '.webp';
      if (
        !fs.existsSync(
          slug === 'okazaki'
            ? 'local-typing/atlas/' + id + '.webp'
            : 'public' + file
        )
      )
        throw Error(file);
      return (
        '<img loading="lazy" src="' +
        file +
        '" alt="' +
        (id === it.mapFile ? '位置を示す地図' : '問題の画像') +
        '">'
      );
    })
    .join('');
  const note = ['japan-city', 'world-city'].includes(slug)
    ? it.ask.replace(/の(都市は|どの市)？$/, '')
    : it.art && !it.mapFile && it.note
      ? it.note
      : correct !== it.ans
        ? '読み方　' + it.ans
        : '';
  return (
    '<article data-item="' +
    esc(it.id) +
    '" data-index="' +
    pos +
    '"><h2>' +
    esc(prompt) +
    '</h2>' +
    (media ? '<div class="picture-quiz">' + media + '</div>' : '') +
    '<ol>' +
    answers.map((v) => '<li>' + esc(v) + '</li>').join('') +
    '</ol><details><summary>答え</summary><strong>' +
    esc(correct) +
    '</strong><span>' +
    esc(note) +
    '</span></details></article>'
  );
}

export function typingChoices(esc) {
  const catalog = [];
  const games = { ...maniaGames, ...extraGames, ...atlasGames };
  for (const [subject, sections] of Object.entries(themes)) {
    for (const [section, slugs] of sections)
      for (const slug of slugs) {
        if (games[slug]) catalog.push(build(slug, subject, section));
      }
  }
  catalog.push(build('okazaki', 'geography', 'この端末限定'));
  if (new Set(catalog.map((g) => g.slug)).size !== Object.keys(games).length)
    throw Error('Incomplete typing quiz catalog');
  return catalog;

  function build(slug, subject, section) {
    const local = slug === 'okazaki';
    // Read the exact ranges and source credits shipped with the keyboard version.
    const html = fs.readFileSync(
      (local ? 'local-typing' : 'public/typing') + '/' + slug + '/index.html',
      'utf8'
    );
    const d = JSON.parse(
      html.match(/<script[^>]*id="drillData"[^>]*>(.*?)<\/script>/s)[1]
    );
    const credits =
      html.match(/<section class="panel about">.*?<\/section>/s)?.[0] || '';
    const path = '/practice/qa/' + slug + '/';
    const label = d.title;
    if (new Set(d.sets.flatMap((set) => set.items)).size !== d.items.length)
      throw Error('Missing questions in ' + slug);
    const units = d.sets.map((set) => {
      const { id, name } = set;
      const title = name === label ? label : label + '・' + name;
      // Opposite directions ask different questions about the same station.
      const items = set.items.map((i) => {
        const item = d.items[i];
        return ['rail', 'loop'].includes(d.mania)
          ? { ...item, id: item.id + '-' + id.split('-')[0] }
          : item;
      });
      const questions = set.items.map((i, j) =>
        question(slug, d, set, i, esc, items[j])
      );
      return {
        id,
        name,
        title,
        items,
        questions,
        path: path + id + '/',
        typing: '/typing/' + slug + '/?set=' + id,
        desc:
          title +
          'の四択クイズ全' +
          items.length +
          '問。スマホで挑戦し、間違えた問題だけ解き直せます。',
      };
    });
    const first = d.items[0];
    const icon = games[slug].icon || first.art || first.mapFile;
    const visual = [
      'atlas/' + icon,
      label,
      first.mapFile
        ? '地図で場所を当てよう'
        : first.art
          ? '画像から名前を選ぼう'
          : section,
    ];
    return {
      slug,
      label,
      subject,
      section,
      units,
      path,
      visual,
      local,
      credits,
    };
  }
}
