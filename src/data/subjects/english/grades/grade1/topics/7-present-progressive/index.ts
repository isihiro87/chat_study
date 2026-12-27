import type { Topic } from '../../../../../../../data/types';

export const presentProgressive: Topic = {
  id: 'eng-present-progressive',
  eraId: 'english-grade1',
  name: '現在進行形',
  subtitle: 'be動詞 + 〜ing で「今〜している」',
  icon: '🏃',
  order: 9,
  content: {
    explanation: {
      sections: [
        {
          title: '「今〜しているところ」の言い方',
          content:
            '「今まさにしているところ」と言いたいときは、be動詞 + 動詞ing の形にするよ。この形を現在進行形（今していることを表す形）と呼ぶんだ。be動詞は「だれが」で am / is / are を使い分けるよ。',
          keyPoints: [
            'I am playing tennis. = 私は今テニスをしています。',
            'He is reading a book. = 彼は今本を読んでいます。',
            'They are studying English. = 彼らは今英語を勉強しています。',
          ],
        },
        {
          title: 'ing のつけ方と否定文・疑問文',
          content:
            '動詞に ing をつけるとき、ふつうはそのまま ing をつけるよ。e で終わる動詞は e をとって ing（make → making）。「短い母音 + 子音」で終わるときは子音を重ねて ing（run → running）。否定文・疑問文はbe動詞のときと同じやり方だよ。',
          keyPoints: [
            'ふつう: play → playing / read → reading',
            'e で終わる: make → making / use → using',
            '子音を重ねる: run → running / swim → swimming',
            '「〜していない」: He is not sleeping.',
            '「〜していますか？」: Is he sleeping? — Yes, he is.',
          ],
        },
      ],
    },
    videos: [],
    flashcards: [
      // 例文ベース 基本（fc1〜7）
      {
        id: 'eng-pp-fc1',
        front: 'watching',
        back: 'I am (　　) TV now.\n（私は今、テレビを見ています。）',
        hint: '「今〜している」は be動詞 + 動詞ing。watch の ing形は？',
        explanation:
          'I には am。watch の ing形は watching。I am watching TV now.',
        difficulty: 'basic',
      },
      {
        id: 'eng-pp-fc2',
        front: 'is',
        back: 'He (　　) reading a book now.\n（彼は今、本を読んでいます。）',
        hint: 'he のときの be動詞は？',
        explanation: 'he には is を使う。He is reading a book now.',
        difficulty: 'basic',
      },
      {
        id: 'eng-pp-fc3',
        front: 'eating',
        back: 'She is (　　) lunch now.\n（彼女は今、昼食を食べています。）',
        hint: 'eat の ing形は？',
        explanation:
          'eat はそのまま ing をつけて eating。She is eating lunch now. ／ 別解: having（have lunch =「昼食を食べる」の意味で have を使う言い方もあるので having lunch も自然な英語）。',
        difficulty: 'basic',
      },
      {
        id: 'eng-pp-fc4',
        front: 'are',
        back: 'We (　　) playing soccer now.\n（私たちは今、サッカーをしています。）',
        hint: 'we のときの be動詞は？',
        explanation: 'we には are を使う。We are playing soccer now.',
        difficulty: 'basic',
      },
      {
        id: 'eng-pp-fc5',
        front: 'are',
        back: 'They (　　) listening to music now.\n（彼らは今、音楽を聞いています。）',
        hint: 'they のときの be動詞は？',
        explanation: 'they には are を使う。listen は listen to ~ の形。',
        difficulty: 'basic',
      },
      {
        id: 'eng-pp-fc6',
        front: 'writing',
        back: 'I am (　　) a letter now.\n（私は今、手紙を書いています。）',
        hint: 'write の ing形は？（e で終わる動詞のルール）',
        explanation:
          'write は e をとって writing。e で終わる動詞は e を取って ing。',
        difficulty: 'basic',
      },
      {
        id: 'eng-pp-fc7',
        front: 'running',
        back: 'The dog is (　　) now.\n（その犬は今、走っています。）',
        hint: 'run の ing形は？（短い母音 + 子音のルール）',
        explanation:
          'run は n を重ねて running。短い母音 + 子音で終わる動詞は子音を重ねて ing。',
        difficulty: 'basic',
      },
      // 例文ベース 標準（fc8〜14）
      {
        id: 'eng-pp-fc8',
        front: 'Are',
        back: '(　　) you studying English now? — Yes, I am.\n（あなたは今、英語を勉強していますか。— はい、しています。）',
        hint: 'you の疑問文では何を文頭に？',
        explanation:
          '疑問文は be動詞を前に。you には are。答えは Yes, I am.（you → I に変える）。',
        difficulty: 'standard',
      },
      {
        id: 'eng-pp-fc9',
        front: 'is not',
        back: 'She (　　) playing the piano now.\n（彼女は今、ピアノを弾いていません。）',
        hint: '否定文は be動詞 + 何 + ing？',
        explanation: "否定文は be動詞 + not + ing。is not = isn't（短縮形）。",
        difficulty: 'standard',
      },
      {
        id: 'eng-pp-fc10',
        front: 'swimming',
        back: "Are they (　　) in the park now? — No, they aren't.\n（彼らは今、公園で泳いでいますか。— いいえ、泳いでいません。）",
        hint: 'swim の ing形は？',
        explanation:
          "swim は m を重ねて swimming。Are they ~? の答えは Yes, they are. / No, they aren't.",
        difficulty: 'standard',
      },
      {
        id: 'eng-pp-fc11',
        front: 'plays',
        back: 'He (　　) tennis every day.\n（彼は毎日テニスをします。）',
        hint: 'every day はふだんの習慣。動詞は何形？',
        explanation:
          'every day はふだんのことなので現在形。He は三人称単数なので plays。',
        difficulty: 'standard',
      },
      {
        id: 'eng-pp-fc12',
        front: 'is playing',
        back: 'He (　　) (　　) tennis now.\n（彼は今、テニスをしています。）',
        hint: 'now は今していること。be動詞 + ing は？',
        explanation:
          'now は今していることなので現在進行形。He には is、play は playing で is playing。',
        difficulty: 'standard',
      },
      {
        id: 'eng-pp-fc13',
        front: 'using',
        back: 'She is (　　) her notebook now.\n（彼女は今、彼女のノートを使っています。）',
        hint: 'use の ing形は？（e で終わる）',
        explanation: 'use は e をとって using。her は「彼女の」（所有格）。',
        difficulty: 'standard',
      },
      {
        id: 'eng-pp-fc14',
        front: 'Is',
        back: '(　　) he cooking dinner now? — Yes, he is.\n（彼は今、夕食を作っていますか。— はい、作っています。）',
        hint: 'he の疑問文では何を文頭に？',
        explanation:
          "he には is。疑問文は Is を文頭に。Is he ~? の答えは Yes, he is. / No, he isn't. ／ 別解: cooking の代わりに making も可（make dinner も「夕食を作る」の自然な表現）。",
        difficulty: 'standard',
      },
      // 例文ベース 発展（fc15〜20）
      {
        id: 'eng-pp-fc15',
        front: 'are',
        back: 'What (　　) they reading in the library now?\n（彼らは今、図書館で何を読んでいますか。）',
        hint: 'they のときの be動詞は？',
        explanation: 'What + be動詞 + 主語 + ing? の語順。they には are。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-pp-fc16',
        front: 'Where',
        back: '(　　) is your brother running now?\n（あなたのお兄さんは今、どこで走っていますか。）',
        hint: '「どこ」を表す疑問詞は？',
        explanation:
          'Where + is + 主語 + ing? の語順。your brother は he と同じなので is。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-pp-fc17',
        front: 'studying',
        back: 'I am not (　　) math now. I am studying English.\n（私は今、数学を勉強していません。英語を勉強しています。）',
        hint: 'study の ing形は？',
        explanation:
          'study はそのまま ing をつけて studying。否定文と肯定文の組み合わせ。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-pp-fc18',
        front: 'go',
        back: 'The students (　　) to school every morning.\n（その生徒たちは毎朝、学校へ行きます。）',
        hint: 'every morning はふだんのこと。students は複数。動詞は？',
        explanation:
          'every morning はふだんなので現在形。students は複数なので s をつけずに go。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-pp-fc19',
        front: 'are going',
        back: 'The students (　　) (　　) to school now.\n（その生徒たちは今、学校へ行っています。）',
        hint: 'now は今のこと。students は複数。be動詞 + ing は？',
        explanation:
          'now があるので現在進行形。students は複数なので are、go の ing形は going。',
        difficulty: 'advanced',
      },
      {
        id: 'eng-pp-fc20',
        front: 'washing',
        back: "Is your father (　　) the car now? — No, he isn't.\n（あなたのお父さんは今、車を洗っていますか。— いいえ、洗っていません。）",
        hint: 'wash の ing形は？',
        explanation:
          'wash はそのまま ing をつけて washing。your father は he と同じなので答えは he を使う。 ／ 別解: cleaning も可（clean the car =「車をきれいにする／洗う」の自然な表現）。',
        difficulty: 'advanced',
      },
    ],
    quiz: {
      questions: [
        // 4択 基本（q1〜5）
        {
          id: 'eng-pp-q1',
          question: '「私は今、夕食を食べています。」に合う英文を選びなさい。',
          options: [
            'I eating dinner now.',
            'I am eat dinner now.',
            'I am eating dinner now.',
            'I eats dinner now.',
          ],
          correctIndex: 2,
          explanation:
            '現在進行形は am / is / are + 動詞ing。I には am、eat の ing形は eating。',
          difficulty: 'basic',
        },
        {
          id: 'eng-pp-q2',
          question:
            '空所に入る語を選びなさい。\nMy sister is (　　) a picture now.',
          options: ['drawing', 'draw', 'draws', 'drew'],
          correctIndex: 0,
          explanation: 'is の後は動詞の ing形。draw → drawing。',
          difficulty: 'basic',
        },
        {
          id: 'eng-pp-q3',
          question:
            '空所に入る語を選びなさい。\nThey (　　) playing baseball now.',
          options: ['am', 'is', 'be', 'are'],
          correctIndex: 3,
          explanation: 'They には are を使う。',
          difficulty: 'basic',
        },
        {
          id: 'eng-pp-q4',
          question: 'run の ing形として正しいものを選びなさい。',
          options: ['runing', 'running', 'runying', 'rune'],
          correctIndex: 1,
          explanation: 'run は短い母音 + 子音なので n を重ねて running。',
          difficulty: 'basic',
        },
        {
          id: 'eng-pp-q5',
          question: 'use の ing形として正しいものを選びなさい。',
          options: ['useing', 'uses', 'using', 'ussing'],
          correctIndex: 2,
          explanation: 'use は語尾の e をとって using。',
          difficulty: 'basic',
        },
        // 4択 標準（q6〜11）
        {
          id: 'eng-pp-q6',
          question:
            '「彼は今、テレビを見ていません。」に合う英文を選びなさい。',
          options: [
            "He isn't watching TV now.",
            "He doesn't watching TV now.",
            "He isn't watch TV now.",
            'He not watching TV now.',
          ],
          correctIndex: 0,
          explanation:
            "現在進行形の否定文は be動詞 + not + ing。isn't は is not の短縮形。別解: He is not watching TV now.",
          difficulty: 'standard',
        },
        {
          id: 'eng-pp-q7',
          question:
            '空所に入る語を選びなさい。\n(　　) you studying Japanese now?',
          options: ['Do', 'Are', 'Is', 'Does'],
          correctIndex: 1,
          explanation: '現在進行形の疑問文は be動詞を前に出す。you には are。',
          difficulty: 'standard',
        },
        {
          id: 'eng-pp-q8',
          question: 'Are they making lunch now? — Yes, (　　).',
          options: ['they do', 'they are', 'they is', 'they can'],
          correctIndex: 1,
          explanation:
            'Are they ~? には Yes, they are. と答える。疑問文と答えの be動詞をそろえる。',
          difficulty: 'standard',
        },
        {
          id: 'eng-pp-q9',
          question:
            '空所に入る語を選びなさい。\nWhat (　　) your father doing now?',
          options: ['are', 'do', 'is', 'does'],
          correctIndex: 2,
          explanation: 'your father は he と同じ扱いなので is を使う。',
          difficulty: 'standard',
        },
        {
          id: 'eng-pp-q10',
          question: '空所に入る語を選びなさい。\nShe (　　) English every day.',
          options: ['is studying', 'study', 'studies', 'studying'],
          correctIndex: 2,
          explanation:
            'every day はふだんのことなので現在形。She が主語なので studies。',
          difficulty: 'standard',
        },
        {
          id: 'eng-pp-q11',
          question: '空所に入る語を選びなさい。\nShe is (　　) her book now.',
          options: ['reading', 'reads', 'read', 'is read'],
          correctIndex: 0,
          explanation:
            '現在進行形では be動詞の後に ing形を置く。主語が she でも reads にはしない。',
          difficulty: 'standard',
        },
        // 4択 発展（q12〜15）
        {
          id: 'eng-pp-q12',
          question: '「彼は学生です。」に合う英文を選びなさい。',
          options: [
            'He is studying.',
            'He is a student.',
            'He does a student.',
            'He are a student.',
          ],
          correctIndex: 1,
          explanation:
            'これは「今〜している」ではなく be動詞文。is + 名詞 の形にする。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-pp-q13',
          question:
            '空所に入る語を選びなさい。\nWhere are they (　　) soccer now?',
          options: ['play', 'plays', 'playing', 'played'],
          correctIndex: 2,
          explanation: '疑問詞があっても現在進行形は are + ing。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-pp-q14',
          question:
            '「彼女は今、彼女のお弁当を食べています。」に合う英文を選びなさい。',
          options: [
            'She eats her lunch now.',
            'She is eating her lunch now.',
            'Her is eating she lunch now.',
            'She eating her lunch now.',
          ],
          correctIndex: 1,
          explanation:
            'now は今していることなので現在進行形。her は「彼女の」（所有格）。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-pp-q15',
          question: '次の英文のうち正しいものを選びなさい。',
          options: [
            'Ken is plays tennis now.',
            'Ken plays tennis now.',
            'Ken playing tennis now.',
            'Ken is playing tennis now.',
          ],
          correctIndex: 3,
          explanation:
            '現在進行形は is + playing。進行形では plays のように s をつけない。',
          difficulty: 'advanced',
        },
        // 並べ替え 基本（q16〜19）
        {
          id: 'eng-pp-q16',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「私は今、水を飲んでいます。」という英文を作ろう。',
          words: ['am', 'drinking', 'I', 'water', 'now'],
          correctOrder: [2, 0, 1, 3, 4],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「I am drinking water now.」が正解。I am + ing の語順。',
          difficulty: 'basic',
        },
        {
          id: 'eng-pp-q17',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼女は今、ケーキを作っています。」という英文を作ろう。',
          words: ['making', 'now', 'a cake', 'she', 'is'],
          correctOrder: [3, 4, 0, 2, 1],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「She is making a cake now.」が正解。make は e をとって making。',
          difficulty: 'basic',
        },
        {
          id: 'eng-pp-q18',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼らは今、走っています。」という英文を作ろう。',
          words: ['running', 'are', 'they', 'now'],
          correctOrder: [2, 1, 0, 3],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「They are running now.」が正解。run は n を重ねて running。',
          difficulty: 'basic',
        },
        {
          id: 'eng-pp-q19',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「私たちは今、音楽を聞いています。」という英文を作ろう。',
          words: ['music', 'listening', 'are', 'we', 'to', 'now'],
          correctOrder: [3, 2, 1, 4, 0, 5],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「We are listening to music now.」が正解。listen は listen to ~ の形で使う。',
          difficulty: 'basic',
        },
        // 並べ替え 標準（q20〜26）
        {
          id: 'eng-pp-q20',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あなたは今、英語を書いていますか。」という英文を作ろう。',
          words: ['you', 'writing', 'English', 'are', 'now'],
          correctOrder: [3, 0, 1, 2, 4],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「Are you writing English now?」が正解。疑問文は Are you + ing ~? の語順。',
          difficulty: 'standard',
        },
        {
          id: 'eng-pp-q21',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼は今、昼食を食べていません。」という英文を作ろう。',
          words: ["isn't", 'he', 'lunch', 'eating', 'now'],
          correctOrder: [1, 0, 3, 2, 4],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            "「He isn't eating lunch now.」が正解。isn't は is not の短縮形。別解: He is not eating lunch now.",
          difficulty: 'standard',
        },
        {
          id: 'eng-pp-q22',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼女は今、何を読んでいますか。」という英文を作ろう。',
          words: ['is', 'reading', 'what', 'she', 'now'],
          correctOrder: [2, 0, 3, 1, 4],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「What is she reading now?」が正解。What + is + 主語 + ing の語順。',
          difficulty: 'standard',
        },
        {
          id: 'eng-pp-q23',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あなたたちは今、公園で泳いでいますか。」という英文を作ろう。',
          words: ['swimming', 'in', 'are', 'you', 'the park', 'now'],
          correctOrder: [2, 3, 0, 1, 4, 5],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「Are you swimming in the park now?」が正解。you には are。swim は swimming。',
          difficulty: 'standard',
        },
        {
          id: 'eng-pp-q24',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼は毎日、数学を勉強します。」という英文を作ろう。',
          words: ['math', 'studies', 'he', 'every day'],
          correctOrder: [2, 1, 0, 3],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「He studies math every day.」が正解。every day はふだんのことなので現在形。he が主語なので studies。',
          difficulty: 'standard',
        },
        {
          id: 'eng-pp-q25',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼は今、数学を勉強しています。」という英文を作ろう。',
          words: ['studying', 'he', 'math', 'is', 'now'],
          correctOrder: [1, 3, 0, 2, 4],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「He is studying math now.」が正解。now は今していることなので現在進行形。',
          difficulty: 'standard',
        },
        {
          id: 'eng-pp-q26',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼女は今、彼女のかばんを使っています。」という英文を作ろう。',
          words: ['her', 'using', 'is', 'bag', 'she', 'now'],
          correctOrder: [4, 2, 1, 0, 3, 5],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「She is using her bag now.」が正解。use は e をとって using、her は「彼女の」。',
          difficulty: 'standard',
        },
        // 並べ替え 発展（q27〜30）
        {
          id: 'eng-pp-q27',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「その少年たちは今、図書館で本を読んでいます。」という英文を作ろう。',
          words: [
            'are',
            'books',
            'the boys',
            'reading',
            'in the library',
            'now',
          ],
          correctOrder: [2, 0, 3, 1, 4, 5],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            '「The boys are reading books in the library now.」が正解。主語が複数なので are。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-pp-q28',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「あなたのお母さんは今、どこで料理をしていますか。」という英文を作ろう。',
          words: ['your mother', 'where', 'cooking', 'is', 'now'],
          correctOrder: [1, 3, 0, 2, 4],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「Where is your mother cooking now?」が正解。Where + is + 主語 + ing の語順。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-pp-q29',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「彼らは今、サッカーをしていません。」という英文を作ろう。',
          words: ["aren't", 'they', 'playing', 'soccer', 'now'],
          correctOrder: [1, 0, 2, 3, 4],
          punctuation: '.',
          options: [],
          correctIndex: -1,
          explanation:
            "「They aren't playing soccer now.」が正解。否定文は are not + ing。aren't は are not の短縮形。別解: They are not playing soccer now.",
          difficulty: 'advanced',
        },
        {
          id: 'eng-pp-q30',
          type: 'reorder',
          question:
            '次の単語を正しい順番にならべて、\n「その生徒たちは今、学校へ行っていますか。」という英文を作ろう。',
          words: ['going', 'the students', 'to school', 'are', 'now'],
          correctOrder: [3, 1, 0, 2, 4],
          punctuation: '?',
          options: [],
          correctIndex: -1,
          explanation:
            '「Are the students going to school now?」が正解。疑問文では are を主語の前に出す。',
          difficulty: 'advanced',
        },
        {
          id: 'eng-pp-q31',
          question: '「あなたは今、何をしていますか。」に合う英文は？',
          options: [
            'What you are doing now?',
            'What are you do now?',
            'What are you doing now?',
            'What do you doing now?',
          ],
          correctIndex: 2,
          explanation:
            'What の後は are you doing の順。現在進行形の疑問文では be動詞を主語の前に出すよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-pp-q32',
          question:
            '場所をたずねる語を選ぼう。\n(　) is Aya studying? — In the library.',
          options: ['What', 'Where', 'When', 'Who'],
          correctIndex: 1,
          explanation:
            'In the library は「図書館で」。場所をたずねる Where で始めるよ。',
          difficulty: 'basic',
        },
        {
          id: 'eng-pp-q33',
          question:
            '「彼らは何を作っていますか。」に合う表現は？\nWhat (　) now?',
          options: [
            'are they making',
            'they are making',
            'is they making',
            'do they making',
          ],
          correctIndex: 0,
          explanation:
            '主語が they なので are を使うよ。疑問文は are they making の順だよ。',
          difficulty: 'standard',
        },
      ],
    },
    examples: {
      examples: [
        {
          id: 'eng-pp-ex1',
          question:
            '次の日本語を英語にしよう。\n「私は今英語を勉強しています。」',
          steps: [
            {
              title: 'Step 1: 「だれが？」をさがそう',
              content: '「私は」→ 英語で I だね。I のときのbe動詞は am だよ。',
              highlight: 'I am',
            },
            {
              title: 'Step 2: 「勉強している」を ing 形にしよう',
              content:
                '「勉強する」は study。そのまま ing をつけて studying だよ。',
              highlight: 'studying',
            },
            {
              title: 'Step 3: のこりをつけよう',
              content:
                '「英語を」は English。「今」は now で文のおわりにつけるよ。',
              highlight: 'English now',
            },
          ],
          answer: 'I am studying English now.（私は今英語を勉強しています。）',
        },
        {
          id: 'eng-pp-ex2',
          question:
            '次の文を「〜していない」の文にしよう。\nShe is watching TV.（彼女はテレビを見ています。）',
          steps: [
            {
              title: 'Step 1: be動詞をさがそう',
              content: 'She is watching TV. の中でbe動詞は is だね。',
              highlight: 'is',
            },
            {
              title: 'Step 2: is のうしろに not をつけよう',
              content: '「〜していない」はbe動詞のうしろに not をつけるだけ！',
              highlight: 'is not',
            },
            {
              title: 'Step 3: 完成！',
              content:
                'She is not watching TV. これで「見ていない」の文の完成！',
              highlight: 'She is not watching TV.',
            },
          ],
          answer: 'She is not watching TV.（彼女はテレビを見ていません。）',
        },
        {
          id: 'eng-pp-ex3',
          question:
            '次の文を「〜していますか？」の文にして、Yes で答えよう。\nThey are playing soccer.（彼らはサッカーをしています。）',
          steps: [
            {
              title: 'Step 1: be動詞をさがそう',
              content: 'They are playing soccer. の中でbe動詞は are だね。',
              highlight: 'are',
            },
            {
              title: 'Step 2: are を前にもっていこう',
              content:
                'are を They の前にもっていって、おわりに ? をつけよう。',
              highlight: 'Are they playing soccer?',
            },
            {
              title: 'Step 3: Yes で答えよう',
              content:
                'Are で聞かれたからbe動詞で答えるよ。they はそのまま they で答えるよ。',
              highlight: 'Yes, they are.',
            },
          ],
          answer:
            'Are they playing soccer? — Yes, they are.\n（彼らはサッカーをしていますか？ — はい、しています。）',
        },
      ],
    },
    chatId: 'eng-present-progressive',
  },
};
