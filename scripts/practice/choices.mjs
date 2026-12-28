import { readFileSync } from 'node:fs';
const reviewedItems = JSON.parse(
  readFileSync(new URL('./reviewed-items.json', import.meta.url), 'utf8')
);
const clozeItems = JSON.parse(
  readFileSync(new URL('./grammar-cloze.json', import.meta.url), 'utf8')
);
import {
  distractors,
  questionFor,
  relatedTerms,
  pairedAnswer,
} from './distractors.mjs';
import { seatQuiz, capitalWrong } from './geo-options.mjs';
import { PREFS } from '../lib/prefectures.mjs';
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
    const name =
      slug === 'jinbutsu'
        ? '歴史人物'
        : source.match(/<title>(.*?)の用語一覧/)[1];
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
        field: set.field,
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
function graphCategory(item) {
  if (item.id.startsWith('graph-trade'))
    return item.ask.includes('品目') ? '品目' : '国';
  return item.id.split('-')[1];
}
export function buildChoices({ topics, esc }) {
  // Mixed units reuse items. Each editorial correction must apply at least once.
  const unusedReviews = new Set(
    Object.values(reviewedItems).flatMap(Object.values)
  );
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
  const catalog = [];
  let total = 0,
    reused = 0;
  for (const [slug, label, subject] of groups) {
    const home = root + slug + '/';
    const units = slug === 'history' ? historyUnits() : drills(slug);
    const pool = unique(units.flatMap((u) => u.items));

    const pictures = new Map();

    const answers = new Map();
    for (const it of pool) {
      const q = norm(it.ask);
      if (!answers.has(q)) answers.set(q, new Set());
      answers.get(q).add(norm(it.term));
      if (it.map) pictures.set(it.id, mapImage(it));
      if (slug === 'kokki')
        pictures.set(
          it.id,
          `<img class="qa-flag" src="/typing/flags/${it.code}.svg" loading="lazy" alt="問題の国旗">`
        );
      if (slug === 'graph') pictures.set(it.id, chart(graphById.get(it.id)));
    }

    for (const unit of units) {
      const path = home + unit.id + '/';
      const title =
        slug === 'grammar' && !unit.id.endsWith('/all')
          ? unit.name.replace(/^(中[123]) /, '$1英語・')
          : slug === 'history' || slug === 'rika'
            ? unit.name
            : label + '・' + unit.name;
      const size = unit.items.length;
      const questions = unit.items.map((it, i) => {
        const seat =
          slug === 'kenchou'
            ? seatQuiz(PREFS[Number(it.id.slice(1)) - 1][0])
            : null;
        const gap =
          slug === 'grammar' && Number(it.level) < 3
            ? clozeItems[
                it.id.replace(/^sentence-/, '').replace(/-\d+$/, '') +
                  '|' +
                  it.term
              ]
            : null;
        const review = reviewedItems[slug]?.[it.id || it.ask];
        if (review) unusedReviews.delete(review);
        const sourceAnswer = gap
          ? gap[0]
          : seat?.answer || pairedAnswer(it, slug) || it.term;
        if (review && review.answer !== sourceAnswer)
          throw Error('Review outdated: ' + it.id);
        const answer = review?.replacement || sourceAnswer;
        const masked =
          gap &&
          it.term.replace(new RegExp('\\b' + answer + '\\b'), '（　　　）');
        if (
          gap &&
          (masked === it.term ||
            masked.replace('（　　　）', answer) !== it.term)
        )
          throw Error('穴埋め ' + it.id);
        const q =
          review?.question ||
          (gap
            ? '「' +
              questionFor(it, slug) +
              '」に合うように空欄を埋めよう。' +
              masked
            : seat
              ? seat.question
              : slug === 'genso'
                ? it.ask + 'の元素記号は？'
                : subject === 'english'
                  ? '「' +
                    questionFor(it, slug) +
                    '」' +
                    (it.note ? '（' + it.note + '）' : '') +
                    'に合う' +
                    (slug === 'grammar' ? '英文' : '英語') +
                    'は？'
                  : ['souri', 'tenno'].includes(slug)
                    ? it.ask + 'は誰？'
                    : questionFor(it, slug));
        const seed = path + i + q;
        const correct = norm(answer);
        const forbidden = pictures.has(it.id)
          ? new Set([correct])
          : new Set(answers.get(norm(it.ask)));
        const curated =
          review?.wrong ||
          gap?.slice(1) ||
          seat?.wrong ||
          distractors(it, slug, pool) ||
          (slug === 'shuto' ? capitalWrong(it, pool) : null);
        if (
          curated &&
          (curated.length !== 3 || new Set([answer, ...curated]).size !== 4)
        )
          throw Error('選択肢 ' + q);
        const choices = [answer, ...(curated || [])];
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
          if (!curated && options) {
            options.forEach(add);
            if (choices.length === 4) reused++;
          }
        }
        if (['history', 'rika'].includes(slug)) {
          relatedTerms(slug, answer).forEach(add);
          if (choices.length < 4)
            throw Error('選択肢不足 ' + slug + ' ' + q + ' ' + answer);
        }
        if (slug === 'graph' && !curated) {
          const category = graphCategory(it);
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
            for (const [key] of graphById.get(it.id).parts) {
              forbidden.add(norm(key));
              if (key === '原油・粗油') forbidden.add(norm('原油'));
              if (key === 'EU')
                ['ドイツ', 'フランス', 'イタリア'].forEach((country) =>
                  forbidden.add(norm(country))
                );
            }
            const start = hash(seed) % extras.length;
            for (let j = 0; j < extras.length; j++)
              add(extras[(j + start) % extras.length]);
          }
          const source = pool.filter((o) => graphCategory(o) === category);
          const offset = hash(seed) % source.length;
          for (let j = 0; j < source.length && choices.length < 4; j++)
            add(source[(offset + j) % source.length].term);
        }
        if (choices.length !== 4) throw Error(path + ': ' + q + ' ' + choices);
        // Mix high and low bits so nearby questions do not share a pattern.
        // 県名＋市・国内都市の位置も固定しない。
        if (curated)
          for (let j = 3; j > 1; j--) {
            const swap = 1 + (hash(seed + '-' + j) % j);
            [choices[j], choices[swap]] = [choices[swap], choices[j]];
          }
        const pos = (hash(seed + answer) >>> 14) % 4;
        [choices[pos], choices[0]] = [choices[0], choices[pos]];
        total++;
        const note = review?.replacement
          ? ''
          : gap
            ? esc(it.term)
            : seat
              ? esc(seat.note)
              : it.note && it.note !== answer && subject !== 'english'
                ? '（' + esc(it.note) + '）'
                : '';
        // A single region at 100% cannot identify a crop on its own.
        const clue = graphById
          .get(it.id)
          ?.parts.some(([, share]) => share === 100)
          ? '<p>ヒント　' + esc(it.note) + '</p>'
          : '';
        const pic = (pictures.get(it.id) || '') + clue;
        return `<article data-item="${esc(it.id || it.ask)}"${it.part ? ` data-part="${it.part}"` : ''}${slug === 'grammar' ? ` data-level="${it.level}"` : ''}${['tenno', 'souri'].includes(slug) ? ` data-reign="${Number(it.id.split('-').at(-1))}"` : ''} data-index="${pos}"><h2>${esc(q)}</h2>${pic}<ol>${choices.map((v) => '<li>' + esc(v) + '</li>').join('')}</ol><details><summary>答え</summary><strong>${esc(answer)}</strong><span>${note}</span></details></article>`;
      });
      const desc =
        title +
        'の一問一答を4択で練習。全' +
        size +
        '問。' +
        (pictures.size
          ? '資料を見て答えを選びましょう。'
          : '出題例は「' +
            unit.items[0].ask.replace(/^「(.*?)」/, '『$1』') +
            '」です。') +
        'スマホで1問ずつ解き、間違えた問題だけ復習できます。';
      Object.assign(unit, { path, title, questions, desc });
    }
    catalog.push({ slug, label, subject, path: home, units });
  }
  if (unusedReviews.size)
    throw Error(
      '出題元が見つからない修正: ' + JSON.stringify([...unusedReviews])
    );
  console.log('4択出題数', total, '既存の選択肢を利用', reused);
  // IDs track cumulative mastery. Correct indices recover previously saved quizzes.
  writeMix(catalog, 'dist/typing/mix-catalog');
  return catalog;
}
export function writeMix(catalog, mixDir) {
  fs.mkdirSync(mixDir, { recursive: true });
  for (const { slug, units } of catalog) {
    const sets = units.flatMap((u) => {
      if (u.id === 'all' || u.id.endsWith('/all') || /^\d-mix$/.test(u.id))
        return [];
      const names = u.parts?.length ? u.parts : [u.name];
      return names
        .map((name, i) => {
          const part = u.parts?.length ? String(i + 1) : '';
          const items = u.items.filter((it) => !part || it.part === part);
          const unit = u.id + (part ? ':' + part : '');
          return {
            unit,
            name: part ? u.name + '・' + name : name,
            path: u.path,
            ids: items.map((it) => it.id || it.ask),
            correct: u.questions
              .filter((_, j) => !part || u.items[j].part === part)
              .map((html) => html.match(/data-index="(\d)"/)[1])
              .join(''),
          };
        })
        .filter((s) => s.ids.length);
    });
    fs.writeFileSync(
      mixDir + '/' + slug.replace('/', '-') + '.json',
      JSON.stringify(sets)
    );
  }
}
