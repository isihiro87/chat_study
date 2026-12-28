import type { QuizQuestion } from './types';

// Keep wider questions available to the multi-topic review. IDs like q10 are local to each topic.
const reviewOnly: Record<string, string[]> = {
  'eng-infinitives': [
    'eng-inf-q6',
    'eng-inf-q9',
    'eng-inf-q24',
    'eng-inf-q25',
    'eng-inf-q26',
    'eng-inf-q28',
    'eng-inf-q30',
  ],
  'eng-infinitives-unit-2': [
    'eng-inf-q7',
    'eng-inf-q8',
    'eng-inf-q12',
    'eng-inf-q27',
    'eng-inf-q29',
  ],
  'geo1-asia-basics': [
    6, 7, 8, 9, 10, 12, 13, 14, 16, 17, 18, 21, 24, 26, 28,
  ].map((n) => 'geo1-as1-q' + n),
  'geo2-topographic-maps': ['geo2-tm-q12', 'geo2-tm-q13'],
  'edo-bakufu': ['q10', 'q12', 'q13', 'q14', 'q15', 'q17'],
  'shotoku-asuka': ['q6', 'q7', 'q9', 'q11', 'q14', 'q22', 'q23', 'q25'],
  'tenpyo-culture': ['q15', 'q16', 'q22', 'q27'],
  'kasei-culture': ['q6', 'q7', 'q8', 'q10', 'q12', 'q14', 'q15', 'q16'],
  'sci1-plant-groups': ['sci1-pg-q29'],
  'sci1-plant-groups-unit-2': ['sci1-pg-q28'],
  'sci2-mass-conservation': ['sci2-mcon-q13', 'sci2-mcon-q20'],
};

type Check = [string, [string, string, string, string], number, string];
const checks: Record<string, Check[]> = {
  'eng-general-verbs': [
    [
      '「私はテニスをします。」に合う文は？',
      [
        'I am play tennis.',
        'I play tennis.',
        'I plays tennis.',
        'I playing tennis.',
      ],
      1,
      '「〜する」は一般動詞で表すよ。主語が I なので play を使う。',
    ],
    [
      'She (　) TV after dinner.（彼女は夕食後にテレビを見ます。）',
      ['watch', 'watchs', 'watches', 'watching'],
      2,
      '主語は She。watch は ch で終わるので es をつけて watches。',
    ],
    [
      'He (　) English every day.（彼は毎日英語を勉強します。）',
      ['studies', 'studys', 'study', 'is study'],
      0,
      '主語が He で、study は子音字＋y で終わるから studies。',
    ],
  ],
  'eng-infinitives': [
    [
      'I want (　) soccer.（私はサッカーをしたいです。）',
      ['play', 'to playing', 'to play', 'to plays'],
      2,
      'want to の後ろは動詞の原形。to play で「すること」だよ。',
    ],
    [
      '「私は本を読むことが好きです。」に合う文は？',
      [
        'I like read books.',
        'I like to read books.',
        'I like to reads books.',
        'I like to reading books.',
      ],
      1,
      'like to read は「読むことが好き」という意味。',
    ],
    [
      'My sister wants to sing. の to sing の意味は？',
      ['歌ったこと', '歌うための', '歌いながら', '歌うこと'],
      3,
      'wants の目的語で、何をしたいかを表すよ。',
    ],
  ],
  'eng-infinitives-unit-2': [
    [
      'I went to the park to run. の to run は何を表す？',
      ['公園に行った目的', '公園の特徴', '走った時刻', '走った回数'],
      0,
      '何のために公園に行ったのかを説明しているね。',
    ],
    [
      'I have a book to read. の to read が説明している語は？',
      ['I', 'have', 'book', 'a'],
      2,
      'a book to read で「読むための本」。名詞の後ろから説明するよ。',
    ],
  ],
  'math-g3-factoring-formulas-unit-3': [
    [
      '$(x+1)^2+7(x+1)+12$ で $M=x+1$ とおくと？',
      ['$M^2+7M+13$', '$M^2+7M+12$', '$M^2+7x+12$', '$M^2+8M+12$'],
      1,
      '同じかたまりをすべて $M$ に置き換える。',
    ],
    [
      '$(x-1)^2+5(x-1)+6$ を因数分解すると？',
      ['$(x+2)(x+3)$', '$(x+3)(x+4)$', '$(x-1)(x-2)$', '$(x+1)(x+2)$'],
      3,
      '$M=x-1$ とおくと $(M+2)(M+3)$。元に戻して $(x+1)(x+2)$。',
    ],
    [
      '式 $ab+ac+2b+2c$ を因数分解すると？',
      ['$(a+2)(b+c)$', '$(a-2)(b+c)$', '$(a+b)(c+2)$', '$(a+c)(b+2)$'],
      0,
      '$a(b+c)+2(b+c)$ とまとめて、共通因数 $b+c$ をくくり出す。',
    ],
  ],
  'geo1-asia-basics': [
    [
      '夏のアジアに湿った風が吹くのは、主にどこから風が来るため？',
      ['大陸の内陸部', '海', '高原', '砂漠'],
      1,
      '夏の季節風は海から大陸に向かい、水蒸気を運ぶ。',
    ],
    [
      '黄河・長江・メコン川に共通する特徴は？',
      [
        'すべてインド洋に注ぐ',
        '同じ国だけを流れる',
        'アジアの高地に水源がある',
        '赤道を横切る',
      ],
      2,
      'ヒマラヤ山脈やチベット高原などの高地はアジアの大河の水源だよ。',
    ],
  ],
  'sci1-plant-groups-unit-2': [
    [
      'コケ植物が水を吸収するのはどこ？',
      ['仮根だけ', '体の表面全体', '根毛だけ', '胞子のうだけ'],
      1,
      '仮根は体を固定し、水は体の表面全体から吸収する。',
    ],
  ],
  'sci2-mass-conservation': [
    [
      '密閉した容器で化学変化が起きた。変化の前後で変わらないものは？',
      ['気体の体積', '物質の種類', '物質全体の質量', '容器の中の温度'],
      2,
      '原子の組み合わせが変わっても、原子の種類と数は変わらない。',
    ],
  ],
  'edo-bakufu': [
    [
      '関ヶ原の戦いから家康が征夷大将軍になるまで何年？',
      ['1年', '3年', '5年', '15年'],
      1,
      '関ヶ原の戦いは1600年、江戸幕府を開いたのは1603年。',
    ],
  ],
};

export function lessonQuestions(
  topicId: string,
  questions: QuizQuestion[]
): QuizQuestion[] {
  const kept = questions.filter(
    (q) =>
      q.type !== 'reorder' &&
      q.options?.length === 4 &&
      !reviewOnly[topicId]?.includes(q.id)
  );
  return kept.concat(
    (checks[topicId] ?? []).map(
      ([question, options, correctIndex, explanation], i) => ({
        id: topicId + '-check-' + (i + 1),
        question,
        options,
        correctIndex,
        explanation,
        difficulty: 'standard' as const,
      })
    )
  );
}
