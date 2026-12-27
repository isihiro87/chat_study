import type { Topic } from '../../../../../../../data/types';

export const nounsAdvanced: Topic = {
  id: 'eng-nouns-advanced',
  eraId: 'english-grade1',
  name: '名詞の応用',
  subtitle: '不規則複数形 / How many / these・those',
  icon: '📝',
  order: 4,
  content: {
    explanation: {
      sections: [
        {
          title: '不規則な複数形',
          content:
            'おしりに s をつけない特別な複数形もあるよ。child → children, man → men, woman → women, tooth → teeth, foot → feet のように形がガラッとかわるものや、fish, sheep のように単数形と複数形が同じ形のものもあるよ。',
          keyPoints: [
            'child → children（子ども → 子どもたち）',
            'man → men / woman → women',
            'tooth → teeth / foot → feet',
            '形がかわらない：fish → fish / sheep → sheep',
          ],
        },
        {
          title: 'How many 〜?（いくつ？）',
          content:
            '数をたずねるときは How many を使うよ。How many のあとにはかならず名詞の複数形がくるよ。答えるときも数字 + 複数形の形にするよ。',
          keyPoints: [
            'How many books do you have?（本を何冊もっていますか？）',
            '答え方 → I have three books.（3冊もっています。）',
            'How many のあとはかならず複数形！',
          ],
        },
        {
          title: 'these / those のつかい方',
          content:
            'this（これ）の複数形が these（これら）、that（あれ）の複数形が those（あれら）だよ。複数だから be動詞は are を使い、答えるときは they を使うよ。',
          keyPoints: [
            'this → these（これら）/ that → those（あれら）',
            'These are pens.（これらはペンです。）',
            'Are those your books? — Yes, they are.',
            '答えるときは it ではなく they を使う',
          ],
        },
      ],
    },
    videos: [],
    flashcards: [
      // FlashcardDeck では back→表面（先に見える）、front→裏面（フリップで見える）
      // ★3b-nouns-advanced はチャットの守備範囲（不規則複数形・How many・these/those・some/any・不可算）に対応
      // 例文ベース（基本）— some/any の基本パターン
      {
        id: 'eng-na-fc1',
        front: 'any',
        back: 'Do you have (　　) pens?\n（あなたはいくつかペンを持っていますか。）',
        hint: '疑問文で「いくつかの」を表すことばは？',
        explanation:
          '疑問文では any を使うよ。Do you have any 〜?（〜をいくつか持っていますか？）',
        difficulty: 'basic',
      },
      {
        id: 'eng-na-fc2',
        front: 'some',
        back: 'I have (　　) notebooks.\n（私は何冊かのノートを持っています。）',
        hint: '肯定文で「いくつかの」を表すことばは？',
        explanation:
          '肯定文では some を使うよ。I have some 〜.（〜をいくつか持っています）',
        difficulty: 'basic',
      },
      {
        id: 'eng-na-fc3',
        front: 'some',
        back: 'I know (　　) Japanese songs.\n（私は日本の歌をいくつか知っています。）',
        hint: '肯定文で「いくつかの」を表すことばは？',
        explanation: '肯定文では some を使うよ。songs は2曲以上だから複数形。',
        difficulty: 'basic',
      },
      {
        id: 'eng-na-fc4',
        front: 'any',
        back: 'Do you have (　　) questions?\n（あなたはいくつか質問がありますか。）',
        hint: '疑問文で「いくつかの」を表すことばは？',
        explanation: '疑問文では any を使うよ。Do you have any 〜?',
        difficulty: 'basic',
      },
      // 補足：these / those（チャットの these / those と整合）
      {
        id: 'eng-na-fc5',
        front: 'These',
        back: '(　　) are my pens.\n（これらは私のペンです。）',
        hint: 'this の複数形で、近くにある「これら」を意味することばは？',
        explanation: 'this の複数形は these。be動詞は are を使うよ。',
        difficulty: 'basic',
      },
      {
        id: 'eng-na-fc6',
        front: 'Those',
        back: '(　　) are cats.\n（あれらはネコです。）',
        hint: 'that の複数形で、遠くにある「あれら」を意味することばは？',
        explanation: 'that の複数形は those。be動詞は are を使うよ。',
        difficulty: 'basic',
      },
      // 例文ベース（標準）— How many・不規則複数形・不可算名詞
      {
        id: 'eng-na-fc7',
        front: 'How many',
        back: '(　　) (　　) erasers do you have?\n（あなたはいくつ消しゴムを持っていますか。）',
        hint: '「いくつ」と数をたずねる2語は？',
        explanation:
          '数をたずねるときは How many + 複数形を使うよ。How many erasers 〜?',
        difficulty: 'standard',
      },
      {
        id: 'eng-na-fc8',
        front: 'some',
        back: 'I want (　　) water.\n（私は水をいくらかほしいです。）',
        hint: '数えられない名詞でも肯定文なら…？',
        explanation:
          '肯定文では some。water は数えられない名詞だけど some はつけられるよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-na-fc9',
        front: 'any',
        back: 'I do not have (　　) money.\n（私はお金をまったく持っていません。）',
        hint: '否定文で「まったく〜ない」を表すことばは？',
        explanation:
          '否定文では any を使うよ。not + any で「まったく〜ない」。',
        difficulty: 'standard',
      },
      {
        id: 'eng-na-fc10',
        front: 'children',
        back: 'I see some (　　) in the park.\n（私はその公園で子どもたちを何人か見ます。）',
        hint: 'child の複数形は？',
        explanation:
          'child の複数形は不規則変化で children。s や es はつけないよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-na-fc11',
        front: 'How many',
        back: '(　　) (　　) pictures do you take?\n（あなたは何枚の写真を撮りますか。）',
        hint: '「いくつ」と数をたずねる2語は？',
        explanation:
          'How many + 複数形 + do you 〜? で「いくつ〜しますか？」と聞けるよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-na-fc12',
        front: 'knives',
        back: 'My mother uses two (　　) in the kitchen.\n（私の母は台所でナイフを2本使います。）',
        hint: 'knife の複数形は？',
        explanation: 'knife は f を v にかえて es をつけるよ。knife → knives',
        difficulty: 'standard',
      },
      {
        id: 'eng-na-fc13',
        front: 'women',
        back: 'I see three (　　) near the station.\n（私は駅の近くで女性を3人見ます。）',
        hint: 'woman の複数形は？',
        explanation:
          'woman の複数形は不規則変化で women。発音も変わるから注意しよう。',
        difficulty: 'standard',
      },
      {
        id: 'eng-na-fc14',
        front: 'boxes',
        back: 'There are many (　　) in the store.\n（その店にはたくさんの箱があります。）',
        hint: 'x で終わる名詞の複数形は？',
        explanation: 'x で終わる名詞は es をつけるよ。box → boxes',
        difficulty: 'standard',
      },
      // 例文ベース（発展）— 複合パターン・y→ies・ch→es・不可算 in
      {
        id: 'eng-na-fc15',
        front: 'How many',
        back: '(　　) (　　) libraries are there in your town?\n（あなたの町には図書館がいくつありますか。）',
        hint: '「いくつ」と数をたずねる2語は？',
        explanation:
          'How many + 複数形 + are there 〜? で「〜はいくつありますか？」と聞けるよ。library → libraries（y→ies）。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-na-fc16',
        front: 'dictionaries',
        back: 'She does not have any English (　　).\n（彼女は英語の辞書を1冊も持っていません。）',
        hint: 'y で終わる dictionary の複数形は？',
        explanation:
          'y で終わる名詞は y を i にかえて es。dictionary → dictionaries',
        difficulty: 'advanced',
      },
      {
        id: 'eng-na-fc17',
        front: 'sandwiches',
        back: 'We make some (　　) for lunch.\n（私たちは昼食にサンドイッチをいくつか作ります。）',
        hint: 'ch で終わる sandwich の複数形は？',
        explanation: 'ch で終わる名詞は es をつけるよ。sandwich → sandwiches',
        difficulty: 'advanced',
      },
      {
        id: 'eng-na-fc18',
        front: 'milk',
        back: 'I put some (　　) in the glass.\n（私はコップの中にミルクを少し入れます。）',
        hint: '「ミルク」は数えられる？',
        explanation:
          'milk は数えられない名詞なので s はつけないよ。some milk = いくらかのミルク。',
        difficulty: 'advanced',
      },
    ],
    quiz: {
      questions: [
        // ★3b-nouns-advanced のクイズ問題（some/any・How many・不規則複数形・不可算）
        // 基本（some/any の単純パターン）
        {
          id: 'eng-na-q1',
          question:
            '「Do you have (　　) pens?（あなたはいくつかペンを持っていますか。）」\nの (　　) に入るのは？',
          options: ['any', 'some', 'a', 'an'],
          correctIndex: 0,
          explanation:
            '疑問文では any を使うよ。Do you have any 〜?（〜をいくつか持っていますか？）',
          difficulty: 'basic',
        },
        {
          id: 'eng-na-q2',
          question:
            '「I have (　　) notebooks.（私は何冊かのノートを持っています。）」\nの (　　) に入るのは？',
          options: ['any', 'a', 'some', 'an'],
          correctIndex: 2,
          explanation: '肯定文では some を使うよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-na-q3',
          question:
            '「I know (　　) Japanese songs.（私は日本の歌をいくつか知っています。）」\nの (　　) に入るのは？',
          options: ['any', 'some', 'a', 'an'],
          correctIndex: 1,
          explanation: '肯定文では some を使うよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-na-q4',
          question:
            '「Do you have (　　) questions?（あなたはいくつか質問がありますか。）」\nの (　　) に入るのは？',
          options: ['some', 'a', 'an', 'any'],
          correctIndex: 3,
          explanation: '疑問文では any を使うよ。Do you have any 〜?',
          difficulty: 'basic',
        },
        // 標準（How many、不規則複数形、不可算）
        {
          id: 'eng-na-q5',
          question:
            '「How many (　　) do you have?（あなたはいくつ消しゴムを持っていますか。）」\nの (　　) に入るのは？',
          options: ['eraser', 'an eraser', 'eraseres', 'erasers'],
          correctIndex: 3,
          explanation: 'How many のあとは複数形。eraser → erasers',
          difficulty: 'standard',
        },
        {
          id: 'eng-na-q6',
          question:
            '「I want (　　) water.（私は水をいくらかほしいです。）」\nの (　　) に入るのは？',
          options: ['any', 'a', 'some', 'an'],
          correctIndex: 2,
          explanation:
            '肯定文では some を使うよ。water は数えられない名詞でも some はつけられるよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-na-q7',
          question:
            '「I do not have (　　) money.（私はお金をまったく持っていません。）」\nの (　　) に入るのは？',
          options: ['some', 'any', 'a', 'an'],
          correctIndex: 1,
          explanation:
            '否定文では any を使うよ。not + any で「まったく〜ない」。',
          difficulty: 'standard',
        },
        {
          id: 'eng-na-q8',
          question:
            '「I see some (　　) in the park.（私はその公園で子どもたちを何人か見ます。）」\nの (　　) に入るのは？',
          options: ['child', 'childs', 'children', 'childes'],
          correctIndex: 2,
          explanation:
            'child は不規則変化で複数形は children。とくべつな形なので覚えてしまおう。',
          difficulty: 'standard',
        },
        {
          id: 'eng-na-q9',
          question:
            '「How many (　　) do you take?（あなたは何枚の写真を撮りますか。）」\nの (　　) に入るのは？',
          options: ['pictures', 'picture', 'picturees', 'a picture'],
          correctIndex: 0,
          explanation: 'How many のあとは複数形。picture → pictures',
          difficulty: 'standard',
        },
        {
          id: 'eng-na-q10',
          question:
            '「My mother uses two (　　) in the kitchen.（私の母は台所でナイフを2本使います。）」\nの (　　) に入るのは？',
          options: ['knife', 'knifes', 'knives', 'a knife'],
          correctIndex: 2,
          explanation: 'knife は f を v にかえて es をつけるよ。knife → knives',
          difficulty: 'standard',
        },
        {
          id: 'eng-na-q11',
          question:
            '「I see three (　　) near the station.（私は駅の近くで女性を3人見ます。）」\nの (　　) に入るのは？',
          options: ['woman', 'womans', 'women', 'womens'],
          correctIndex: 2,
          explanation:
            'woman は不規則変化で複数形は women。発音も変わるから注意しよう。',
          difficulty: 'standard',
        },
        {
          id: 'eng-na-q12',
          question:
            '「There are many (　　) in the store.（その店にはたくさんの箱があります。）」\nの (　　) に入るのは？',
          options: ['box', 'boxes', 'boxs', 'a box'],
          correctIndex: 1,
          explanation: 'x で終わる名詞は es をつけるよ。box → boxes',
          difficulty: 'standard',
        },
        // 発展（複合パターン: y→ies、ch→es、不可算 + 文脈）
        {
          id: 'eng-na-q13',
          question:
            '「How many (　　) are there in your town?（あなたの町には図書館がいくつありますか。）」\nの (　　) に入るのは？',
          options: ['library', 'librarys', 'a library', 'libraries'],
          correctIndex: 3,
          explanation:
            'y で終わる名詞は y を i にかえて es をつけるよ。library → libraries',
          difficulty: 'advanced',
        },
        {
          id: 'eng-na-q14',
          question:
            '「She does not have any English (　　).（彼女は英語の辞書を1冊も持っていません。）」\nの (　　) に入るのは？',
          options: [
            'dictionaries',
            'dictionary',
            'dictionarys',
            'a dictionary',
          ],
          correctIndex: 0,
          explanation:
            'y で終わる名詞は y を i にかえて es。dictionary → dictionaries',
          difficulty: 'advanced',
        },
        {
          id: 'eng-na-q15',
          question:
            '「We make some (　　) for lunch.（私たちは昼食にサンドイッチをいくつか作ります。）」\nの (　　) に入るのは？',
          options: ['sandwich', 'sandwiches', 'sandwichs', 'a sandwich'],
          correctIndex: 1,
          explanation: 'ch で終わる名詞は es をつけるよ。sandwich → sandwiches',
          difficulty: 'advanced',
        },
        {
          id: 'eng-na-q16',
          question:
            '「I put some (　　) in the glass.（私はコップの中にミルクを少し入れます。）」\nの (　　) に入るのは？',
          options: ['milks', 'milk', 'a milk', 'an milk'],
          correctIndex: 1,
          explanation:
            'milk は数えられない名詞だから複数形にしないし a / an もつけないよ。',
          difficulty: 'advanced',
        },
        // 並べ替え 基本（some/any）
        {
          id: 'eng-na-q17',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あなたはいくつかペンを持っていますか？」という英文を作ろう。',
          words: ['have', 'any', 'do', 'pens', 'you'],
          correctOrder: [2, 4, 0, 1, 3],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「Do you have any pens?」が正解。Do + you + have + any + pens の順番だよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-na-q18',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「私は何冊かのノートを持っています。」という英文を作ろう。',
          words: ['some', 'notebooks', 'I', 'have'],
          correctOrder: [2, 3, 0, 1],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「I have some notebooks.」が正解。I + have + some + notebooks の順番だよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-na-q19',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「私は日本の歌をいくつか知っています。」という英文を作ろう。',
          words: ['some', 'I', 'Japanese songs', 'know'],
          correctOrder: [1, 3, 0, 2],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「I know some Japanese songs.」が正解。I + know + some + Japanese songs の順番だよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-na-q20',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あなたはいくつか質問がありますか？」という英文を作ろう。',
          words: ['have', 'questions', 'do', 'any', 'you'],
          correctOrder: [2, 4, 0, 3, 1],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「Do you have any questions?」が正解。疑問文では any を使うよ。',
          difficulty: 'basic',
        },
        // 並べ替え 標準（How many・不規則・不可算）
        {
          id: 'eng-na-q21',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あなたはいくつ消しゴムを持っていますか？」という英文を作ろう。',
          words: ['many', 'do', 'erasers', 'how', 'have', 'you'],
          correctOrder: [3, 0, 2, 1, 5, 4],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「How many erasers do you have?」が正解。How many + 複数形 + do you have? の形だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-na-q22',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「私は水をいくらかほしいです。」という英文を作ろう。',
          words: ['want', 'some', 'I', 'water'],
          correctOrder: [2, 0, 1, 3],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「I want some water.」が正解。I + want + some + water の順番だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-na-q23',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「私はお金をまったく持っていません。」という英文を作ろう。',
          words: ['do', 'any', 'I', 'not', 'money', 'have'],
          correctOrder: [2, 0, 3, 5, 1, 4],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「I do not have any money.」が正解。I + do not + have + any + money の順番だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-na-q24',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「私はその公園で子どもたちを何人か見ます。」という英文を作ろう。',
          words: ['see', 'some', 'I', 'children', 'in the park'],
          correctOrder: [2, 0, 1, 3, 4],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「I see some children in the park.」が正解。children は child の不規則複数形。',
          difficulty: 'standard',
        },
        {
          id: 'eng-na-q25',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あなたは何枚の写真を撮りますか？」という英文を作ろう。',
          words: ['pictures', 'how', 'do', 'many', 'take', 'you'],
          correctOrder: [1, 3, 0, 2, 5, 4],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「How many pictures do you take?」が正解。How many + 複数形 + do you + 動詞? の形だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-na-q26',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「私の母は台所でナイフを2本使います。」という英文を作ろう。',
          words: ['two', 'uses', 'my mother', 'knives', 'in the kitchen'],
          correctOrder: [2, 1, 0, 3, 4],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「My mother uses two knives in the kitchen.」が正解。knife の複数形は knives。',
          difficulty: 'standard',
        },
        {
          id: 'eng-na-q27',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「私は駅の近くで女性を3人見ます。」という英文を作ろう。',
          words: ['three', 'see', 'women', 'I', 'near the station'],
          correctOrder: [3, 1, 0, 2, 4],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「I see three women near the station.」が正解。woman の複数形は women。',
          difficulty: 'standard',
        },
        {
          id: 'eng-na-q28',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「その店にはたくさんの箱があります。」という英文を作ろう。',
          words: ['many', 'there', 'boxes', 'are', 'in the store'],
          correctOrder: [1, 3, 0, 2, 4],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「There are many boxes in the store.」が正解。box の複数形は boxes。',
          difficulty: 'standard',
        },
        // 並べ替え 発展
        {
          id: 'eng-na-q29',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あなたの町には図書館がいくつありますか？」という英文を作ろう。',
          words: ['libraries', 'how', 'are', 'many', 'there', 'in your town'],
          correctOrder: [1, 3, 0, 2, 4, 5],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「How many libraries are there in your town?」が正解。How many + 複数形 + are there + 場所? の順番だよ。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-na-q30',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼女は英語の辞書を1冊も持っていません。」という英文を作ろう。',
          words: ['have', 'does', 'English dictionaries', 'any', 'she', 'not'],
          correctOrder: [4, 1, 5, 0, 3, 2],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「She does not have any English dictionaries.」が正解。does not + have + any + 複数形 の順番だよ。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-na-q31',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「私たちは昼食にサンドイッチをいくつか作ります。」という英文を作ろう。',
          words: ['sandwiches', 'make', 'some', 'we', 'for lunch'],
          correctOrder: [3, 1, 2, 0, 4],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「We make some sandwiches for lunch.」が正解。sandwich の複数形は sandwiches。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-na-q32',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「私はコップの中にミルクを少し入れます。」という英文を作ろう。',
          words: ['put', 'some', 'I', 'milk', 'in the glass'],
          correctOrder: [2, 0, 1, 3, 4],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「I put some milk in the glass.」が正解。milk は数えられないので s はつけないよ。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-na-q33',
          question:
            '手元の複数のペンを指して「これらは私のペンです」。\n(　) are my pens.',
          options: ['This', 'These', 'That', 'Those'],
          correctIndex: 1,
          explanation:
            '近くのものが一つなら this、複数なら these。Those は遠くのものを指すよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-na-q34',
          question: '遠くの山をいくつか指して「あれら」を表す語は？',
          options: ['That', 'Those', 'These', 'This'],
          correctIndex: 1,
          explanation: '遠くのものが一つなら that、複数なら those だよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-na-q35',
          question: '「あれらは私のかばんです。」に合う英文は？',
          options: [
            'Those is my bags.',
            'That are my bags.',
            'Those are my bag.',
            'Those are my bags.',
          ],
          correctIndex: 3,
          explanation:
            'Those は複数。be動詞は are にして、かばんにも複数の s を付けるよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-na-q36',
          question: 'This is a box. の箱が複数になったら？',
          options: [
            'These are boxes.',
            'These are a boxes.',
            'This is boxes.',
            'Those are boxes.',
          ],
          correctIndex: 0,
          explanation:
            '近くにあるので This は These に変えるよ。複数なので a を外し、box に es を付けよう。',
          difficulty: 'standard',
        },
        {
          id: 'eng-na-q37',
          question:
            '「これらの写真は京都のものです。」の空欄に入るのは？\nThese (　) are from Kyoto.',
          options: ['picture', 'a picture', 'pictures', 'pictureses'],
          correctIndex: 2,
          explanation:
            'These の後ろの数えられる名詞は複数形にするよ。picture は s を付けて pictures。',
          difficulty: 'basic',
        },
      ],
    },
    examples: {
      examples: [
        {
          id: 'eng-na-ex1',
          question:
            '次の日本語を英語にしよう。\n「あなたは本を何冊もっていますか？」',
          steps: [
            {
              title: 'Step 1: 「何冊」を英語にしよう',
              content: '「いくつ」「何冊」は How many を使うよ。',
              highlight: 'How many',
            },
            {
              title: 'Step 2: 「本」を複数形にしよう',
              content:
                'How many のあとの名詞はかならず複数形にするよ。book → books',
              highlight: 'books',
            },
            {
              title: 'Step 3: 「もっていますか」を英語にしよう',
              content: '疑問文だから do you have? の形にするよ。',
              highlight: 'do you have?',
            },
          ],
          answer:
            'How many books do you have?（あなたは本を何冊もっていますか？）',
        },
        {
          id: 'eng-na-ex2',
          question: '次の日本語を英語にしよう。\n「これらは私のペンです。」',
          steps: [
            {
              title: 'Step 1: 「これらは」を英語にしよう',
              content:
                '「これ」は this だけど、「これら」は複数だから these を使うよ。',
              highlight: 'These',
            },
            {
              title: 'Step 2: 「〜です」を英語にしよう',
              content: 'these は複数だから be動詞は are を使うよ。',
              highlight: 'are',
            },
            {
              title: 'Step 3: 「私のペン」を英語にしよう',
              content: '「私の」は my。ペンは複数だから pens だよ。my pens',
              highlight: 'my pens',
            },
          ],
          answer: 'These are my pens.（これらは私のペンです。）',
        },
      ],
    },
    chatId: 'eng-nouns-advanced',
  },
};
