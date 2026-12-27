import type { Topic } from '../../../../../../../data/types';

export const questionWords: Topic = {
  id: 'eng-question-words',
  eraId: 'english-grade1',
  name: '疑問詞',
  subtitle: 'what / who / where / when / how',
  icon: '❓',
  order: 5,
  content: {
    explanation: {
      sections: [
        {
          title: 'what / who で聞いてみよう',
          content:
            '「何？」と聞きたいときは what、「だれ？」と聞きたいときは who を文のいちばん最初に置くよ。答えるときは Yes / No ではなく、具体的に答えるよ。',
          keyPoints: [
            'What is this? = これは何ですか？ → It is a pen.（それはペンです。）',
            'Who is she? = 彼女はだれですか？ → She is Yuki.（彼女はユキです。）',
            'what = 何 / who = だれ',
          ],
        },
        {
          title: 'where / when / how も覚えよう',
          content:
            'where は「どこ」、when は「いつ」、how は「どう・どのくらい」。how は他のことばとくっつけると意味がかわるよ。how many =「いくつ」、how old =「何歳」など。',
          keyPoints: [
            'Where is the park? = 公園はどこですか？',
            'When is your birthday? = 誕生日はいつですか？',
            'How are you? = 調子はどうですか？',
            'How many cats do you have? = ネコを何匹飼っていますか？',
          ],
        },
      ],
    },
    videos: [],
    flashcards: [
      // FlashcardDeck では back→表面（先に見える）、front→裏面（フリップで見える）
      // ★4-question-words はチャットの守備範囲（5W1H + be動詞文：What is / Who is / Where is）に対応
      // 例文ベース（基本）— 単純な疑問詞 + be動詞
      {
        id: 'eng-qw-fc1',
        front: 'What',
        back: '(　　) is this?\n（これは何ですか？）',
        hint: '「何」を英語で言うと？',
        explanation: '「何」は what。疑問詞は文のいちばん最初に置くよ。',
        difficulty: 'basic',
      },
      {
        id: 'eng-qw-fc2',
        front: 'What',
        back: '(　　) is that?\n（あれは何ですか？）',
        hint: '「何」を英語で言うと？',
        explanation:
          '「何」は what。What is that? で「あれは何ですか？」だよ。',
        difficulty: 'basic',
      },
      {
        id: 'eng-qw-fc3',
        front: 'Who',
        back: '(　　) are you?\n（あなたはだれですか？）',
        hint: '「だれ」を英語で言うと？',
        explanation:
          '「だれ」は who。you の be動詞は are だから Who are you? だよ。',
        difficulty: 'basic',
      },
      {
        id: 'eng-qw-fc4',
        front: 'Where',
        back: '(　　) is your bag?\n（あなたのかばんはどこにありますか？）',
        hint: '「どこ」を英語で言うと？',
        explanation: '「どこ」は where。場所をたずねるときに使うよ。',
        difficulty: 'basic',
      },
      {
        id: 'eng-qw-fc5',
        front: 'Who',
        back: '(　　) is he?\n（彼はだれですか？）',
        hint: '「だれ」を英語で言うと？',
        explanation:
          '「だれ」は who。he の be動詞は is だから Who is he? だよ。',
        difficulty: 'basic',
      },
      // 補足カード：5W1H の意味を覚える基本カード
      {
        id: 'eng-qw-fc6',
        front: 'What',
        back: '「何」を英語で言うと？',
        hint: 'wh ではじまる疑問詞だよ',
        explanation: 'What は「何」。What is this?（これは何ですか？）',
        difficulty: 'basic',
      },
      {
        id: 'eng-qw-fc7',
        front: 'Who',
        back: '「だれ」を英語で言うと？',
        hint: 'wh ではじまる疑問詞だよ',
        explanation: 'Who は「だれ」。Who is that?（あの人はだれですか？）',
        difficulty: 'basic',
      },
      {
        id: 'eng-qw-fc8',
        front: 'Where',
        back: '「どこ」を英語で言うと？',
        hint: 'wh ではじまる疑問詞だよ',
        explanation:
          'Where は「どこ」。Where is the park?（公園はどこにありますか？）',
        difficulty: 'basic',
      },
      // 例文ベース（標準）— 少し長い主語、複数の選択肢
      {
        id: 'eng-qw-fc9',
        front: 'Who',
        back: '(　　) is that?\n（あの人はだれですか？）',
        hint: '「だれ」を英語で言うと？',
        explanation:
          '「だれ」は who。Who is that? で「あの人はだれですか？」。that は「あれ／あの人」を指すよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-qw-fc10',
        front: 'What',
        back: '(　　) is this symbol?\n（これは何の記号ですか？）',
        hint: '「何」を英語で言うと？',
        explanation:
          '「何」は what。this symbol（この記号）を主語にした What is 〜? の応用パターン。',
        difficulty: 'standard',
      },
      {
        id: 'eng-qw-fc11',
        front: 'Where',
        back: '(　　) is the park?\n（公園はどこにありますか？）',
        hint: '「どこ」を英語で言うと？',
        explanation: '「どこ」は where。Where is + 主語? で場所をたずねるよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-qw-fc12',
        front: 'When',
        back: '(　　) is your birthday?\n（あなたの誕生日はいつですか？）',
        hint: '「いつ」を英語で言うと？',
        explanation:
          '「いつ」は when。When is your 〜? で「あなたの〜はいつ？」と聞けるよ。',
        difficulty: 'standard',
      },
      // 例文ベース（発展）— What/Who is your favorite 〜? のパターン
      {
        id: 'eng-qw-fc13',
        front: 'What',
        back: '(　　) is your favorite color?\n（あなたの好きな色は何ですか？）',
        hint: '「何」を英語で言うと？',
        explanation:
          'favorite は「お気に入りの」。What is your favorite 〜? で「あなたの好きな〜は何ですか？」と聞けるよ。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-qw-fc14',
        front: 'Who',
        back: '(　　) is your favorite teacher?\n（あなたのお気に入りの先生はだれですか？）',
        hint: '「だれ」を英語で言うと？',
        explanation:
          'Who is your favorite 〜? で「あなたの好きな〜はだれ？」と聞けるよ。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-qw-fc15',
        front: 'Who',
        back: '(　　) is your favorite character?\n（あなたの好きな登場人物はだれですか？）',
        hint: '「だれ」を英語で言うと？',
        explanation:
          'character は「登場人物」。Who is your favorite 〜? で好きな人物・先生などを聞けるよ。',
        difficulty: 'advanced',
      },
    ],
    quiz: {
      questions: [
        // ★4-question-words のクイズ問題（5W1H + be動詞文）
        // 基本（What is / Who is / Where is）
        {
          id: 'eng-qw-q1',
          question:
            '「(　　) is this?（これは何ですか？）」\nの (　　) に入るのは？',
          options: ['Who', 'What', 'Where', 'When'],
          correctIndex: 1,
          explanation: '「何」をたずねるときは What を使うよ。What is this?',
          difficulty: 'basic',
        },
        {
          id: 'eng-qw-q2',
          question:
            '「(　　) is that?（あれは何ですか？）」\nの (　　) に入るのは？',
          options: ['How', 'Who', 'What', 'Where'],
          correctIndex: 2,
          explanation: '「何」をたずねるときは What を使うよ。What is that?',
          difficulty: 'basic',
        },
        {
          id: 'eng-qw-q3',
          question:
            '「(　　) are you?（あなたはだれですか？）」\nの (　　) に入るのは？',
          options: ['What', 'Where', 'Who', 'When'],
          correctIndex: 2,
          explanation:
            '「だれ」をたずねるときは Who を使うよ。you の be動詞は are。',
          difficulty: 'basic',
        },
        {
          id: 'eng-qw-q4',
          question:
            '「(　　) is your bag?（あなたのかばんはどこにありますか？）」\nの (　　) に入るのは？',
          options: ['What', 'Who', 'How', 'Where'],
          correctIndex: 3,
          explanation: '「どこ」（場所）は Where でたずねるよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-qw-q5',
          question:
            '「(　　) is he?（彼はだれですか？）」\nの (　　) に入るのは？',
          options: ['What', 'Who', 'How', 'Where'],
          correctIndex: 1,
          explanation:
            '「だれ」をたずねるときは Who を使うよ。he の be動詞は is。',
          difficulty: 'basic',
        },
        // 標準（Who is that / What is this symbol / Where is the park / When is your birthday）
        {
          id: 'eng-qw-q6',
          question:
            '「(　　) is that?（あの人はだれですか？）」\nの (　　) に入るのは？',
          options: ['Who', 'How', 'What', 'When'],
          correctIndex: 0,
          explanation:
            '「だれ」をたずねるときは Who を使うよ。「あの人はだれ？」のとき。',
          difficulty: 'standard',
        },
        {
          id: 'eng-qw-q7',
          question:
            '「(　　) is this symbol?（これは何の記号ですか？）」\nの (　　) に入るのは？',
          options: ['What', 'Who', 'When', 'How'],
          correctIndex: 0,
          explanation:
            '「何」をたずねるときは What。What is this symbol? で「これは何の記号？」。',
          difficulty: 'standard',
        },
        {
          id: 'eng-qw-q8',
          question:
            '「(　　) is the park?（公園はどこにありますか？）」\nの (　　) に入るのは？',
          options: ['Who', 'What', 'Where', 'When'],
          correctIndex: 2,
          explanation: '「どこ」は Where でたずねるよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-qw-q9',
          question:
            '「(　　) is your birthday?（あなたの誕生日はいつですか？）」\nの (　　) に入るのは？',
          options: ['Where', 'When', 'Who', 'How'],
          correctIndex: 1,
          explanation: '誕生日は時のことなので When でたずねるよ。',
          difficulty: 'standard',
        },
        // 発展（your favorite 〜 のパターン）
        {
          id: 'eng-qw-q10',
          question:
            '「(　　) is your favorite color?（あなたの好きな色は何ですか？）」\nの (　　) に入るのは？',
          options: ['Who', 'Where', 'When', 'What'],
          correctIndex: 3,
          explanation:
            '「何」をたずねるときは What。What is your favorite 〜? で「好きな〜は何？」。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-qw-q11',
          question:
            '「(　　) is your favorite teacher?（あなたのお気に入りの先生はだれですか？）」\nの (　　) に入るのは？',
          options: ['What', 'Who', 'Where', 'When'],
          correctIndex: 1,
          explanation: '「だれ」は Who でたずねるよ。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-qw-q12',
          question:
            '「(　　) is your favorite character?（あなたの好きな登場人物はだれですか？）」\nの (　　) に入るのは？',
          options: ['Who', 'What', 'Where', 'How'],
          correctIndex: 0,
          explanation:
            '「だれ」は Who でたずねるよ。character は「登場人物」。',
          difficulty: 'advanced',
        },
        // 並べ替え 基本
        {
          id: 'eng-qw-q13',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「これは何ですか？」という英文を作ろう。',
          words: ['this', 'is', 'what'],
          correctOrder: [2, 1, 0],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「What is this?」が正解。疑問詞 What を文のいちばん最初に置くよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-qw-q14',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あれは何ですか？」という英文を作ろう。',
          words: ['that', 'what', 'is'],
          correctOrder: [1, 2, 0],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「What is that?」が正解。疑問詞 What を文のいちばん最初に置くよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-qw-q15',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あなたはだれですか？」という英文を作ろう。',
          words: ['are', 'you', 'who'],
          correctOrder: [2, 0, 1],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「Who are you?」が正解。疑問詞 Who を文のいちばん最初に置くよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-qw-q16',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あなたのかばんはどこにありますか？」という英文を作ろう。',
          words: ['your bag', 'where', 'is'],
          correctOrder: [1, 2, 0],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「Where is your bag?」が正解。Where + is + 主語? の順番だよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-qw-q17',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼はだれですか？」という英文を作ろう。',
          words: ['he', 'is', 'who'],
          correctOrder: [2, 1, 0],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation: '「Who is he?」が正解。Who + is + he? の順番だよ。',
          difficulty: 'basic',
        },
        // 並べ替え 標準
        {
          id: 'eng-qw-q18',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あの人はだれですか？」という英文を作ろう。',
          words: ['that', 'who', 'is'],
          correctOrder: [1, 2, 0],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「Who is that?」が正解。疑問詞 Who を文のいちばん最初に置くよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-qw-q19',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「これは何の記号ですか？」という英文を作ろう。',
          words: ['this', 'symbol', 'what', 'is'],
          correctOrder: [2, 3, 0, 1],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「What is this symbol?」が正解。What + is + this + symbol? の順番だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-qw-q20',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「公園はどこにありますか？」という英文を作ろう。',
          words: ['is', 'where', 'the park'],
          correctOrder: [1, 0, 2],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「Where is the park?」が正解。Where + is + 主語? の順番だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-qw-q21',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あなたの誕生日はいつですか？」という英文を作ろう。',
          words: ['your birthday', 'when', 'is'],
          correctOrder: [1, 2, 0],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「When is your birthday?」が正解。When + is + 主語? の順番だよ。',
          difficulty: 'standard',
        },
        // 並べ替え 発展
        {
          id: 'eng-qw-q22',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あなたの好きな色は何ですか？」という英文を作ろう。',
          words: ['your', 'favorite color', 'is', 'what'],
          correctOrder: [3, 2, 0, 1],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「What is your favorite color?」が正解。What + is + your + favorite color? の順番だよ。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-qw-q23',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あなたのお気に入りの先生はだれですか？」という英文を作ろう。',
          words: ['your favorite teacher', 'is', 'who'],
          correctOrder: [2, 1, 0],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「Who is your favorite teacher?」が正解。Who + is + 主語? の順番だよ。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-qw-q24',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あなたの好きな登場人物はだれですか？」という英文を作ろう。',
          words: ['favorite character', 'your', 'who', 'is'],
          correctOrder: [2, 3, 1, 0],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「Who is your favorite character?」が正解。Who + is + your + favorite character? の順番だよ。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-qw-q25',
          question:
            '「元気ですか。」とたずねるには？\n(　) are you? — I’m fine, thanks.',
          options: ['Who', 'Where', 'How', 'When'],
          correctIndex: 2,
          explanation:
            '相手の調子をたずねるときは How are you? だよ。Who are you? は「あなたはだれですか」。',
          difficulty: 'basic',
        },
        {
          id: 'eng-qw-q26',
          question:
            '年齢を聞く文を完成させよう。\nHow (　) are you? — I’m thirteen.',
          options: ['many', 'old', 'long', 'much'],
          correctIndex: 1,
          explanation:
            '年齢は How old でたずねるよ。How many は個数や人数を聞く表現だよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-qw-q27',
          question:
            '「何冊の本を持っていますか。」に合う表現は？\n(　) books do you have?',
          options: ['How old', 'How long', 'How much', 'How many'],
          correctIndex: 3,
          explanation:
            'books は数えられる名詞の複数形なので How many を使うよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-qw-q28',
          question:
            '「どのように学校へ行きますか。」に合う語は？\n(　) do you go to school? — By bike.',
          options: ['How', 'Where', 'What', 'When'],
          correctIndex: 0,
          explanation:
            'By bike は「自転車で」。方法を聞くときは How、場所を聞くときは Where だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-qw-q29',
          question: '“How many cats do you have?” への答えは？',
          options: [
            'They are two years old.',
            'I have two.',
            'They are fine.',
            'I like cats.',
          ],
          correctIndex: 1,
          explanation:
            'How many cats はネコの数を聞いているよ。two years old は年齢を表すよ。',
          difficulty: 'standard',
        },
      ],
    },
    examples: {
      examples: [
        {
          id: 'eng-qw-ex1',
          question: '次の日本語を英語にしよう。\n「これは何ですか？」',
          steps: [
            {
              title: 'Step 1: 「何」を英語にしよう',
              content:
                '「何」は英語で what だよ。疑問詞はいちばん最初に置くよ！',
              highlight: 'What',
            },
            {
              title: 'Step 2: be動詞を置こう',
              content: '「これ」は this。this のときのbe動詞は is だよ。',
              highlight: 'is',
            },
            {
              title: 'Step 3: つなげて完成！',
              content:
                'What + is + this で完成！おわりに ? をつけるのをわすれずに。',
              highlight: 'What is this?',
            },
          ],
          answer: 'What is this?（これは何ですか？）',
        },
        {
          id: 'eng-qw-ex2',
          question: '次の日本語を英語にしよう。\n「公園はどこですか？」',
          steps: [
            {
              title: 'Step 1: 「どこ」を英語にしよう',
              content: '「どこ」は英語で where だよ。いちばん最初に置こう。',
              highlight: 'Where',
            },
            {
              title: 'Step 2: be動詞を置こう',
              content: '「公園」は the park。1つの場所のbe動詞は is だよ。',
              highlight: 'is',
            },
            {
              title: 'Step 3: つなげて完成！',
              content: 'Where + is + the park で完成！',
              highlight: 'Where is the park?',
            },
          ],
          answer: 'Where is the park?（公園はどこですか？）',
        },
        {
          id: 'eng-qw-ex3',
          question:
            '次の日本語を英語にしよう。\n「あなたはネコを何匹飼っていますか？」',
          steps: [
            {
              title: 'Step 1: 「何匹」を英語にしよう',
              content:
                '「何匹」＝「いくつ」は英語で how many だよ。そのあとに cats（ネコ）をつけよう。',
              highlight: 'How many cats',
            },
            {
              title: 'Step 2: 「飼っていますか？」を英語にしよう',
              content:
                '「飼っている」は have。you に聞いているから Do you have だね。',
              highlight: 'do you have',
            },
            {
              title: 'Step 3: つなげて完成！',
              content: 'How many cats + do you have + ? で完成！',
              highlight: 'How many cats do you have?',
            },
          ],
          answer:
            'How many cats do you have?（あなたはネコを何匹飼っていますか？）',
        },
      ],
    },
    chatId: 'eng-question-words',
  },
};
