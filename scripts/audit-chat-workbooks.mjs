// node --import tsx scripts/audit-chat-workbooks.mjs [path to local OCR JSONL directory]
import fs from 'node:fs';
import path from 'node:path';
import {
  topicMetas,
  eraMetas,
  chatLoaders,
} from '../src/data/generated/topic-registry.generated.ts';
const dir = process.argv[2] || '../ai-tutor2/tmp/pdf-audit';
const pages = new Map();
const clean = (s) =>
  String(s ?? '')
    .replace(/<(rt|rp)>.*?<\/\1>|<[^>]*>/g, '')
    .trim();
const plain = (s) =>
  clean(s).normalize('NFKC').replace(/\s+/g, '').toLowerCase();
for (const folder of [dir, 'tmp'])
  for (const f of fs
    .readdirSync(folder)
    .filter(
      (f) => f.endsWith('.jsonl') && (folder === dir || f.startsWith('more-'))
    )) {
    for (const line of fs
      .readFileSync(path.join(folder, f), 'utf8')
      .split('\n')
      .slice(0, -1)) {
      if (!line.trim()) continue;
      const { file, page, text } = JSON.parse(line);
      if (
        !file ||
        !page ||
        typeof text !== 'string' ||
        !fs.existsSync('data/content/' + file)
      )
        continue;
      pages.set(file + '#' + page, { file, page, text: plain(text) });
    }
  }
const grams = (s) =>
  new Set(
    Array.from(
      plain(s).matchAll(/(?=([一-龠ァ-ヶー]{2}|[a-z]{3}|[12]\d{3}年))/g),
      (m) => m[1]
    )
  );
const reports = [];
// Checked against section headings in the local OCR. Key by label so reordering
// the dialogue cannot silently attach a page to another section.
const checked = {
  'math-g1-pos-neg-meaning': [
    'math/grade1/必修テキスト1章.pdf',
    { '正の数と負の数って？': 1, 整数と反対の性質: 1, 絶対値と数の大小: 2 },
  ],
  'math-g1-lit-calc': [
    'math/grade1/ワーク2章.pdf',
    {
      項と係数: 7,
      同類項をまとめよう: 7,
      かっこのはずし方: 8,
      '文字式×数、文字式÷数': 11,
    },
  ],
  'math-g3-expansion-formulas': [
    'math/grade3/ワーク1章.pdf',
    { 乗法の公式を覚えよう: 5, '2乗の公式': 6, 和と差の積: 6 },
  ],
  'math-g3-expansion-advanced': [
    'math/grade3/ワーク1章.pdf',
    { 置き換えを使った展開: 7, 式を簡単にする: 7, 式のおきかえ: 7 },
  ],
  'math-g2-slope-intercept': [
    'math/grade2/新ワーク3章.pdf',
    { '傾きってなに？': 5, 切片とグラフのかき方: 4 },
  ],
  'eng-infinitives': [
    'english/grade2/必修テキスト3,4.pdf',
    {
      '不定詞（to + 動詞のもとの形）〜すること':
        'english/grade1/1年英語新ワーク7,8.pdf#16',
      '「〜するために」と「〜するための」': 11,
    },
  ],
  'math-g1-eq-basics': [
    'math/grade1/ワーク3章.pdf',
    {
      '方程式ってなに？': 1,
      等式の性質: 1,
      移項を覚えよう: 2,
    },
  ],
  'math-g2-eq-and-graphs': [
    'math/grade2/新ワーク3章.pdf',
    {
      'ax + by = c のグラフ': 16,
      'y = k と x = h のグラフ': 17,
      '交点＝連立方程式の解': 18,
    },
  ],
  'sci3-moon-venus-basic': [
    'science/grade3/新ワーク地学.pdf',
    {
      月の満ち欠け: 21,
      金星の見え方: 21,
      日食と月食: 23,
    },
  ],
};
const issues = [];
for (const subject of ['english', 'geography', 'history', 'math', 'science']) {
  const pool = [...pages.values()].filter((p) =>
    p.file.startsWith(subject + '/')
  );
  const index = new Map();
  for (const p of pool)
    for (const gram of grams(p.text)) {
      if (!index.has(gram)) index.set(gram, []);
      index.get(gram).push(p);
    }
  for (const t of topicMetas) {
    const era = eraMetas.find((e) => e.id === t.eraId);
    if (era.subjectId !== subject) continue;
    const chat = await chatLoaders[t.chatId]();
    const sections = [],
      images = [];
    let boards = 0,
      quizzes = 0;
    const issue = (s) => issues.push(t.id + ' ' + s);
    for (const r of chat.content) {
      if (r.type === 'date' || !sections.length)
        sections.push({
          label: clean(r.type === 'date' ? r.text : t.name),
          text: '',
          questions: [],
          tables: [],
          figures: [],
        });
      if (
        r.type === 'message' &&
        !chat.characters.some((c) => c.id === r.characterId)
      )
        issue('unknown speaker');
      if (r.type === 'quiz') {
        quizzes++;
        sections.at(-1).questions.push(clean(r.question));
        if (r.options.filter((o) => o.correct).length !== 1) issue('quiz key');
      }
      if (r.type === 'whiteboard') boards++;
      if (r.type === 'comparison') sections.at(-1).tables.push(r);
      if (r.type === 'image') {
        sections.at(-1).figures.push({ src: r.src, alt: clean(r.alt) });
        images.push(r.src);
        if (!fs.existsSync('public' + r.src) || !r.alt) issue(r.src);
      }
      sections.at(-1).text +=
        ' ' +
        [r.text, r.question, r.title, r.caption].filter(Boolean).join(' ');
    }
    if (!quizzes || chat.content.at(-1).type !== 'end') issue('incomplete');
    const hits = sections.map(({ label, text, questions, tables, figures }) => {
      const scores = new Map();
      for (const [string, weight] of [
        [t.name, 2],
        [label, 5],
        [text, 1],
      ])
        for (const g of grams(string)) {
          const list = index.get(g) || [];
          const w = weight * Math.log(1 + pool.length / (list.length + 1));
          for (const p of list) {
            const grade = p.file.match(/grade(\d)/)?.[1];
            if (grade && era.grade && +grade !== +era.grade) continue;
            scores.set(p, (scores.get(p) || 0) + w);
          }
        }
      const top = [...scores].sort((a, b) => b[1] - a[1]);
      const manual = checked[t.id];
      const selected =
        manual &&
        pages.get(
          typeof manual[1][label] === 'string'
            ? manual[1][label]
            : manual[0] + '#' + manual[1][label]
        );
      const p = selected || top[0]?.[0];
      const other = top.find(([page]) => page.file !== p?.file);
      return {
        label,
        questions,
        tables,
        figures,
        alternative: other ? other[0].file + '#' + other[0].page : '',
        checked: !!selected,
        close: !selected && !!other && other[1] >= 0.95 * top[0][1],
        ref: p ? p.file + '#' + p.page : '',
        score: Math.round(scores.get(p) || 0),
        format: [
          ...new Set(
            p?.text.match(
              /地図|写真|グラフ|図[0-9ア-ン]|表[0-9ア-ン]|年表|資料|実験|模式図|会話|例文|例題/g
            ) || []
          ),
        ].join('/'),
      };
    });
    let status = hits.length === 1 ? '単一見出し' : '候補順';
    if (hits.some((h) => !h.checked && h.score < 25)) status = '照合弱';
    else if (new Set(hits.map((h) => h.ref.split('#')[0])).size > 1)
      status = '複数資料';
    else if (
      hits.some(
        (h, i) => i && +h.ref.split('#')[1] < +hits[i - 1].ref.split('#')[1]
      )
    )
      status = 'ページ逆行';
    reports.push({
      subject,
      id: t.id,
      name: clean(t.name),
      chatId: t.chatId,
      grade: era.grade,
      hits,
      status,
      images,
      boards,
      quizzes,
    });
  }
}
if (!pages.size) throw Error('No OCR');
const out = [
  '教科\t単元ID\t単元\t順序（推定）\t画像数\t板書数\t確認問題数\tチャット見出し → OCR候補（PDF#ページ / 図表語）\t画像パス\t比較表数\t別資料と僅差の見出し数\tチャットURL',
];
for (const r of reports)
  out.push(
    [
      r.subject,
      r.id,
      r.name,
      r.status,
      r.images.length,
      r.boards,
      r.quizzes,
      r.hits
        .map((h) => h.label + ' → ' + (h.ref || '要確認') + ' ' + h.format)
        .join(' ｜ '),
      r.images.join(' '),
      r.hits.flatMap((h) => h.tables).length,
      r.hits.filter((h) => h.close).length,
      '/chat/' + r.chatId + '/',
    ].join('\t')
  );
fs.writeFileSync(
  'docs/chat-workbook-audit.tsv',
  '\uFEFF' + out.join('\n') + '\n'
);
fs.writeFileSync('tmp/chat-review.json', JSON.stringify(reports));
console.log({
  books: new Set([...pages.values()].map((p) => p.file)).size,
  pages: pages.size,
  empty: [...pages.values()].filter((p) => !p.text).length,
  topics: reports.length,
  sections: reports.flatMap((r) => r.hits).length,
  issues: issues.length,
});
const template = fs.readFileSync('scripts/chat-review.template.html', 'utf8');
fs.writeFileSync(
  'docs/chat-workbook-review.html',
  template.replace('/*REPORTS*/', () =>
    JSON.stringify(reports).replaceAll('<', '\\u003c')
  )
);
console.log(issues.slice(0, 5));
if (issues.length) process.exitCode = 1;
