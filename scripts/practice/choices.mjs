import fs from 'node:fs';
import { chart, graphItems } from '../lib/typing-graphs.mjs';

const root = '/practice/qa/';
const read = (path) => fs.readFileSync('public/typing/' + path, 'utf8');
const html = (slug) => read(slug + '/index.html');
const maps = JSON.parse(read('maps/maps.json'));
const graphById = new Map(graphItems.map((it) => [it.id, it]));
const unique = (a) => [...new Set(a)];
const norm = (s) =>
  s
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s、。・〜~?!]/g, '');
const plain = (s) => s.replace(/<rt>.*?<\/rt>|<[^>]*>/g, '').trim();

// Keep option order stable for saved progress. Use a different seed for each prompt.
function hash(s) {
  let n = 0;
  for (const c of s) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
  return n >>> 0;
}
function mapImage(it) {
  const [x, y, r] = maps[it.view].marks[it.map];
  const src = read('maps/' + it.view + '.svg');
  const mark = r
    ? `<circle cx="${x}" cy="${y}" r="${Math.max(r, 12)}" fill="#ec603d" stroke="white" stroke-width="3"/>`
    : '';
  const css = `<style>.sea{fill:#ecf7ff}.land{fill:#bfd1da;stroke:white;stroke-width:1.7}.inset-line{fill:none;stroke:#87a9b1;stroke-width:3}[data-id="${it.map}"]{fill:#ec603d;stroke:#c13914}</style>`;
  const path = root + 'maps/' + it.id + '.svg';
  if (!mark && !src.includes('data-id="' + it.map + '"')) throw Error(it.id);
  fs.writeFileSync('dist' + path, src.replace('</svg>', css + mark + '</svg>'));
  return `<img class="qa-map" loading="lazy" src="${path}" alt="地図の赤い部分に注目">`;
}
function historyUnits() {
  const drills = new Set(JSON.parse(read('drill-pages.json')));
  return JSON.parse(read('pages.json')).flatMap((url) => {
    const slug = new URL(url).pathname.split('/')[2];
    if (!slug || drills.has(url)) return [];
    const source = html(slug);
    const name = source.match(/<title>(.*?)の用語一覧/)[1];
    const decode = (s) =>
      s
        .replaceAll('&quot;', '"')
        .replaceAll('&lt;', '<')
        .replaceAll('&gt;', '>')
        .replaceAll('&amp;', '&');
    const items = [
      ...source.matchAll(
        /<li(?: data-qa-part="(\d+)")?><button type="button" class="term-question"[^>]*>(.*?)<\/button><div class="term-answer"><b>(.*?)<\/b><span>(.*?)<\/span>/g
      ),
    ].map(([, part, q, a, y]) => ({
      part,
      ask: decode(q),
      term: decode(a),
      note: decode(y),
    }));
    if (!items.length) throw Error(slug);
    const parts = JSON.parse(decode(source.match(/data-parts="([^"]*)"/)[1]));
    if (parts.length && items.some((item) => !parts[item.part - 1]))
      throw Error('歴史範囲: ' + slug);
    items.sort((a, b) => Number(a.part || 0) - Number(b.part || 0));
    return [{ id: slug, name, items, parts, typing: '/typing/' + slug + '/' }];
  });
}

function drills(slug) {
  const raw = html(slug).match(
    /<script [^>]*id="drillData"[^>]*>(.*?)<\/script>/s
  );
  const data = JSON.parse(raw[1]);
  return (data.courses || [data]).flatMap((c) =>
    c.sets.map((set) => {
      const id = data.courses ? c.grade + '/' + set.id : set.id;
      const name =
        (data.courses && set.id !== 'all' ? c.label + ' ' : '') + set.name;
      const items = set.items.map((i) => c.items[i]);
      return {
        id,
        name,
        items,
        grade: c.grade || (set.grade ? 'chu' + set.grade : ''),
        typing: set.path || '/typing/' + slug + '/',
        pool: c.items,
      };
    })
  );
}
const groups = [
  ['kenchou', '県庁所在地', 'geography'],
  ['shuto', '世界の首都', 'geography'],
  ['kokki', '国旗', 'geography'],
  ['chizu/nihon', '日本地図・都道府県', 'geography'],
  ['chizu/sekai', '世界地図・国名', 'geography'],
  ['graph', '地理グラフ', 'geography'],
  ['history', '中学歴史', 'history'],
  ['tenno', '歴代天皇', 'history'],
  ['souri', '歴代内閣総理大臣', 'history'],
  ['eitango', '中学英単語', 'english'],
  ['grammar', '中学英文法', 'english'],
  ['rika', '中学理科', 'science'],
  ['genso', '元素記号', 'science'],
];
function kind(item, slug) {
  if (slug === 'graph') {
    if (item.id.startsWith('graph-trade'))
      return item.ask.includes('品目') ? '品目' : '国';
    return item.id.split('-')[1];
  }
  if (slug === 'eitango') {
    if (item.term.includes(' ')) return '連語';
    if (/(する|いる|れる|せる|む|つ|ぶ|う|く|す|る)(、|$)/.test(item.ask))
      return '動詞';
    if (/(い|な|の)(、|$)/.test(item.ask)) return '形容詞';
  }
  if (slug === 'grammar') return item.term.slice(-1);
  if (slug === 'history' || slug === 'rika') {
    if (/誰|だれ|人物|人名/.test(item.ask)) return '人';
    if (/^[\d.]+/.test(item.term)) return '数';
    if (/^[ァ-ヶー]+$/.test(item.term)) return 'カタカナ';
    return (
      item.term.match(
        /(条約|法|時代|戦争|の乱|幕府|文化|制度|運動|事件|宗|岩|線|波|層|力|器|気体|細胞|反応|電池|前線|星|イオン)$/
      )?.[1] || ''
    );
  }
  return '';
}
export function buildChoices({ page, topics, esc, names }) {
  fs.mkdirSync('dist' + root + 'maps', { recursive: true });
  const stock = new Map();
  for (const t of topics)
    for (const [, opts, i] of t.qs) {
      const values = opts.map(plain);
      if (
        values.length === 4 &&
        values.every((v) => v && v.length < 24 && !/[<>]/.test(v))
      ) {
        stock.set(
          t.subject + ':' + norm(values[i]),
          values.filter((_, j) => j !== i)
        );
      }
    }
  const links = {};
  let total = 0,
    reused = 0;
  for (const [slug, label, subject] of groups) {
    const home = root + slug + '/';
    const units = slug === 'history' ? historyUnits() : drills(slug);
    const pool = unique(units.flatMap((u) => u.items));
    const gradeLinks = unique(
      units.map((u) => u.grade).filter((g) => /^chu[123]$/.test(g))
    )
      .map((g) => '<a href="#' + g + '">中' + g.at(-1) + ' ↓</a>')
      .join('');
    const seenGrades = new Set();
    const pictures = new Map();
    const byKind = new Map();
    const answers = new Map();
    const synonyms = new Map();
    for (const it of pool) {
      const k = kind(it, slug);
      if (!byKind.has(k)) byKind.set(k, []);
      byKind.get(k).push(it);
      const q = norm(it.ask);
      if (!answers.has(q)) answers.set(q, new Set());
      answers.get(q).add(norm(it.term));
      if (slug === 'eitango')
        for (const meaning of it.ask.split(/[、，]/).map(norm)) {
          if (!synonyms.has(meaning)) synonyms.set(meaning, new Set());
          synonyms.get(meaning).add(norm(it.term));
        }
      if (it.map) pictures.set(it.id, mapImage(it));
      if (slug === 'kokki')
        pictures.set(
          it.id,
          `<img class="qa-flag" src="/typing/flags/${it.code}.svg" loading="lazy" alt="問題の国旗">`
        );
      if (slug === 'graph') pictures.set(it.id, chart(graphById.get(it.id)));
    }
    const rows = [];
    for (const unit of units) {
      const path = home + unit.id + '/';
      const title =
        slug === 'history' || slug === 'rika'
          ? unit.name
          : label + '・' + unit.name;
      const size = unit.items.length;
      const questions = unit.items.map((it, i) => {
        const answer = it.term;
        const q =
          slug === 'genso'
            ? it.ask + 'の元素記号は？'
            : subject === 'english'
              ? '「' +
                it.ask +
                '」' +
                (it.note ? '（' + it.note + '）' : '') +
                'に合う' +
                (slug === 'grammar' ? '英文' : '英語') +
                'は？'
              : ['souri', 'tenno'].includes(slug)
                ? it.ask + 'は誰？'
                : it.ask;
        const seed = path + i + q;
        const correct = norm(answer);
        const forbidden = pictures.has(it.id)
          ? new Set([correct])
          : new Set(answers.get(norm(it.ask)));
        if (slug === 'eitango')
          for (const meaning of it.ask.split(/[、，]/).map(norm)) {
            for (const word of synonyms.get(meaning)) forbidden.add(word);
          }
        const choices = [answer];
        const add = (value) => {
          const key = norm(value);
          if (
            !key ||
            forbidden.has(key) ||
            choices.length === 4 ||
            (key.length > 1 && norm(q).includes(key))
          )
            return;
          forbidden.add(key);
          choices.push(value);
        };
        if (['history', 'rika'].includes(slug)) {
          const options = stock.get(subject + ':' + correct);
          if (options) {
            options.forEach(add);
            if (choices.length === 4) reused++;
          }
        }
        const category = kind(it, slug);
        if (slug === 'graph') {
          const extras = {
            国: [
              'ドイツ',
              'タイ',
              'カナダ',
              '台湾',
              'インドネシア',
              'ベトナム',
              'インド',
              'ブラジル',
            ],
            品目: [
              '原油',
              '衣類',
              '航空機',
              '自動車',
              '医薬品',
              '鉄鋼',
              '石炭',
              '小麦',
              '光学機器',
              '魚介類',
            ],
            sector: [
              '機械',
              '金属',
              '繊維',
              '化学',
              '食料品',
              '木材・木製品',
              '紙・パルプ',
              '窯業・土石',
            ],
          }[category];
          if (extras) {
            for (const [key] of graphById.get(it.id).parts)
              forbidden.add(norm(key));
            const start = hash(seed) % extras.length;
            for (let j = 0; j < extras.length; j++)
              add(extras[(j + start) % extras.length]);
          }
        }
        for (const source of [
          unit.items.filter((o) => kind(o, slug) === category),
          byKind.get(category),
          unit.items,
          unit.pool || pool,
        ]) {
          if (choices.length === 4) break;
          const start = hash(seed + source.length) % source.length;
          for (let j = 0; j < source.length && choices.length < 4; j++)
            add(source[(start + j) % source.length].term);
        }
        if (choices.length !== 4) throw Error(path + ': ' + q + ' ' + choices);
        // Mix high and low bits so nearby questions do not share a pattern.
        const pos = (hash(seed + answer) >>> 14) % 4;
        [choices[pos], choices[0]] = [choices[0], choices[pos]];
        total++;
        const note =
          it.note && it.note !== answer && subject !== 'english'
            ? '（' + esc(it.note) + '）'
            : '';
        // A single region at 100% cannot identify a crop on its own.
        const clue = graphById
          .get(it.id)
          ?.parts.some(([, share]) => share === 100)
          ? '<p>ヒント　' + esc(it.note) + '</p>'
          : '';
        const pic = (pictures.get(it.id) || '') + clue;
        return `<section class="q"${it.part ? ` data-part="${it.part}"` : ''} data-index="${pos}"><h3><b>問 ${i + 1}　</b>${esc(q)}</h3>${pic}<div class="opts">${choices.map((v, j) => '<button><b>' + '①②③④'[j] + '</b> ' + esc(v) + '</button>').join('')}</div><details><summary>答え</summary><strong>${'①②③④'[pos]} ${esc(answer)}</strong>${note}</details></section>`;
      });
      const desc =
        title +
        'の一問一答を4択で練習。全' +
        size +
        '問。' +
        (pictures.size
          ? '資料を見て答えを選びましょう。'
          : '「' + unit.items[0].ask + '」などを出題。') +
        'スマホで1問ずつ解き、間違えた問題だけ復習できます。';
      const name = title + 'の一問一答';
      const picker = unit.parts?.length
        ? `<label class="qa-range">範囲を選ぶ<select id="qaRange"><option value="">時代全体（${size}問）</option>${unit.parts.map((part, i) => `<option value="${i + 1}">${i + 1}. ${esc(part)}（${unit.items.filter((it) => Number(it.part) === i + 1).length}問）</option>`).join('')}</select></label>`
        : '';
      const crumb = [
        ['/', 'ホーム'],
        [root, '一問一答'],
        [home, label],
        [path, unit.name],
      ];
      page(
        path,
        name + '｜' + names[subject] + '・4択' + size + '問',
        desc,
        `<h1>${esc(name)}</h1><p class="lead">全${size}問。4つの中から答えを選ぼう。</p>${picker}
        <div class="studybar" id="questions"><h2 id="quiz">4択クイズ</h2><button id="mode" aria-pressed="false">1問ずつ解く</button></div>
        <div class="score"><output aria-live="polite"></output><button id="retry" disabled>間違いを解き直す</button><button id="reset">最初から</button></div>
        ${questions.join('\n')}
        <div id="step" hidden><button id="prev">前の問題</button><span></span><button id="next">次の問題</button></div><div id="done" hidden></div>
        <div class="actions"><a href="${home}">${label}の単元一覧</a><a href="${unit.typing}">タイピングで練習</a></div>`,
        subject,
        { title: name, cards: unit.items },
        crumb
      );
      if (/^chu[123]$/.test(unit.grade) && !seenGrades.has(unit.grade)) {
        seenGrades.add(unit.grade);
        rows.push(
          '<h2 id="' + unit.grade + '">中' + unit.grade.at(-1) + '</h2>'
        );
      }
      rows.push(
        `<a class="row ${subject}" href="${path}"><strong>${esc(unit.name)}</strong><span>${size}問　›</span></a>`
      );
    }
    (links[subject] ??= []).push(
      `<a class="row ${subject}" href="${home}"><strong>${label}の一問一答</strong><span>${units.length}単元　›</span></a>`
    );
    page(
      home,
      label + 'の一問一答｜単元別4択クイズ',
      label +
        'の一問一答を' +
        units.length +
        'の範囲から選んで無料で練習。' +
        units
          .slice(0, 3)
          .map((u) => u.name)
          .join('、') +
        'などを収録。',
      `<h1>${label}の一問一答</h1><p>練習する範囲を選んで、4択クイズに挑戦しよう。</p><div class="shortcuts">${gradeLinks}</div><div class="rows">${rows.join('')}</div>`,
      subject,
      null,
      [
        ['/', 'ホーム'],
        [root, '一問一答'],
        [home, label],
      ]
    );
  }
  console.log('4択出題数', total, '既存の選択肢を利用', reused);
  return Object.entries(links)
    .map(
      ([s, rows]) =>
        '<h3>' + names[s] + '</h3><div class="rows">' + rows.join('') + '</div>'
    )
    .join('');
}
