import { lessonQuestions } from '../src/data/lessonQuiz.ts';
// Run after npm run build with node --import tsx scripts/audit-lesson-scope.mjs
import fs from 'node:fs';
import {
  chatLoaders,
  contentLoaders,
  topicMetas,
  eraMetas,
  algebraQuizPaths,
} from '../src/data/studyRegistry.ts';
import { chatLabel } from '../src/utils/chatSeo.ts';
const out = [];
for (const t of topicMetas) {
  const c = await chatLoaders[t.chatId](),
    d = await contentLoaders[t.id]();
  const body = c.content
    .map((r) =>
      r.type === 'quiz'
        ? [
            r.question,
            r.options.find((x) => x.correct)?.text,
            r.explanation,
          ].join(' ')
        : r.type === 'end'
          ? r.points.join(' ')
          : (r.text ??
            (r.type === 'image'
              ? [r.alt, r.caption].join(' ')
              : JSON.stringify(r)))
    )
    .map(chatLabel);
  const qs = lessonQuestions(t.id, d.quiz.questions)
    .filter((q) => q.type !== 'reorder' && q.options?.length === 4)
    .map((q) => [
      q.id,
      chatLabel(q.question),
      chatLabel(q.options[q.correctIndex]),
      chatLabel(q.explanation || ''),
    ]);
  out.push({
    id: t.id,
    subject: eraMetas.find((e) => e.id === t.eraId).subjectId,
    name: t.name,
    body,
    types: c.content.map((r) => r.type),
    qs,
    link: algebraQuizPaths.get(t.id),
  });
}
const labels = {
  english: '英語',
  geography: '地理',
  history: '歴史',
  math: '数学',
  science: '理科',
};
const norm = (s) =>
  s
    .normalize('NFKC')
    .replace(/[\s・、。！？「」『』【】*（）()]+/gu, '')
    .toLowerCase();
const base = (id) => id.replace(/-unit-\d+$/, '');
const joined = out.map((l) =>
  norm(
    l.body
      .filter((_, i) => !['quiz', 'date', 'end'].includes(l.types[i]))
      .join(' ')
  )
);
const bank = new Map(out.map((l, i) => [l.id, i]));
const exact = new Map();
function mark(id, keys, text) {
  for (const key of keys.split(' ')) exact.set(id + '/' + key, text);
}
mark(
  'eng-general-verbs',
  'eng-gv-q3 eng-gv-q13 eng-gv-q24',
  '次の「一般動詞の否定文と疑問文」で扱う。移動候補'
);
mark(
  'geo1-asia-basics',
  'geo1-as1-q6 geo1-as1-q7 geo1-as1-q12 geo1-as1-q13 geo1-as1-q18',
  '「中国と韓国」の人口・産業へ移動候補'
);
mark(
  'geo1-asia-basics',
  'geo1-as1-q8 geo1-as1-q9 geo1-as1-q14 geo1-as1-q17 geo1-as1-q24 geo1-as1-q28',
  '「東南アジアの産業と暮らし」で確認する内容'
);
mark(
  'geo1-asia-basics',
  'geo1-as1-q10 geo1-as1-q26',
  '西アジアの資源・産業で扱う内容'
);
mark(
  'edo-bakufu',
  'q10 q12 q13 q14 q15 q17',
  '同じ時代だがこのチャットで用語を説明していない。補足か発展問題へ'
);
mark(
  'sci1-plant-groups',
  'sci1-pg-q29',
  '離弁花類と合弁花類の違いの説明が必要'
);
mark(
  'sci1-plant-groups-unit-2',
  'sci1-pg-q28',
  '花弁のつき方は双子葉類の回で先に説明する'
);
mark(
  'math-g3-factoring-formulas-unit-2',
  [13, 14, 15, 17, 22, 25].map((n) => 'math-g3-ff-q' + n).join(' '),
  '積と和で解く基本問題。2乗の公式の練習にはならない'
);
mark(
  'math-g3-factoring-formulas-unit-3',
  [1, 7, 20, 23, 28]
    .map((n) =>
      n === 1 ? 'math-g3-factoring-formulas-q1' : 'math-g3-ff-q' + n
    )
    .join(' '),
  '積と和で解く基本問題。置き換えやグループ化は不要'
);
mark(
  'sci1-gas-properties-unit-2',
  [11, 13, 14, 15, 33].map((n) => 'sci1-gp-q' + n).join(' '),
  '前の回で扱った気体の確認方法。復習と明示するか、確認法を再掲'
);
mark(
  'geo2-topographic-maps',
  'geo2-tm-q13',
  '5万分の1での計曲線の間隔を示す比較説明が必要'
);
mark(
  'eng-infinitives',
  'eng-inf-q24 eng-inf-q25 eng-inf-q26',
  '疑問詞＋to の文を習う回で出題。名詞的用法の導入から分離'
);
mark(
  'eng-infinitives-unit-2',
  'eng-inf-q27',
  '疑問詞＋to の練習へ。文脈を添える'
);
mark(
  'eng-infinitives',
  'eng-inf-q28 eng-inf-q30',
  'that 節の練習へ。不定詞を使わず解ける'
);
mark(
  'eng-infinitives-unit-2',
  'eng-inf-q29',
  '感情を表す形容詞＋that 節の練習へ'
);
mark('eng-infinitives', 'eng-inf-q6', '感情の原因を表す用法の説明が必要');
mark(
  'eng-infinitives-unit-2',
  'eng-inf-q8 eng-inf-q12',
  'It is … (for 人) to の単元へ'
);
mark(
  'tenpyo-culture',
  'q22',
  '飛鳥文化を問う。同じ主題が飛鳥文化のq9にあるため比較問題へ変更'
);
mark(
  'tenpyo-culture',
  'q15 q16',
  '古事記と万葉集に加え、口述者と表記法の補足が必要'
);
mark(
  'shotoku-asuka',
  'q6 q7 q11 q22',
  '蘇我氏と物部氏・仏教伝来について補足が必要'
);
mark('shotoku-asuka', 'q9', '釈迦三尊像の説明が必要');
mark('kasei-culture', 'q6 q7 q8 q12', '俳諧・川柳・狂歌の説明が必要');
mark('kasei-culture', 'q10', '浮世絵が海外に与えた影響を補足');
mark(
  'sci2-mass-conservation',
  'sci2-mcon-q13 sci2-mcon-q20',
  '法則を提唱した人物の名前は未説明。発展問題へ'
);
const special = {
  english: [
    '受動態',
    '受け身',
    '現在完了進行形',
    '仮定法',
    '比較級',
    '最上級',
    '過去分詞',
    '名詞的用法',
    '形容詞的用法',
    '副詞的用法',
    '三人称単数',
    '間接疑問文',
    '接触節',
    '関係代名詞',
    '進行形',
    '目的格',
    '所有代名詞',
    '否定文',
    '疑問文',
    '過去形',
    '命令文',
    '不定詞',
    '動名詞',
  ],
  math: [
    '素因数分解',
    '素数',
    '絶対値',
    '自然数',
    '中央値',
    '最頻値',
    '相対度数',
    '累積度数',
    '分散',
    '四分位',
    '箱ひげ図',
    '相似',
    '合同',
    '三平方',
    '円周角',
    '中心角',
    '中点連結',
    '回転移動',
    '平行移動',
    '対称移動',
    '対頂角',
    '錯角',
    '同位角',
    '外角',
    '証明',
    '比例式',
    '反比例',
    '平方完成',
    '解の公式',
    '因数分解',
    '有理化',
    '連立方程式',
    '加減法',
    '代入法',
    '変化の割合',
    '切片',
    '比例定数',
    '確率',
    '同類項',
    '分配法則',
    '有効数字',
    '誤差',
    '近似値',
    '展開図',
    '投影図',
    '標本調査',
    '正多面体',
    '垂直二等分線',
    '角の二等分線',
  ],
};
function status(i, [key, q, ans, why]) {
  const l = out[i],
    s = l.subject,
    t = norm(ans),
    original = exact.get(l.id + '/' + key);
  if (original) return ['個別確認', original];
  if (l.id === 'geo1-time-difference-unit-2' && key === 'geo1-td-q11')
    return ['説明あり', '本文で経度差を15で割る方法を扱う'];
  const concepts = special[s];
  if (concepts) {
    const text = q + ans + why;
    const missing = concepts.filter(
      (w) => text.includes(w) && !joined[i].includes(w)
    );
    if (missing.length) return ['用法・公式を確認', missing.join('・')];
    return ['機械照合のみ', '例文や数値の一致は判定に使用せず'];
  }
  if (t && joined[i].includes(t)) return ['本文に正答表記あり', ''];
  if (
    !/^[一-龠々ぁ-んァ-ヶーa-z]{2,14}$/u.test(t) ||
    !/[一-龠ァ-ヶ]|^[a-z]{3,}$/u.test(t) ||
    /ため|から|こと|ない|する|なる|[いうくすつむるたかい]$/.test(t)
  )
    return [
      '言い換え・応用等',
      '正答表記なし。数値・文章などは意味の確認が必要',
    ];
  const matches = out.flatMap((m, j) =>
    m.subject === s && joined[j].includes(t) ? [j] : []
  );
  const siblings = matches.filter((j) => base(l.id) === base(out[j].id));
  if (siblings.length)
    return ['同じ教材の別節', siblings.map((j) => out[j].name).join('、')];
  if (matches.length)
    return [
      '別単元に正答表記',
      matches
        .slice(0, 3)
        .map((j) => out[j].name)
        .join('、'),
    ];
  return ['正答用語の説明を確認', '教科内の本文に同じ表記なし'];
}
const clean = (s) =>
  s
    .replace(
      /<span class="katex" data-formula="([^"]*)">[\s\S]*?<\/math><\/span>/g,
      '$1'
    )
    .replace(/<[^>]+>/g, '')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&')
    .replaceAll('&#39;', "'")
    .replaceAll('&quot;', '"');
const pages = [];
for (const file of fs
  .readdirSync('dist/practice/qa', { recursive: true })
  .filter((x) => x.endsWith('index.html'))) {
  const html = fs.readFileSync('dist/practice/qa/' + file, 'utf8');
  const items = [
    ...html.matchAll(
      /<article ([^>]*\bdata-item="[^"]*"[^>]*)>([\s\S]*?)<\/article>/g
    ),
  ].map(([, attrs, h]) => [
    clean(attrs.match(/data-item="([^"]*)"/)[1]),
    clean(h.match(/<h2>([\s\S]*?)<\/h2>/)?.[1] ?? ''),
    clean(h.match(/<strong>([\s\S]*?)<\/strong>/)?.[1] ?? ''),
  ]);
  if (!items.length) continue;
  const url =
    '/practice/qa/' + file.replaceAll('\\', '/').replace(/index.html$/, '');
  const links = [
    ...new Set(
      Array.from(html.matchAll(/href="\/chat\/([^"/]+)\/"/g), (m) => m[1])
    ),
  ];
  const inbound = out.filter((l) => l.link === url).map((l) => l.id);
  pages.push({
    url,
    name: clean(html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] || url),
    links,
    inbound,
    items,
  });
}
for (const page of pages) {
  const ids = [...new Set([...page.links, ...page.inbound])]
    .map((id) => bank.get(id))
    .filter((i) => i !== undefined);
  const source = ids.map((i) => joined[i]).join(' ');
  const subject = out[ids[0]]?.subject;
  for (const item of page.items) {
    const [, question, answer] = item;
    if (!source) item.push('直接対応なし');
    else if (special[subject]) {
      const missing = special[subject].filter(
        (w) => (question + answer).includes(w) && !source.includes(w)
      );
      item.push(
        missing.length ? '要確認 ' + missing.join('・') : '用法・公式を照合'
      );
    } else
      item.push(
        answer && source.includes(norm(answer))
          ? '正答表記あり'
          : '表記一致なし'
      );
  }
}
const selected = out.map((l, i) => ({
  ...l,
  qs: l.qs.map((q) => [...q, ...status(i, q)]),
}));
const stats = (xs) => xs.reduce((r, k) => ((r[k] = (r[k] || 0) + 1), r), {});
for (const s of Object.keys(labels)) {
  const ls = selected.filter((l) => l.subject === s);
  console.log(
    s,
    ls.length,
    ls.flatMap((l) => l.qs).length,
    stats(ls.flatMap((l) => l.qs.map((q) => q[4])))
  );
}
console.log(
  'pages',
  pages.length,
  'slots',
  pages.flatMap((p) => p.items).length,
  'no chat',
  pages.filter((p) => !p.links.length).length,
  'multi',
  pages.filter((p) => p.links.length > 1).length,
  'math shared',
  pages.filter((p) => p.inbound.length > 1).length,
  pages.filter((p) => p.inbound.length > 1).flatMap((p) => p.inbound).length,
  'links missing',
  out.filter((l) => l.link && !pages.some((p) => p.url === l.link)).length
);

const remaining = selected.flatMap((l) =>
  l.qs.filter((q) => q[4] === '個別確認').map((q) => [l.id, q[0]])
);
if (remaining.length) throw Error(JSON.stringify(remaining));
console.log('Previously flagged pairs checked:', exact.size);
const template = fs.readFileSync('scripts/lesson-scope.html', 'utf8');
const data = JSON.stringify({ selected, pages, labels }).replaceAll(
  '<',
  '\\u003c'
);
fs.writeFileSync(
  'docs/lesson-scope.html',
  template.replace('PAYLOAD', () => data)
);
