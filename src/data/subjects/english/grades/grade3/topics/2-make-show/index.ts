import type { Topic } from '../../../../../../../data/types';

export const makeShow: Topic = {
  id: 'eng-make-show',
  eraId: 'english-grade3',
  name: 'make・show の応用',
  subtitle: 'make 人 〜 / show 人 that の使い方',
  icon: '🎭',
  order: 2,
  content: {
    explanation: {
      sections: [
        {
          title: 'make +「〜を」+「〜に」ってなに？',
          content:
            'make は「作る」だけじゃないよ。make +「〜を」にあたることば +「〜に」にあたることば で「〜を…にする / させる」という意味になるよ。「〜に」の部分には happy, sad, angry のような気持ちや状態を表すことばが入るよ。',
          keyPoints: [
            'The news made me happy. = そのニュースは私をうれしくさせました。',
            'The movie made her sad. = その映画は彼女を悲しくさせました。',
            'This song makes me excited. = この曲は私をワクワクさせます。',
          ],
        },
        {
          title: 'show / tell + 人 + that + 文',
          content:
            'show や tell のうしろに「人」+「that + 文」を続けると、「人に〜ということを示す / 伝える」という意味になるよ。that のうしろには主語 + 動詞の文がくるよ。that は省略できることも多いよ。',
          keyPoints: [
            'He showed me that it was true. = 彼は私にそれが本当だと示しました。',
            'She told me that she was busy. = 彼女は私に忙しいと言いました。',
            'that は省略OK → She told me she was busy. でも同じ意味。',
          ],
        },
      ],
    },
    videos: [],
    flashcards: [
      // FlashcardDeck では back→表面（先に見える）、front→裏面（フリップで見える）
      {
        id: 'eng-ms-fc1',
        front: 'happy',
        back: 'The news made me (　　).\n（そのニュースは私をうれしくさせました。）',
        hint: 'make +「〜を」+「〜に」。うれしいは英語で…？',
        explanation: 'make me happy で「私をうれしくさせる」だよ。',
        difficulty: 'basic',
      },
      {
        id: 'eng-ms-fc2',
        front: 'sad',
        back: 'The movie made her (　　).\n（その映画は彼女を悲しくさせました。）',
        hint: '「悲しい」は英語で…？',
        explanation: 'make her sad で「彼女を悲しくさせる」だよ。',
        difficulty: 'basic',
      },
      {
        id: 'eng-ms-fc3',
        front: 'angry',
        back: 'His words made me (　　).\n（彼のことばは私を怒らせました。）',
        hint: '「怒っている」は英語で…？',
        explanation: 'make me angry で「私を怒らせる」だよ。',
        difficulty: 'basic',
      },
      {
        id: 'eng-ms-fc4',
        front: 'made',
        back: 'The game (　　) us excited.\n（その試合は私たちをワクワクさせました。）',
        hint: '過去の話だよ。make の過去形は…？',
        explanation:
          'make の過去形は made。made us excited で「私たちをワクワクさせた」。',
        difficulty: 'basic',
      },
      {
        id: 'eng-ms-fc5',
        front: 'that',
        back: 'He showed me (　　) it was true.\n（彼は私にそれが本当だと示しました。）',
        hint: '「〜ということ」を表すつなぎのことばは？',
        explanation: 'show + 人 + that + 文 で「人に〜ということを示す」だよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-ms-fc6',
        front: 'told',
        back: 'She (　　) me that she was tired.\n（彼女は私に疲れていると言いました。）',
        hint: '「言った」は tell の過去形だよ。',
        explanation:
          'tell の過去形は told。told me that ... で「私に〜と言った」だよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-ms-fc7',
        front: 'that he was a doctor',
        back: 'She told me (　　).\n（彼女は私に彼が医者だと言いました。）',
        hint: 'that のうしろに「彼が医者だ」という文を続けよう。',
        explanation: 'that のうしろに he was a doctor という文がくるよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-ms-fc8',
        front: 'made me nervous',
        back: 'The test (　　).\n（そのテストは私を緊張させました。）',
        hint: 'make +「〜を」+「〜に」。「緊張した」は nervous。過去の話だよ。',
        explanation:
          'make の過去形 made + me + nervous で「私を緊張させた」だよ。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-ms-fc9',
        front: 'excited',
        back: 'The game made us (　　).\n（その試合は私たちをワクワクさせました。）',
        hint: '「ワクワクした」は英語で…？',
        explanation: 'made us excited で「私たちをワクワクさせた」だよ。',
        difficulty: 'basic',
      },
      {
        id: 'eng-ms-fc10',
        front: 'tired',
        back: 'The long lesson made us (　　).\n（その長い授業は私たちを疲れさせました。）',
        hint: '「疲れた」は英語で…？',
        explanation: 'made us tired で「私たちを疲れさせた」だよ。',
        difficulty: 'basic',
      },
      {
        id: 'eng-ms-fc11',
        front: 'us',
        back: 'The rain made (　　) sad.\n（雨は私たちを悲しくさせました。）',
        hint: '「私たちを」は目的格で何というかな？ we ではないよ。',
        explanation:
          '「私たちを」は目的格の us を使うよ。we は主格だから使えないよ。',
        difficulty: 'basic',
      },
      {
        id: 'eng-ms-fc12',
        front: 'them',
        back: 'Your performance made (　　) excited.\n（あなたの演技は彼らをワクワクさせました。）',
        hint: '「彼らを」は目的格で何？ they ではないよ。',
        explanation: '「彼らを」は目的格の them。they は主格だから使えないよ。',
        difficulty: 'basic',
      },
      {
        id: 'eng-ms-fc13',
        front: 'clean',
        back: 'Do you know how to make water (　　)?\n（水をきれいにする方法を知っていますか？）',
        hint: 'make + O + C。「きれいな」は形容詞で…？',
        explanation:
          'make water clean で「水をきれいにする」。cleaning や cleaned ではなく形容詞の clean だよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-ms-fc14',
        front: 'makes',
        back: 'This song (　　) me happy.\n（この曲は私をうれしくさせます。）',
        hint: '現在の話で、主語は This song（三人称単数）だよ。',
        explanation: '主語が三人称単数だから make に s をつけて makes だよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-ms-fc15',
        front: 'make',
        back: 'Using a graph can (　　) your slides more interesting.\n（グラフを使うとスライドをもっと面白くできます。）',
        hint: 'can のうしろは動詞の原形だよ。「〜にする」は…？',
        explanation: 'can のうしろは原形なので make。make + O + C の形だよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-ms-fc16',
        front: 'showed',
        back: 'He (　　) me that it was true.\n（彼は私にそれが本当だと示しました。）',
        hint: 'show の過去形は…？',
        explanation:
          'show の過去形は showed。showed me that … で「私に〜と示した」だよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-ms-fc17',
        front: 'that there are two ways',
        back: 'This map shows us (　　) to get to the park.\n（この地図は2通りの行き方があると示しています。）',
        hint: 'that のうしろに「2通りの方法がある」という文を続けよう。',
        explanation:
          'that there are two ways で「2通りの方法がある」ということ。that + 文の形だよ。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-ms-fc18',
        front: 'told us that English was important',
        back: 'The teacher (　　).\n（先生は私たちに英語は大切だと言いました。）',
        hint: 'tell + 人 + that + 文 の過去形だよ。',
        explanation:
          'told us that English was important。tell の過去形 told + 人 + that + 文 の形だよ。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-ms-fc19',
        front: 'shows',
        back: 'This movie (　　) us that good music is necessary.\n（この映画はよい音楽は必要だと示しています。）',
        hint: '現在の話で主語は This movie。show に s をつけると…？',
        explanation: '主語が三人称単数で現在形だから shows だよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-ms-fc20',
        front: 'that she liked cooking',
        back: 'She told me (　　).\n（彼女は私に料理が好きだと言いました。）',
        hint: 'that のうしろに「彼女は料理が好きだった」という文を続けよう。',
        explanation:
          'that she liked cooking で「料理が好きだということ」。that + 主語 + 動詞 の形だよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-ms-fc21',
        front: 'Her smile told me that everything was fine.',
        back: '彼女の笑顔は私にすべてうまくいっていると伝えてくれました。\nこれを英語にすると？(　　)',
        hint: 'tell + 人 + that + 文 を使おう。「笑顔」は smile。',
        explanation:
          'Her smile told me that everything was fine. 物が主語でも tell + 人 + that は使えるよ。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-ms-fc22',
        front: 'made her strong',
        back: 'Her favorite songs (　　).\n（彼女のお気に入りの曲は彼女を強くさせました。）',
        hint: 'make + 目的語 + 形容詞。「強い」は strong。過去の話だよ。',
        explanation:
          'made her strong で「彼女を強くさせた」。make の過去形 + 目的語 + 形容詞 だよ。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-ms-fc23',
        front: 'make（name や call ではない）',
        back: '「〜を…にする」の意味で使える動詞はどれ？\nmake / name / call\n→ (　　)',
        hint: '「〜を（状態）にする」は make + O + C だよ。',
        explanation:
          'make + O + C で「〜を…にする / させる」。name や call はこの形では使えないよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-ms-fc24',
        front: '形容詞が入る（happy, sad, tired, excited など）',
        back: 'make + O + C の C（補語）の位置には\nどんな品詞が入る？',
        hint: 'happily（副詞）ではなく happy（形容詞）だよ',
        explanation:
          'make + O + C の C には形容詞が入るよ。副詞（happily など）は使えないよ。',
        difficulty: 'basic',
      },
      {
        id: 'eng-ms-fc25',
        front: 'Her letter made me happy.',
        back: '「彼女の手紙は私を幸せにしました。」\nを英語にすると？',
        hint: 'make + O + C の過去形。「手紙」= letter',
        explanation: 'Her letter made me happy. made + me + happy の形だよ。',
        difficulty: 'basic',
      },
      {
        id: 'eng-ms-fc26',
        front: 'The news made him surprised.',
        back: '「その知らせは彼をびっくりさせました。」\nを英語にすると？',
        hint: 'make + O + C の過去形。「彼を」= him',
        explanation:
          'him は目的格。made him surprised で「彼をびっくりさせた」だよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-ms-fc27',
        front: 'I told them that I had a headache.',
        back: '「私は彼らに頭が痛いと言いました。」\nを英語にすると？',
        hint: 'tell + 人 + that + 文 の過去形。「彼らに」= them',
        explanation:
          'told them that I had a headache。tell + 人 + that + 文 の形だよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-ms-fc28',
        front: 'relaxed',
        back: 'This music makes me (　　).\n（この音楽は私をリラックスさせます。）',
        hint: '「リラックスした」を表す形容詞は…？',
        explanation: 'makes me relaxed で「私をリラックスさせる」だよ。',
        difficulty: 'standard',
      },
      {
        id: 'eng-ms-fc29',
        front: 'cry',
        back: 'The movie made me (　　).\n（その映画は私を泣かせました。）\n※ make + O + 原形動詞',
        hint: 'make + O + 原形動詞 で「〜に…させる」だよ',
        explanation:
          'make + O + 原形動詞（cry）で「〜を泣かせる」。crying や to cry ではないよ。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-ms-fc30',
        front: 'The experiment showed the students that water boils at 100°C.',
        back: '「その実験は生徒たちに水が100℃で沸騰すると\n示しました。」を英語にすると？',
        hint: 'show + 人 + that + 文 の過去形だよ',
        explanation:
          'showed the students that water boils at 100°C。一般的な事実は現在形だよ。',
        difficulty: 'advanced',
      },
    ],
    quiz: {
      questions: [
        {
          id: 'eng-ms-q1',
          question:
            '「The news made me (　　).（そのニュースは私をうれしくさせました。）」\nの (　　) に入るのは？',
          options: ['happy', 'happily', 'happiness', 'to happy'],
          correctIndex: 0,
          explanation:
            'make +「〜を」+「〜に」の形。「〜に」のところには happy がそのまま入るよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-ms-q2',
          question:
            '「The rain (　　) us sad.（雨は私たちを悲しくさせました。）」\nの (　　) に入るのは？',
          options: ['make', 'makes', 'making', 'made'],
          correctIndex: 3,
          explanation: '過去の話だから make の過去形 made を使うよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-ms-q3',
          question:
            '「She told me (　　) she liked English.（彼女は私に英語が好きだと言いました。）」\nの (　　) に入るのは？',
          options: ['what', 'that', 'which', 'who'],
          correctIndex: 1,
          explanation: 'tell + 人 + that + 文 で「人に〜と伝える」だよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-ms-q4',
          question: '「彼は私にそれは簡単だと示しました。」を英語にすると？',
          options: [
            'He showed me it easy.',
            'He showed that me it was easy.',
            'He showed me that it was easy.',
            'He showed that it was easy me.',
          ],
          correctIndex: 2,
          explanation:
            'show + 人 + that + 文 で「人に〜ということを示す」だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-ms-q5',
          question: '次のうち、make の使い方として正しいものは？',
          options: [
            'The music made me to happy.',
            'The music made me happily.',
            'The music made happy me.',
            'The music made me happy.',
          ],
          correctIndex: 3,
          explanation:
            'make +「〜を」+「〜に」のならび。make me happy が正しい形だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-ms-q6',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「そのニュースは私をうれしくさせました。」という英文を作ろう。',
          words: ['happy', 'me', 'made', 'the', 'news'],
          correctOrder: [3, 4, 2, 1, 0],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「The news made me happy.」が正解。The news（そのニュース）+ made（〜させた）+ me（私を）+ happy（うれしく）の順番だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-ms-q7',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼女はそれが本当だと私に見せてくれた。」という英文を完成させよう。\nShe showed me (　　)(　　)(　　)(　　).',
          words: ['was', 'it', 'true', 'that'],
          correctOrder: [3, 1, 0, 2],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「She showed me that it was true.」が正解。that（〜ということ）+ it（それが）+ was（〜だった）+ true（本当）の順番だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-ms-q8',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼のことばは彼女を悲しくさせました。」という英文を作ろう。',
          words: ['sad', 'her', 'made', 'his', 'words'],
          correctOrder: [3, 4, 2, 1, 0],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「His words made her sad.」が正解。His words（彼のことば）+ made（〜させた）+ her（彼女を）+ sad（悲しく）の順番だよ。',
          difficulty: 'advanced',
        },
        // --- 追加の選択問題 ---
        {
          id: 'eng-ms-q9',
          question:
            '「Anime songs (　　) me excited.（アニメの曲は私をワクワクさせます。）」\nの (　　) に入るのは？',
          options: ['make', 'makes', 'made', 'making'],
          correctIndex: 0,
          explanation:
            '主語が Anime songs（複数）で現在形だから make がそのまま入るよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-ms-q10',
          question:
            '「The long lesson made (　　) tired.（その長い授業は私たちを疲れさせました。）」\nの (　　) に入るのは？',
          options: ['we', 'us', 'our', 'ours'],
          correctIndex: 1,
          explanation:
            'make のうしろの「〜を」は目的格だから us だよ。we は主格だね。',
          difficulty: 'basic',
        },
        {
          id: 'eng-ms-q11',
          question:
            '「Your performance made (　　) excited.（あなたの演技は彼らをワクワクさせました。）」\nの (　　) に入るのは？',
          options: ['they', 'their', 'them', 'theirs'],
          correctIndex: 2,
          explanation: '「彼らを」は目的格の them。they は主格だよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-ms-q12',
          question:
            '「Do you know how to make water (　　)?（水をきれいにする方法を知っていますか？）」\nの (　　) に入るのは？',
          options: ['clean', 'cleaning', 'cleaned', 'to clean'],
          correctIndex: 0,
          explanation:
            'make + O + C の C には形容詞がそのまま入るよ。clean が正解。',
          difficulty: 'standard',
        },
        {
          id: 'eng-ms-q13',
          question:
            '「Using a graph can (　　) your slides more interesting.」\nの (　　) に入るのは？',
          options: ['name', 'call', 'make', 'give'],
          correctIndex: 2,
          explanation:
            'make + O + C で「〜をもっと面白くする」。can のうしろは動詞の原形だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-ms-q14',
          question:
            '「(　　) songs make me happy.（彼女の曲は私をうれしくさせます。）」\nの (　　) に入るのは？',
          options: ['Her', 'She', 'Hers', 'Herself'],
          correctIndex: 0,
          explanation: 'songs を修飾するには所有格の Her を使うよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-ms-q15',
          question:
            '「This movie (　　) us that good music is necessary.」\nの (　　) に入るのは？',
          options: ['show', 'shows', 'showed', 'showing'],
          correctIndex: 1,
          explanation:
            '主語が This movie（三人称単数）で現在形だから shows だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-ms-q16',
          question:
            '「The data (　　) us that the plan worked.」\nの (　　) に入るのは？',
          options: ['show', 'shows', 'showed', 'shown'],
          correctIndex: 2,
          explanation:
            'worked が過去形なので、主節も過去形の showed にするよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-ms-q17',
          question: '次のうち、make + O + C の文として正しいものは？',
          options: [
            'The music made me to happy.',
            'The music made me happily.',
            'The music made happy me.',
            'The music made me happy.',
          ],
          correctIndex: 3,
          explanation: 'make + 目的語 + 形容詞 の語順。to や副詞は入らないよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-ms-q18',
          question:
            '「先生は私たちに、その問題が簡単だと示しました。」に合うのは？',
          options: [
            'The teacher showed we that the problem was easy.',
            'The teacher showed us that the problem was easy.',
            'The teacher showed us that was the problem easy.',
            'The teacher showed our that the problem was easy.',
          ],
          correctIndex: 1,
          explanation:
            'showed の後の「私たちに」は us。that の後ろは the problem was easy の語順です。',
          difficulty: 'standard',
        },
        {
          id: 'eng-ms-q19',
          question:
            '「Jogging (　　) me tired.（ジョギングは私を疲れさせます。）」\nの (　　) に入るのは？',
          options: ['make', 'made', 'making', 'makes'],
          correctIndex: 3,
          explanation:
            '主語が Jogging（三人称単数扱い）で現在形だから makes だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-ms-q20',
          question:
            '「She told me (　　) she was a doctor.（彼女は私に医者だと言いました。）」\nの (　　) に入るのは？',
          options: ['what', 'which', 'that', 'who'],
          correctIndex: 2,
          explanation:
            'tell + 人 + that + 文 で「人に〜と伝える」。that がつなぎのことばだよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-ms-q21',
          question:
            '次のうち、show + 人 + that + 文 の that を省略できるものは？',
          options: [
            'どの文でも省略できない',
            'show の文では省略できるが tell では省略できない',
            'tell の文では省略できるが show では省略できない',
            'show でも tell でも that は省略できる',
          ],
          correctIndex: 3,
          explanation:
            'show + 人 + that + 文 でも tell + 人 + that + 文 でも that は省略OKだよ。',
          difficulty: 'advanced',
        },
        // --- 追加の並べ替え問題 ---
        {
          id: 'eng-ms-q22',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「その映画は彼女を悲しくさせました。」という英文を作ろう。',
          words: ['her', 'the', 'sad', 'movie', 'made'],
          correctOrder: [1, 3, 4, 0, 2],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「The movie made her sad.」が正解。The movie + made + her + sad の順番だよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-ms-q23',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「この曲は私たちを元気にさせます。」という英文を作ろう。',
          words: ['us', 'makes', 'this', 'happy', 'song'],
          correctOrder: [2, 4, 1, 0, 3],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「This song makes us happy.」が正解。This song + makes + us + happy の順番だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-ms-q24',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼女は私に忙しいと言いました。」という英文を作ろう。',
          words: ['told', 'was', 'she', 'me', 'that', 'busy', 'she'],
          correctOrder: [2, 0, 3, 4, 6, 1, 5],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「She told me that she was busy.」が正解。She + told + me + that + she + was + busy の順番だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-ms-q25',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「アニメの曲は私をワクワクさせます。」という英文を作ろう。',
          words: ['excited', 'make', 'songs', 'me', 'anime'],
          correctOrder: [4, 2, 1, 3, 0],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「Anime songs make me excited.」が正解。Anime songs + make + me + excited の順番だよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-ms-q26',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「先生は私たちに英語は大切だと言いました。」という英文を完成させよう。\nThe teacher (　　)(　　)(　　)(　　)(　　)(　　).',
          words: ['was', 'that', 'us', 'told', 'English', 'important'],
          correctOrder: [3, 2, 1, 4, 0, 5],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「The teacher told us that English was important.」が正解。told + us + that + English + was + important の順番だよ。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-ms-q27',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「ジョギングは私を疲れさせます。」という英文を作ろう。',
          words: ['me', 'makes', 'jogging', 'tired'],
          correctOrder: [2, 1, 0, 3],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「Jogging makes me tired.」が正解。Jogging + makes + me + tired の順番だよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-ms-q28',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「この本は私に夢は大切だと示しています。」という英文を完成させよう。\nThis book (　　)(　　)(　　)(　　)(　　)(　　).',
          words: ['important', 'that', 'me', 'are', 'shows', 'dreams'],
          correctOrder: [4, 2, 1, 5, 3, 0],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「This book shows me that dreams are important.」が正解。shows + me + that + dreams + are + important の順番だよ。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-ms-q29',
          question: '次の文のまちがいはどれ？\n「The movie made me happily.」',
          options: [
            'movie を film にすべき',
            'made を makes にすべき',
            'happily を happy にすべき',
            'me を I にすべき',
          ],
          correctIndex: 2,
          explanation:
            'make + O + C の C には形容詞が入るよ。副詞の happily ではなく happy が正しいよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-ms-q30',
          question:
            '次の文のまちがいはどれ？\n「She told that me she was a teacher.」',
          options: [
            'told を said にすべき',
            'that me を me that にすべき',
            'she を her にすべき',
            'teacher を a teacher にすべき',
          ],
          correctIndex: 1,
          explanation:
            'tell + 人 + that + 文 の語順。人（me）が that より先にくるよ。me that が正しいよ。',
          difficulty: 'standard',
        },
        {
          id: 'eng-ms-q31',
          question:
            '次の文のまちがいはどれ？\n「The news made they surprised.」',
          options: [
            'The を A にすべき',
            'made を makes にすべき',
            'they を them にすべき',
            'surprised を surprising にすべき',
          ],
          correctIndex: 2,
          explanation:
            '目的語には目的格を使うよ。they（主格）ではなく them（目的格）が正しいよ。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-ms-q32',
          question:
            '「The movie made me (　　).（その映画は私を泣かせました。）」\nの (　　) に入るのは？',
          options: ['crying', 'to cry', 'cry', 'cried'],
          correctIndex: 2,
          explanation:
            'make + O + 原形動詞 で「〜に…させる」。cry がそのまま入るよ。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-ms-q33',
          question:
            '「その実験は生徒たちに水は100℃で沸騰すると示しました。」を英語にすると？',
          options: [
            'The experiment showed that the students water boils at 100°C.',
            'The experiment showed the students that water boils at 100°C.',
            'The experiment told the students water boils at 100°C that.',
            'The experiment the students showed that water boils at 100°C.',
          ],
          correctIndex: 1,
          explanation:
            'show + 人 + that + 文 の語順だよ。一般的な事実は現在形（boils）を使うよ。',
          difficulty: 'advanced',
        },
      ],
    },
    examples: {
      examples: [
        {
          id: 'eng-ms-ex1',
          question:
            '次の日本語を英語にしよう。\n「その映画は私を悲しくさせました。」',
          steps: [
            {
              title: 'Step 1: make の形を選ぼう',
              content:
                '「させました」→ 過去の話だから make の過去形 made を使うよ。',
              highlight: 'made',
            },
            {
              title: 'Step 2:「〜を」にあたることばを入れよう',
              content: '「私を」は英語で me だよ。made のうしろに置こう。',
              highlight: 'made me',
            },
            {
              title: 'Step 3:「〜に」にあたることばを入れよう',
              content: '「悲しく」は英語で sad。これで made me sad の完成！',
              highlight: 'sad',
            },
          ],
          answer:
            'The movie made me sad.\n（その映画は私を悲しくさせました。）',
        },
        {
          id: 'eng-ms-ex2',
          question:
            '次の日本語を英語にしよう。\n「彼女は私に自分は忙しいと言いました。」',
          steps: [
            {
              title: 'Step 1: tell の形を選ぼう',
              content:
                '「言いました」→ 過去の話だから tell の過去形 told を使うよ。',
              highlight: 'told',
            },
            {
              title: 'Step 2:「誰に」と「that」を入れよう',
              content:
                '「私に」は me。そのうしろに that を置くよ。told me that …',
              highlight: 'told me that',
            },
            {
              title: 'Step 3: that のうしろに文を続けよう',
              content:
                '「自分は忙しい」→ she was busy。that she was busy で完成！',
              highlight: 'she was busy',
            },
          ],
          answer:
            'She told me that she was busy.\n（彼女は私に自分は忙しいと言いました。）',
        },
        {
          id: 'eng-ms-ex3',
          question:
            '次の日本語を英語にしよう。\n「この曲は私たちを元気にさせます。」',
          steps: [
            {
              title: 'Step 1: make の形を選ぼう',
              content:
                '「させます」→ 現在の話。主語は This song（1つ）だから makes を使うよ。',
              highlight: 'makes',
            },
            {
              title: 'Step 2:「〜を」にあたることばを入れよう',
              content: '「私たちを」は英語で us。makes のうしろに置こう。',
              highlight: 'makes us',
            },
            {
              title: 'Step 3:「〜に」にあたることばを入れよう',
              content:
                '「元気な」は happy や cheerful。ここでは happy を使おう。',
              highlight: 'happy',
            },
          ],
          answer:
            'This song makes us happy.\n（この曲は私たちを元気にさせます。）',
        },
        {
          id: 'eng-ms-ex4',
          question:
            '次の日本語を英語にしよう。\n「彼は私にそれが本当だと示しました。」',
          steps: [
            {
              title: 'Step 1: show の形を選ぼう',
              content:
                '「示しました」→ 過去の話だから show の過去形 showed を使うよ。',
              highlight: 'showed',
            },
            {
              title: 'Step 2:「誰に」と「that」を入れよう',
              content:
                '「私に」は me。そのうしろに that を置くよ。showed me that …',
              highlight: 'showed me that',
            },
            {
              title: 'Step 3: that のうしろに文を続けよう',
              content:
                '「それが本当だ」→ it was true。showed me that it was true で完成！',
              highlight: 'it was true',
            },
          ],
          answer:
            'He showed me that it was true.\n（彼は私にそれが本当だと示しました。）',
        },
        {
          id: 'eng-ms-ex5',
          question:
            '次の日本語を英語にしよう。\n「その長い授業は私たちを疲れさせました。」',
          steps: [
            {
              title: 'Step 1: make の形を選ぼう',
              content:
                '「させました」→ 過去の話だから make の過去形 made を使うよ。',
              highlight: 'made',
            },
            {
              title: 'Step 2:「〜を」にあたることばを入れよう',
              content: '「私たちを」は目的格の us。we ではなく us を使うよ。',
              highlight: 'made us',
            },
            {
              title: 'Step 3:「〜に」にあたることばを入れよう',
              content: '「疲れた」は形容詞の tired。made us tired で完成！',
              highlight: 'tired',
            },
          ],
          answer:
            'The long lesson made us tired.\n（その長い授業は私たちを疲れさせました。）',
        },
        {
          id: 'eng-ms-ex6',
          question:
            '次の日本語を英語にしよう。\n「この映画は私たちによい音楽は必要だと示しています。」',
          steps: [
            {
              title: 'Step 1: show の形を選ぼう',
              content:
                '「示しています」→ 現在の話で主語は This movie（三人称単数）だから shows を使うよ。',
              highlight: 'shows',
            },
            {
              title: 'Step 2:「誰に」と「that」を入れよう',
              content:
                '「私たちに」は us。うしろに that を置いて shows us that …',
              highlight: 'shows us that',
            },
            {
              title: 'Step 3: that のうしろに文を続けよう',
              content:
                '「よい音楽は必要だ」→ good music is necessary。これで完成！',
              highlight: 'good music is necessary',
            },
          ],
          answer:
            'This movie shows us that good music is necessary.\n（この映画は私たちによい音楽は必要だと示しています。）',
        },
      ],
    },
    chatId: 'eng-make-show',
  },
};
