import type { Topic } from '../../../../../../../data/types';

export const thirdPersonSingular: Topic = {
  id: 'eng-third-person-singular',
  eraId: 'english-grade1',
  name: '三人称単数現在',
  subtitle: 'he / she / it + 動詞s の使い方',
  icon: '👆',
  order: 7,
  content: {
    explanation: {
      sections: [
        {
          title: 'he / she / it のとき動詞に s をつけよう',
          content:
            '「だれが」が he（彼）、she（彼女）、it（それ）のように1人・1つのとき、動詞のおしりに s をつけるよ。I / you / we / they のときはつけなくてOK。',
          keyPoints: [
            'I play tennis. → そのまま',
            'He plays tennis. → s がつく！',
            'She likes music. → s がつく！',
            's / x / ch / sh / o で終わるとき → es をつける（go → goes）',
            'y で終わるとき → y を i にかえて es（study → studies）',
          ],
        },
        {
          title: 'have は特別！ → has になる',
          content:
            'have だけは不規則変化で、he / she / it のときは has になるよ。haves にはならないから注意！',
          keyPoints: [
            'She has a cat. = 彼女はネコを飼っています。',
            'He has two brothers. = 彼には兄弟が2人います。',
            'Ken has a bike. = ケンは自転車を持っています。',
          ],
        },
        {
          title: '「〜しない」「〜しますか？」のとき',
          content:
            "he / she / it の「〜しない」は doesn't + 動詞のもとの形。「〜しますか？」は Does をいちばん最初に置いて、動詞はもとの形にもどすよ。",
          keyPoints: [
            "He doesn't like math. = 彼は数学が好きじゃない。（likes → like にもどる！）",
            'Does she play tennis? = 彼女はテニスをしますか？',
            "答え方: Yes, she does. / No, she doesn't.",
          ],
        },
        {
          title: '人名・家族名も三人称単数！',
          content:
            'Ken, Amy, Ms. Green のような人名や、My brother, Your father のような家族も、1人なら三人称単数だよ。「he か she に置きかえられるか？」で判断しよう。',
          keyPoints: [
            'Ken plays soccer. = ケンはサッカーをします。（Ken → he）',
            'My sister likes music. = 私の姉は音楽が好きです。（My sister → she）',
            'Mr. Tanaka teaches math. = 田中先生は数学を教えます。（Mr. Tanaka → he）',
          ],
        },
        {
          title: '頻度の副詞の位置',
          content:
            'often（よく）、usually（ふだん）、sometimes（ときどき）は動詞の前に置くよ。every day（毎日）、on weekends（週末に）は文の最後に置くよ。',
          keyPoints: [
            'He often watches TV. = 彼はよくテレビを見ます。',
            'She usually goes to school by bike. = 彼女はふだん自転車で学校に行きます。',
            'Ken studies English every day. = ケンは毎日英語を勉強します。',
          ],
        },
      ],
    },
    videos: [],
    flashcards: [
      // 例文ベース 基本（1〜7）— 三人称単数 vs 非三人称単数の対比を含む
      {
        id: 'eng-tps-fc1',
        front: 'plays',
        back: 'He (　　) soccer.\n（彼はサッカーをします。）',
        hint: 'He は1人だから動詞のおしりに何をつける？',
        explanation:
          'He は三人称単数なので play に s をつけて plays。He plays soccer.',
        difficulty: 'basic',
      },
      {
        id: 'eng-tps-fc2',
        front: 'play',
        back: 'They (　　) soccer.\n（彼らはサッカーをします。）',
        hint: 'They は何人？三人称単数？',
        explanation:
          'They は三人称単数ではない（複数）から、動詞は play のまま。s をつけないよ。',
        difficulty: 'basic',
      },
      {
        id: 'eng-tps-fc3',
        front: 'likes',
        back: 'She (　　) music.\n（彼女は音楽が好きです。）',
        hint: 'She は1人だから動詞のおしりに何をつける？',
        explanation: 'She は三人称単数なので like に s をつけて likes。',
        difficulty: 'basic',
      },
      {
        id: 'eng-tps-fc4',
        front: 'like',
        back: 'I (　　) music.\n（私は音楽が好きです。）',
        hint: 'I は三人称単数？',
        explanation:
          'I は三人称単数ではないので、動詞は like のまま。s をつけないよ。',
        difficulty: 'basic',
      },
      {
        id: 'eng-tps-fc5',
        front: 'studies',
        back: 'Ken (　　) English.\n（ケンは英語を勉強します。）',
        hint: 'Ken は he と同じ扱い。study はどう変わる？',
        explanation:
          'Ken は he と同じ三人称単数。study は y を i にかえて es → studies。',
        difficulty: 'basic',
      },
      {
        id: 'eng-tps-fc6',
        front: 'study',
        back: 'We (　　) English.\n（私たちは英語を勉強します。）',
        hint: 'We は三人称単数？',
        explanation:
          'We は三人称単数ではない（複数）から、動詞は study のまま。',
        difficulty: 'basic',
      },
      {
        id: 'eng-tps-fc7',
        front: 'has',
        back: 'My brother (　　) a pen.\n（私の兄はペンを持っています。）',
        hint: 'My brother は he と同じ扱い。have はどう変わる？',
        explanation:
          'My brother は he と同じ三人称単数。have は特別に has になるよ。',
        difficulty: 'basic',
      },
      // 例文ベース 標準（8〜14）— have/has, doesn't/don't, Does/Do
      {
        id: 'eng-tps-fc8',
        front: 'have',
        back: 'I (　　) a pen.\n（私はペンを持っています。）',
        hint: 'I のときは have？ has？',
        explanation:
          'I は三人称単数ではないので have のまま。has は he/she/it のときだけだよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-tps-fc9',
        front: "doesn't",
        back: 'He (　　) play baseball on weekends.\n（彼は週末に野球をしません。）',
        hint: 'He（三人称単数）の「〜しない」は？',
        explanation:
          "三人称単数の否定は doesn't ＋ 動詞のもとの形。play は plays にしないよ。",
        difficulty: 'standard',
      },
      {
        id: 'eng-tps-fc10',
        front: "don't",
        back: 'They (　　) play baseball on weekends.\n（彼らは週末に野球をしません。）',
        hint: 'They は三人称単数じゃない。「〜しない」は？',
        explanation:
          "They は三人称単数ではないので don't を使うよ。doesn't ではないので注意。",
        difficulty: 'standard',
      },
      {
        id: 'eng-tps-fc11',
        front: 'Does',
        back: '(　　) she speak English?\n（彼女は英語を話しますか。）',
        hint: 'she（三人称単数）の疑問文では何を文頭に？',
        explanation:
          '三人称単数の疑問文は Does を文頭に置き、動詞はもとの形（speak）にするよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-tps-fc12',
        front: 'Do',
        back: '(　　) you speak English?\n（あなたは英語を話しますか。）',
        hint: 'you は三人称単数じゃない。疑問文では何を文頭に？',
        explanation:
          'you は三人称単数ではないので Do を使うよ。Does ではないので注意。',
        difficulty: 'standard',
      },
      {
        id: 'eng-tps-fc13',
        front: 'teaches',
        back: 'Mr. Tanaka (　　) math.\n（田中先生は数学を教えます。）',
        hint: 'teach は ch で終わるよ',
        explanation:
          '主語は he と同じ三人称単数。teach は ch で終わるので es をつけて teaches。',
        difficulty: 'standard',
      },
      {
        id: 'eng-tps-fc14',
        front: 'makes',
        back: 'My mother usually (　　) breakfast.\n（私の母はふつう朝食を作ります。）',
        hint: 'My mother は she と同じ。usually は動詞の前に置くよ',
        explanation:
          'My mother は she と同じ三人称単数。make に s をつけて makes。usually は makes の前に置くよ。',
        difficulty: 'standard',
      },
      // 例文ベース 発展（15〜20）— 疑問文の対比、s/es/ies、頻度副詞、複合
      {
        id: 'eng-tps-fc15',
        front: 'play',
        back: 'Does your sister (　　) the piano every day?\n（あなたのお姉さんは毎日ピアノをひきますか。）',
        hint: 'Does の後ろの動詞は？',
        explanation:
          'Does を使ったら動詞はもとの形（play）にするよ。plays にしないので注意。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-tps-fc16',
        front: 'Do',
        back: '(　　) you play the piano every day?\n（あなたたちは毎日ピアノをひきますか。）',
        hint: 'you は三人称単数？',
        explanation:
          'you は三人称単数ではないので Do を使うよ。Does ではないので注意。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-tps-fc17',
        front: 'draws',
        back: 'Amy usually (　　) pictures after school.\n（エイミーはふつう放課後に絵を描きます。）',
        hint: 'Amy は she と同じ。draw に何をつける？',
        explanation:
          'Amy は三人称単数。draw に s をつけて draws。usually は draws の前に置くよ。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-tps-fc18',
        front: 'get up',
        back: "He doesn't (　　) early every morning.\n（彼は毎朝早く起きません。）",
        hint: "doesn't の後ろの動詞は？",
        explanation:
          "doesn't の後ろは動詞のもとの形（get up）。gets up にしないよ。",
        difficulty: 'advanced',
      },
      {
        id: 'eng-tps-fc19',
        front: 'cries',
        back: 'The baby sometimes (　　) in the morning.\n（その赤ちゃんはときどき朝に泣きます。）',
        hint: 'cry は y で終わる。三人称単数のときどう変わる？',
        explanation:
          'The baby は it と同じ三人称単数。cry は y を i にかえて es → cries。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-tps-fc20',
        front: 'drink',
        back: 'They sometimes (　　) water in the morning.\n（彼らはときどき朝に水を飲みます。）',
        hint: 'They は三人称単数？',
        explanation:
          'They は三人称単数ではない（複数）から、動詞は drink のまま。drinks にしないよ。',
        difficulty: 'advanced',
      },
    ],
    quiz: {
      questions: [
        // 4択 基本（1〜5）
        {
          id: 'eng-tps-q1',
          question: '「彼はサッカーをします。」に合う英文を選びなさい。',
          options: [
            'He play soccer.',
            'He playing soccer.',
            'He plays soccer.',
            'He is play soccer.',
          ],
          correctIndex: 2,
          explanation: 'He が主語なので play に s をつけて plays にします。',
          difficulty: 'basic',
        },
        {
          id: 'eng-tps-q2',
          question: '「彼らは猫が好きです。」に合う英文を選びなさい。',
          options: [
            'They like cats.',
            'They likes cats.',
            'They is like cats.',
            'They does like cats.',
          ],
          correctIndex: 0,
          explanation:
            'They は三人称単数ではないので、like に s はつけません。',
          difficulty: 'basic',
        },
        {
          id: 'eng-tps-q3',
          question: '空欄に入る語を選びなさい。\nMy sister (　　) a pen.',
          options: ['have', 'haves', 'is have', 'has'],
          correctIndex: 3,
          explanation:
            'My sister は she と同じ三人称単数なので、have は has になります。',
          difficulty: 'basic',
        },
        {
          id: 'eng-tps-q4',
          question:
            '空欄に入る語を選びなさい。\n(　　) you play tennis after school?',
          options: ['Does', 'Do', 'Is', 'Are'],
          correctIndex: 1,
          explanation:
            '主語が you の疑問文では Do を使います。Does は使いません。',
          difficulty: 'basic',
        },
        {
          id: 'eng-tps-q5',
          question: '正しい英文を選びなさい。',
          options: [
            'Does Amy studies math?',
            'Do Amy study math?',
            'Is Amy study math?',
            'Does Amy study math?',
          ],
          correctIndex: 3,
          explanation:
            'Does の後は動詞のもとの形 study を使います。studies にはしません。',
          difficulty: 'basic',
        },
        // 4択 標準（6〜12）
        {
          id: 'eng-tps-q6',
          question: '「彼は水を飲みません。」に合う英文を選びなさい。',
          options: [
            "He doesn't drink water.",
            "He doesn't drinks water.",
            "He don't drink water.",
            "He isn't drink water.",
          ],
          correctIndex: 0,
          explanation:
            "doesn't の後は drink のもとの形です。別解: He does not drink water.（短縮しない形）",
          difficulty: 'standard',
        },
        {
          id: 'eng-tps-q7',
          question:
            '「私たちは週末にテニスをしません。」に合う英文を選びなさい。',
          options: [
            "We doesn't play tennis on weekends.",
            "We don't plays tennis on weekends.",
            "We don't play tennis on weekends.",
            "We aren't play tennis on weekends.",
          ],
          correctIndex: 2,
          explanation:
            "We は三人称単数ではないので don't を使い、動詞は play のままです。",
          difficulty: 'standard',
        },
        {
          id: 'eng-tps-q8',
          question: '空欄に入る語を選びなさい。\nMr. Tanaka (　　) English.',
          options: ['teach', 'teaches', 'teachs', 'teaching'],
          correctIndex: 1,
          explanation:
            'teach は ch で終わるので、es をつけて teaches にします。',
          difficulty: 'standard',
        },
        {
          id: 'eng-tps-q9',
          question:
            '空欄に入る語を選びなさい。\nThe dog (　　) to the park every day.',
          options: ['goes', 'go', 'gos', 'going'],
          correctIndex: 0,
          explanation:
            'The dog は it と同じ三人称単数なので、go は goes になります。',
          difficulty: 'standard',
        },
        {
          id: 'eng-tps-q10',
          question: '「私はノートを持っています。」に合う英文を選びなさい。',
          options: [
            'I has a notebook.',
            'I haves a notebook.',
            'I am have a notebook.',
            'I have a notebook.',
          ],
          correctIndex: 3,
          explanation: '主語が I のときは have を使います。has は使いません。',
          difficulty: 'standard',
        },
        {
          id: 'eng-tps-q11',
          question:
            '空欄に入る語を選びなさい。\n(　　) your brother read books after school?',
          options: ['Do', 'Does', 'Is', 'Are'],
          correctIndex: 1,
          explanation:
            'your brother は he と同じ三人称単数なので Does を使います。',
          difficulty: 'standard',
        },
        {
          id: 'eng-tps-q12',
          question: '正しい英文を選びなさい。',
          options: [
            'She usually wash the dishes.',
            'She washes usually the dishes.',
            'She usually washes the dishes.',
            'She usually washs the dishes.',
          ],
          correctIndex: 2,
          explanation:
            'usually は一般動詞の前に置きます。wash は washes になります。',
          difficulty: 'standard',
        },
        // 4択 発展（13〜15）
        {
          id: 'eng-tps-q13',
          question:
            '「彼らは放課後に本を読みますか。」に合う英文を選びなさい。',
          options: [
            'Do they read books after school?',
            'Does they read books after school?',
            'Do they reads books after school?',
            'Are they read books after school?',
          ],
          correctIndex: 0,
          explanation: 'They は三人称単数ではないので Do they ~? にします。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-tps-q14',
          question:
            '「その赤ちゃんはときどき朝に泣きます。」に合う英文を選びなさい。',
          options: [
            'The baby sometimes crys in the morning.',
            'The baby cries sometimes in the morning.',
            'The baby is sometimes cry in the morning.',
            'The baby sometimes cries in the morning.',
          ],
          correctIndex: 3,
          explanation:
            'cry は y を i に変えて cries にします。sometimes は一般動詞の前が基本です。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-tps-q15',
          question: '「ケンはお金を持っていません。」に合う英文を選びなさい。',
          options: [
            "Ken doesn't has money.",
            "Ken don't have money.",
            "Ken doesn't have money.",
            "Ken isn't have money.",
          ],
          correctIndex: 2,
          explanation:
            "doesn't の後は have のもとの形です。has にはしません。別解: Ken does not have money.",
          difficulty: 'advanced',
        },
        // 並べ替え 基本（16〜20）
        {
          id: 'eng-tps-q16',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼はサッカーをします。」という英文を作ろう。',
          words: ['soccer', 'plays', 'he'],
          correctOrder: [2, 1, 0],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「He plays soccer.」が正解。He は三人称単数なので play に s をつけて plays。',
          difficulty: 'basic',
        },
        {
          id: 'eng-tps-q17',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼らはサッカーをします。」という英文を作ろう。',
          words: ['soccer', 'play', 'they'],
          correctOrder: [2, 1, 0],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「They play soccer.」が正解。They は三人称単数ではないので s をつけない。',
          difficulty: 'basic',
        },
        {
          id: 'eng-tps-q18',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼女は音楽が好きです。」という英文を作ろう。',
          words: ['music', 'she', 'likes'],
          correctOrder: [1, 2, 0],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「She likes music.」が正解。She は三人称単数なので like に s をつけて likes。',
          difficulty: 'basic',
        },
        {
          id: 'eng-tps-q19',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「ケンは英語を勉強します。」という英文を作ろう。',
          words: ['English', 'studies', 'Ken'],
          correctOrder: [2, 1, 0],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「Ken studies English.」が正解。Ken は he と同じ三人称単数。study → studies（y→ies）。',
          difficulty: 'basic',
        },
        {
          id: 'eng-tps-q20',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「私の兄はペンを持っています。」という英文を作ろう。',
          words: ['a pen', 'my brother', 'has'],
          correctOrder: [1, 2, 0],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「My brother has a pen.」が正解。My brother は he と同じ三人称単数。have → has。',
          difficulty: 'basic',
        },
        // 並べ替え 標準（21〜25）
        {
          id: 'eng-tps-q21',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「私はペンを持っています。」という英文を作ろう。',
          words: ['a pen', 'I', 'have'],
          correctOrder: [1, 2, 0],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「I have a pen.」が正解。I のときは have（has ではない）。',
          difficulty: 'standard',
        },
        {
          id: 'eng-tps-q22',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼は週末に野球をしません。」という英文を作ろう。',
          words: ['baseball', 'play', 'he', 'on weekends', "doesn't"],
          correctOrder: [2, 4, 1, 0, 3],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            "「He doesn't play baseball on weekends.」が正解。doesn't の後は動詞のもとの形（play）。",
          difficulty: 'standard',
        },
        {
          id: 'eng-tps-q23',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼女は英語を話しますか。」という英文を作ろう。',
          words: ['English', 'she', 'does', 'speak'],
          correctOrder: [2, 1, 3, 0],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「Does she speak English?」が正解。Does の後は動詞のもとの形（speak）。',
          difficulty: 'standard',
        },
        {
          id: 'eng-tps-q24',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「田中先生は数学を教えます。」という英文を作ろう。',
          words: ['math', 'Mr. Tanaka', 'teaches'],
          correctOrder: [1, 2, 0],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「Mr. Tanaka teaches math.」が正解。teach は ch で終わるので es をつけて teaches。',
          difficulty: 'standard',
        },
        {
          id: 'eng-tps-q25',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「私の母はふつう朝食を作ります。」という英文を作ろう。',
          words: ['breakfast', 'usually', 'my mother', 'makes'],
          correctOrder: [2, 1, 3, 0],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「My mother usually makes breakfast.」が正解。usually は一般動詞 makes の前。',
          difficulty: 'standard',
        },
        // 並べ替え 発展（26〜30）
        {
          id: 'eng-tps-q26',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あなたのお姉さんは毎日ピアノをひきますか。」という英文を作ろう。',
          words: ['the piano', 'your sister', 'every day', 'does', 'play'],
          correctOrder: [3, 1, 4, 0, 2],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「Does your sister play the piano every day?」が正解。Does の後は plays ではなく play。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-tps-q27',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あなたたちは毎日ピアノをひきますか。」という英文を作ろう。',
          words: ['the piano', 'you', 'every day', 'do', 'play'],
          correctOrder: [3, 1, 4, 0, 2],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「Do you play the piano every day?」が正解。you は三人称単数ではないので Do。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-tps-q28',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「エイミーはふつう放課後に絵を描きます。」という英文を作ろう。',
          words: ['pictures', 'usually', 'Amy', 'after school', 'draws'],
          correctOrder: [2, 1, 4, 0, 3],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「Amy usually draws pictures after school.」が正解。usually は draws の前。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-tps-q29',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「その赤ちゃんはときどき朝に泣きます。」という英文を作ろう。',
          words: ['cries', 'the baby', 'sometimes', 'in the morning'],
          correctOrder: [1, 2, 0, 3],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「The baby sometimes cries in the morning.」が正解。cry は y を i にかえて es → cries。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-tps-q30',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼らはときどき朝に水を飲みます。」という英文を作ろう。',
          words: ['drink', 'they', 'sometimes', 'water', 'in the morning'],
          correctOrder: [1, 2, 0, 3, 4],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「They sometimes drink water in the morning.」が正解。They は三人称単数ではないので drinks にしない。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-tps-q31',
          question:
            '「ユイはよくテレビを見ます。」に合う語は？\nYui often (　) TV.',
          options: ['watch', 'watchs', 'watches', 'watchies'],
          correctIndex: 2,
          explanation:
            '主語は Yui 1人。often が入っても三単現のルールは同じで、ch で終わる watch には es を付けるよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-tps-q32',
          question:
            '「私の兄はたいてい自転車で学校へ行きます。」に合う英文は？',
          options: [
            'My brother usually go to school by bike.',
            'My brother usually goes to school by bike.',
            'My brother usually gos to school by bike.',
            'My brother is usually goes to school by bike.',
          ],
          correctIndex: 1,
          explanation:
            'usually は一般動詞の前が基本。主語が My brother なので go は goes になるよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-tps-q33',
          question:
            '主語を I から Ken に変えると？\nI sometimes study English after dinner.',
          options: [
            'Ken sometimes studys English after dinner.',
            'Ken sometimes study English after dinner.',
            'Ken sometimes studyes English after dinner.',
            'Ken sometimes studies English after dinner.',
          ],
          correctIndex: 3,
          explanation:
            'sometimes はそのまま。study は子音字＋y で終わるので、y を i に変えて es を付けるよ。',
          difficulty: 'standard',
        },
      ],
    },
    examples: {
      examples: [
        {
          id: 'eng-tps-ex1',
          question: '次の日本語を英語にしよう。\n「彼女は英語を勉強します。」',
          steps: [
            {
              title: 'Step 1: 「だれが？」をさがそう',
              content:
                '「彼女は」→ 英語で She だね。She は1人だから動詞に s をつけるよ。',
              highlight: 'She',
            },
            {
              title: 'Step 2: 「どうする？」を英語にしよう',
              content:
                '「勉強する」は study。She だから s つき形にするよ。study は y で終わるから y を i にかえて es → studies',
              highlight: 'studies',
            },
            {
              title: 'Step 3: 「何を？」をつけよう',
              content: '「英語を」は English。She studies English. の完成！',
              highlight: 'English',
            },
          ],
          answer: 'She studies English.（彼女は英語を勉強します。）',
        },
        {
          id: 'eng-tps-ex2',
          question:
            '次の文を「〜しない」の文にしよう。\nHe plays soccer.（彼はサッカーをします。）',
          steps: [
            {
              title: 'Step 1: 「だれが？」をたしかめよう',
              content: '「だれが？」→ He（彼）だね。1人の人だよ。',
              highlight: 'He',
            },
            {
              title: "Step 2: doesn't を入れよう",
              content:
                "He は1人だから「〜しない」は doesn't を使うよ。plays の s をとって play にもどそう！",
              highlight: "doesn't play",
            },
            {
              title: 'Step 3: 完成！',
              content:
                "doesn't の does にもう s のやくわりが入ってるから、動詞の s は取るんだよ。",
              highlight: "He doesn't play soccer.",
            },
          ],
          answer: "He doesn't play soccer.（彼はサッカーをしません。）",
        },
        {
          id: 'eng-tps-ex3',
          question:
            '次の文を「〜しますか？」の文にして、Yes で答えよう。\nShe speaks Japanese.（彼女は日本語を話します。）',
          steps: [
            {
              title: 'Step 1: 「だれが？」をたしかめよう',
              content:
                '「だれが？」→ She（彼女）だね。1人だから Does を使うよ。',
              highlight: 'Does',
            },
            {
              title: 'Step 2: Does を前に置こう',
              content:
                'Does を文のいちばん最初に持ってきて、speaks の s は取って speak にもどすよ。',
              highlight: 'Does she speak Japanese?',
            },
            {
              title: 'Step 3: Yes で答えよう',
              content: 'Does で聞かれたら does で答えるよ。Yes, she does.',
              highlight: 'Yes, she does.',
            },
          ],
          answer:
            'Does she speak Japanese? — Yes, she does.\n（彼女は日本語を話しますか？ — はい、話します。）',
        },
        {
          id: 'eng-tps-ex4',
          question:
            '次の単語を正しい順番にならべて英文を作ろう。\n「あなたのお母さんは朝ごはんを作りますか。」\n（does / make / your mother / breakfast）',
          steps: [
            {
              title: 'Step 1: 疑問文だから Does を最初に',
              content: '三人称単数の疑問文は Does で始めるよ。',
              highlight: 'Does',
            },
            {
              title: 'Step 2: 主語を置こう',
              content:
                '「あなたのお母さんは」= your mother。Does のすぐ後ろに置くよ。',
              highlight: 'Does your mother',
            },
            {
              title: 'Step 3: 動詞は原形！',
              content: 'Does のあとは動詞の原形だよ。make breakfast で完成！',
              highlight: 'Does your mother make breakfast?',
            },
          ],
          answer:
            'Does your mother make breakfast?\n（あなたのお母さんは朝ごはんを作りますか。）',
        },
        {
          id: 'eng-tps-ex5',
          question:
            '主語を I から Ken にかえて文を書きなおそう。\nI play soccer after school.（私は放課後サッカーをします。）',
          steps: [
            {
              title: 'Step 1: 主語をかえよう',
              content:
                'I → Ken にかえるよ。Ken は1人の人だから三人称単数だね。',
              highlight: 'Ken',
            },
            {
              title: 'Step 2: 動詞に s をつけよう',
              content: '三人称単数だから play → plays にするよ。',
              highlight: 'plays',
            },
            {
              title: 'Step 3: 残りはそのまま',
              content:
                'after school はそのまま。Ken plays soccer after school. の完成！',
              highlight: 'Ken plays soccer after school.',
            },
          ],
          answer:
            'Ken plays soccer after school.\n（ケンは放課後サッカーをします。）',
        },
        {
          id: 'eng-tps-ex6',
          question:
            '次の日本語を英語にしよう。\n「私の姉はふだん7時に朝ごはんを食べます。」',
          steps: [
            {
              title: 'Step 1: 「だれが？」をさがそう',
              content: '「私の姉は」= My sister。1人の人だから三人称単数だよ。',
              highlight: 'My sister',
            },
            {
              title: 'Step 2: 「ふだん」の位置に注意',
              content:
                '「ふだん」= usually は動詞の前に置くよ。「食べる」= eat → eats（s をつける）',
              highlight: 'usually eats',
            },
            {
              title: 'Step 3: 残りをつなげよう',
              content:
                '「朝ごはんを」= breakfast、「7時に」= at seven。文の完成！',
              highlight: 'My sister usually eats breakfast at seven.',
            },
          ],
          answer:
            'My sister usually eats breakfast at seven.\n（私の姉はふだん7時に朝ごはんを食べます。）',
        },
      ],
    },
    chatId: 'eng-third-person-singular',
  },
};
