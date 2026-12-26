import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const pronounsChat: HistoryChat = {
  id: 'eng-pronouns',
  icon: '👥',
  title: '代名詞を覚えよう',
  subtitle: '〜中1英語〜 I / you / he / she / my / your',
  characters: [
    {
      id: 'teacher',
      name: '先生',
      emoji: '👩‍🏫',
      colorFrom: '#7c3aed',
      colorTo: '#a78bfa',
      expressions: {
        explaining: '🧑‍🏫',
        happy: '😊',
        encouraging: '💪',
        thinking: '🤔',
      },
    },
    {
      id: 'student',
      name: '生徒',
      emoji: '👦',
      colorFrom: '#059669',
      colorTo: '#34d399',
      expressions: {
        curious: '🙋‍♂️',
        surprised: '😲',
        thinking: '🤔',
        happy: '😄',
        confused: '😵‍💫',
      },
    },
  ],
  content: [
    {
      type: 'date',
      text: '「だれが」を<ruby>表<rt>あらわ</rt></ruby>す<ruby>言葉<rt>ことば</rt></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>英語<rt>えいご</rt></ruby>には「<ruby>私<rt>わたし</rt></ruby>」「あなた」「<ruby>彼<rt>かれ</rt></ruby>」「<ruby>彼女<rt>かのじょ</rt></ruby>」のように、人を<ruby>指<rt>さ</rt></ruby>す<ruby>言葉<rt>ことば</rt></ruby>がいくつもあるよ。<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>覚<rt>おぼ</rt></ruby>えていこう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まずこの<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>I am a student.</strong>（<ruby>私<rt>わたし</rt></ruby>は<ruby>生徒<rt>せいと</rt></ruby>です。）<br/><strong>You are a teacher.</strong>（あなたは先生です。）<br/><strong>He is Ken.</strong>（<ruby>彼<rt>かれ</rt></ruby>はケンです。）<br/><strong>She is Yuki.</strong>（<ruby>彼女<rt>かのじょ</rt></ruby>はユキです。）',
      speakable: [
        'I am a student.',
        'You are a teacher.',
        'He is Ken.',
        'She is Yuki.',
      ],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'I、You、He、She… 「だれが」にあたる<ruby>言葉<rt>ことば</rt></ruby>がいろいろありますね。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'そう！これらは<strong><ruby>代名詞<rt>だいめいし</rt></ruby></strong>（名前のかわりに使う<ruby>言葉<rt>ことば</rt></ruby>）と<ruby>呼<rt>よ</rt></ruby>ぶんだ。<ruby>整理<rt>せいり</rt></ruby>してみよう！<br/><br/>👤 <strong>I</strong> =<ruby>私<rt>わたし</rt></ruby><br/>👤 <strong>you</strong> = あなた<br/>👨 <strong>he</strong> =<ruby>彼<rt>かれ</rt></ruby>（<ruby>男<rt>おとこ</rt></ruby>の人）<br/>👩 <strong>she</strong> =<ruby>彼女<rt>かのじょ</rt></ruby>（<ruby>女<rt>おんな</rt></ruby>の人）<br/>📦 <strong>it</strong> = それ（もの・<ruby>動物<rt>どうぶつ</rt></ruby>）<br/>👥 <strong>we</strong> =<ruby>私<rt>わたし</rt></ruby>たち<br/>👥 <strong>they</strong> =<ruby>彼<rt>かれ</rt></ruby>ら・それら',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'we は「<ruby>私<rt>わたし</rt></ruby>たち」で、they は「<ruby>彼<rt>かれ</rt></ruby>ら」ですね。<ruby>例文<rt>れいぶん</rt></ruby>で見たいです！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>確認<rt>かくにん</rt></ruby>しよう！<br/><br/><strong>We are friends.</strong>（<ruby>私<rt>わたし</rt></ruby>たちは<ruby>友達<rt>ともだち</rt></ruby>です。）<br/><strong>They are students.</strong>（<ruby>彼<rt>かれ</rt></ruby>らは<ruby>生徒<rt>せいと</rt></ruby>です。）<br/><br/>we も they も2人<ruby>以上<rt>いじょう</rt></ruby>だから、be<ruby>動詞<rt>どうし</rt></ruby>は <strong>are</strong> を使うよ！',
      speakable: ['We are friends.', 'They are students.'],
    },
    {
      type: 'summary-point',
      text: '<ruby>代名詞<rt>だいめいし</rt></ruby>: <strong>I</strong>（<ruby>私<rt>わたし</rt></ruby>）/ <strong>you</strong>（あなた）/ <strong>he</strong>（<ruby>彼<rt>かれ</rt></ruby>）/ <strong>she</strong>（<ruby>彼女<rt>かのじょ</rt></ruby>）/ <strong>it</strong>（それ）/ <strong>we</strong>（<ruby>私<rt>わたし</rt></ruby>たち）/ <strong>they</strong>（<ruby>彼<rt>かれ</rt></ruby>ら）',
    },
    {
      type: 'quiz',
      question: '「私たちは友達です。」を英語にすると？',
      options: [
        { letter: 'A', text: 'They are friends.', correct: false },
        { letter: 'B', text: 'We are friends.', correct: true },
        { letter: 'C', text: 'You are friends.', correct: false },
        { letter: 'D', text: 'I are friends.', correct: false },
      ],
      explanation:
        '「<ruby>私<rt>わたし</rt></ruby>たち」は <strong>we</strong> だよ。We are friends.',
    },
    {
      type: 'date',
      text: '「〜の」を<ruby>表<rt>あらわ</rt></ruby>す形',
    },
    {
      type: 'narrator',
      text: '「<ruby>私<rt>わたし</rt></ruby>の」「あなたの」と言いたいときは、<ruby>代名詞<rt>だいめいし</rt></ruby>の形がかわるよ。<ruby>例文<rt>れいぶん</rt></ruby>で見てみよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この2つの<ruby>例文<rt>れいぶん</rt></ruby>を<ruby>比<rt>くら</rt></ruby>べてみよう！<br/><br/><strong>I am a student.</strong>（<ruby>私<rt>わたし</rt></ruby>は<ruby>生徒<rt>せいと</rt></ruby>です。）<br/><strong>This is my book.</strong>（これは<ruby>私<rt>わたし</rt></ruby><strong>の</strong>本です。）',
      speakable: ['This is my book.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'I が <strong>my</strong> にかわってる！「<ruby>私<rt>わたし</rt></ruby>の」のときは I じゃなくて my なんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'その<ruby>通<rt>とお</rt></ruby>り！「〜の」と言いたいときは<ruby>代名詞<rt>だいめいし</rt></ruby>の形がかわるんだよ。まとめてみよう！<br/><br/>I → <strong>my</strong>（<ruby>私<rt>わたし</rt></ruby>の）<br/>you → <strong>your</strong>（あなたの）<br/>he → <strong>his</strong>（<ruby>彼<rt>かれ</rt></ruby>の）<br/>she → <strong>her</strong>（<ruby>彼女<rt>かのじょ</rt></ruby>の）<br/>it → <strong>its</strong>（それの）<br/>we → <strong>our</strong>（<ruby>私<rt>わたし</rt></ruby>たちの）<br/>they → <strong>their</strong>（<ruby>彼<rt>かれ</rt></ruby>らの）',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '<ruby>例文<rt>れいぶん</rt></ruby>でもっと見たいです！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>確認<rt>かくにん</rt></ruby>しよう！<br/><br/><strong>This is your pen.</strong>（これはあなたのペンです。）<br/><strong>That is his bag.</strong>（あれは<ruby>彼<rt>かれ</rt></ruby>のカバンです。）<br/><strong>I like her cat.</strong>（<ruby>私<rt>わたし</rt></ruby>は<ruby>彼女<rt>かのじょ</rt></ruby>のネコが<ruby>好<rt>す</rt></ruby>きです。）<br/><br/>「〜の」の形は<ruby>名詞<rt>めいし</rt></ruby>の<strong>前に<ruby>置<rt>お</rt></ruby>く</strong>んだよ。',
      speakable: ['This is your pen.', 'That is his bag.', 'I like her cat.'],
    },
    {
      type: 'summary-point',
      text: '「〜の」: <strong>my</strong> / <strong>your</strong> / <strong>his</strong> / <strong>her</strong> / <strong>its</strong> / <strong>our</strong> / <strong>their</strong> → <ruby>名詞<rt>めいし</rt></ruby>の前に<ruby>置<rt>お</rt></ruby>く',
    },
    {
      type: 'quiz',
      question: '「これは彼女のカバンです。」を英語にすると？',
      options: [
        { letter: 'A', text: 'This is her bag.', correct: true },
        { letter: 'B', text: 'This is she bag.', correct: false },
        { letter: 'C', text: 'This is his bag.', correct: false },
        { letter: 'D', text: 'This is hers bag.', correct: false },
      ],
      explanation:
        '「<ruby>彼女<rt>かのじょ</rt></ruby>の」は <strong>her</strong> だよ。This is her bag.',
    },
    {
      type: 'date',
      text: '「〜を」「〜に」を<ruby>表<rt>あらわ</rt></ruby>す形',
    },
    {
      type: 'narrator',
      text: '「<ruby>彼<rt>かれ</rt></ruby>を」「<ruby>私<rt>わたし</rt></ruby>たちに」と言いたいとき、<ruby>代名詞<rt>だいめいし</rt></ruby>はまた<ruby>別<rt>べつ</rt></ruby>の形にかわるよ。これを<strong><ruby>目的格<rt>もくてきかく</rt></ruby></strong>と<ruby>呼<rt>よ</rt></ruby>ぶんだ。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>例文<rt>れいぶん</rt></ruby>で見てみよう！<br/><br/><strong>I know him.</strong>（<ruby>私<rt>わたし</rt></ruby>は<ruby>彼<rt>かれ</rt></ruby><strong>を</strong><ruby>知<rt>し</rt></ruby>っています。）<br/><strong>Do you like her?</strong>（あなたは<ruby>彼女<rt>かのじょ</rt></ruby><strong>を</strong><ruby>好<rt>す</rt></ruby>きですか。）<br/><strong>Please help us.</strong>（<ruby>私<rt>わたし</rt></ruby>たち<strong>を</strong><ruby>手伝<rt>てつだ</rt></ruby>ってください。）',
      speakable: ['I know him.', 'Do you like her?', 'Please help us.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'he が <strong>him</strong>、she が <strong>her</strong>、we が <strong>us</strong> にかわるんですね！<ruby>動詞<rt>どうし</rt></ruby>のあとに<ruby>置<rt>お</rt></ruby>くんだ。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'その<ruby>通<rt>とお</rt></ruby>り！まとめるとこうなるよ。<br/><br/>I → <strong>me</strong>（<ruby>私<rt>わたし</rt></ruby>を）<br/>you → <strong>you</strong>（あなたを）<br/>he → <strong>him</strong>（<ruby>彼<rt>かれ</rt></ruby>を）<br/>she → <strong>her</strong>（<ruby>彼女<rt>かのじょ</rt></ruby>を）<br/>it → <strong>it</strong>（それを）<br/>we → <strong>us</strong>（<ruby>私<rt>わたし</rt></ruby>たちを）<br/>they → <strong>them</strong>（<ruby>彼<rt>かれ</rt></ruby>らを）',
    },
    {
      type: 'summary-point',
      text: '<ruby>目的格<rt>もくてきかく</rt></ruby>（〜を・〜に）: <strong>me / you / him / her / it / us / them</strong> → <ruby>動詞<rt>どうし</rt></ruby>のあとに<ruby>置<rt>お</rt></ruby>く',
    },
    {
      type: 'quiz',
      question:
        '「Please call (　　).（彼らに電話してください。）」の（　）に入るのは？',
      options: [
        { letter: 'A', text: 'they', correct: false },
        { letter: 'B', text: 'their', correct: false },
        { letter: 'C', text: 'theirs', correct: false },
        { letter: 'D', text: 'them', correct: true },
      ],
      explanation:
        '「<ruby>彼<rt>かれ</rt></ruby>らに」は<ruby>目的格<rt>もくてきかく</rt></ruby>の <strong>them</strong> だよ。<ruby>動詞<rt>どうし</rt></ruby> call のあとだからね。',
    },
    {
      type: 'date',
      text: '「〜のもの」を<ruby>表<rt>あらわ</rt></ruby>す形と Whose',
    },
    {
      type: 'narrator',
      text: '「これは<ruby>私<rt>わたし</rt></ruby>のものです」のように、<ruby>名詞<rt>めいし</rt></ruby>をつけずに「〜のもの」と言いたいとき、<strong><ruby>所有代名詞<rt>しょゆうだいめいし</rt></ruby></strong>を使うよ。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>比<rt>くら</rt></ruby>べてみよう！<br/><br/>This is <strong>my</strong> pen.（これは<ruby>私<rt>わたし</rt></ruby><strong>の</strong>ペンです。）<br/>This pen is <strong>mine</strong>.（このペンは<ruby>私<rt>わたし</rt></ruby><strong>のもの</strong>です。）<br/><br/>my pen → <strong>mine</strong> にすると、<ruby>名詞<rt>めいし</rt></ruby>なしで「<ruby>私<rt>わたし</rt></ruby>のもの」と言えるよ！',
      speakable: ['This is my pen.', 'This pen is mine.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'なるほど！「だれのもの？」って<ruby>聞<rt>き</rt></ruby>きたいときはどうするんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: "<strong>Whose</strong> を使うよ！<br/><br/><strong>Whose bag is this?</strong>（これはだれのカバンですか。）<br/>— <strong>It's mine.</strong>（<ruby>私<rt>わたし</rt></ruby>のものです。）<br/>— <strong>It's hers.</strong>（<ruby>彼女<rt>かのじょ</rt></ruby>のものです。）<br/><br/><ruby>所有代名詞<rt>しょゆうだいめいし</rt></ruby>: <strong>mine / yours / his / hers / ours / theirs</strong>",
      speakable: ['Whose bag is this?', "It's mine.", "It's hers."],
    },
    {
      type: 'summary-point',
      text: '<ruby>所有代名詞<rt>しょゆうだいめいし</rt></ruby>（〜のもの）: <strong>mine / yours / his / hers / ours / theirs</strong>。Whose 〜 is this? で「だれの〜？」と<ruby>聞<rt>き</rt></ruby>ける',
    },
    {
      type: 'quiz',
      question:
        "「Whose pen is this? — It's (　　).（これはだれのペンですか？— 私のものです。）」の (　　) に入るのは？",
      options: [
        { letter: 'A', text: 'me', correct: false },
        { letter: 'B', text: 'my', correct: false },
        { letter: 'C', text: 'mine', correct: true },
        { letter: 'D', text: 'I', correct: false },
      ],
      explanation:
        '<strong>正解はC</strong>です。「<ruby>私<rt>わたし</rt></ruby>のもの」は<ruby>所有代名詞<rt>しょゆうだいめいし</rt></ruby>の <strong>mine</strong> を使うよ。',
    },
    {
      type: 'date',
      text: 'Which で「どちら？」と<ruby>聞<rt>き</rt></ruby>く',
    },
    {
      type: 'narrator',
      text: '2つ<ruby>以上<rt>いじょう</rt></ruby>のものから「どちらが<ruby>好<rt>す</rt></ruby>き？」「どれがいい？」と<ruby>聞<rt>き</rt></ruby>きたいときは <strong>Which</strong> を使うよ。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>Which do you like, cats or dogs?</strong><br/>（ネコとイヌ、どちらが<ruby>好<rt>す</rt></ruby>きですか。）<br/>— <strong>I like cats.</strong>（ネコが<ruby>好<rt>す</rt></ruby>きです。）<br/><br/><strong>Which sport do you play?</strong><br/>（あなたはどのスポーツをしますか。）',
      speakable: [
        'Which do you like, cats or dogs?',
        'I like cats.',
        'Which sport do you play?',
      ],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'Which のあとに<ruby>名詞<rt>めいし</rt></ruby>をつけることもできるんですね！<strong>Which sport</strong> で「どのスポーツ」だ！',
    },
    {
      type: 'summary-point',
      text: '<strong>Which do you like, A or B?</strong> で「AとBどちらが<ruby>好<rt>す</rt></ruby>き？」。<strong>Which + <ruby>名詞<rt>めいし</rt></ruby></strong> で「どの〜？」',
    },
    {
      type: 'quiz',
      question: '「あなたは夏と冬、どちらが好きですか。」を英語にすると？',
      options: [
        {
          letter: 'A',
          text: 'What do you like, summer or winter?',
          correct: false,
        },
        {
          letter: 'B',
          text: 'Which do you like, summer or winter?',
          correct: true,
        },
        {
          letter: 'C',
          text: 'Who do you like, summer or winter?',
          correct: false,
        },
        {
          letter: 'D',
          text: 'Whose do you like, summer or winter?',
          correct: false,
        },
      ],
      explanation:
        '2つから<ruby>選<rt>えら</rt></ruby>ぶときは <strong>Which</strong> を使うよ。Which do you like, summer or winter?',
    },
    {
      type: 'comparison',
      title: 'ユイを代名詞で表すと？',
      rows: [
        ['主語', 'She likes music.'],
        ['名詞の前', 'This is her guitar.'],
        ['動詞の後', 'I know her.'],
        ['持ち主', 'This guitar is hers.'],
      ],
    },
    {
      type: 'end',
      points: [
        '「だれが」: <strong>I / you / he / she / it / we / they</strong>（<ruby>主格<rt>しゅかく</rt></ruby>）',
        '「〜の」: <strong>my / your / his / her / its / our / their</strong>（<ruby>所有格<rt>しょゆうかく</rt></ruby>）',
        '「〜を・〜に」: <strong>me / you / him / her / it / us / them</strong>（<ruby>目的格<rt>もくてきかく</rt></ruby>）→ <ruby>動詞<rt>どうし</rt></ruby>のあとに<ruby>置<rt>お</rt></ruby>く',
        '「〜のもの」: <strong>mine / yours / his / hers / ours / theirs</strong>（<ruby>所有代名詞<rt>しょゆうだいめいし</rt></ruby>）',
        '<strong>Whose</strong> 〜 is this? で「だれの〜？」、<strong>Which</strong> do you like, A or B? で「どちら？」',
      ],
    },
  ],
};
