import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const infinitivesAdvancedChat: HistoryChat = {
  id: 'eng-infinitives-advanced',
  icon: '🎯',
  title: '不定詞の応用をマスターしよう',
  subtitle: '〜中3英語〜 It is for to / want人to / let人do',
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
      text: 'It is ... for 人 to ~',
    },
    {
      type: 'narrator',
      text: '<ruby>今日<rt>きょう</rt></ruby>は<ruby>不定詞<rt>ふていし</rt></ruby>（to + <ruby>動詞<rt>どうし</rt></ruby>のもとの形）の<ruby>応用<rt>おうよう</rt></ruby>パターンを<ruby>覚<rt>おぼ</rt></ruby>えよう。<ruby>例文<rt>れいぶん</rt></ruby>からスタート！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まずこの<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>It is important for us to study English.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>たちにとって<ruby>英語<rt>えいご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>することは<ruby>大切<rt>たいせつ</rt></ruby>です。）<br/><br/>この It は「それ」じゃなくて、<ruby>特別<rt>とくべつ</rt></ruby>な使い方だよ。',
      speakable: ['It is important for us to study English.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'confused',
      text: 'It って「それ」じゃないんですか？ for us to study もよくわからないです…。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'この文のしくみを<ruby>分解<rt>ぶんかい</rt></ruby>してみよう！<br/><br/><strong>It is</strong> + important + <strong>for us</strong> + <strong>to study</strong> English.<br/><br/>・<strong>It is important</strong> =「<ruby>大切<rt>たいせつ</rt></ruby>です」<br/>・<strong>for us</strong> =「<ruby>私<rt>わたし</rt></ruby>たちにとって」<br/>・<strong>to study English</strong> =「<ruby>英語<rt>えいご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>すること」<br/><br/>つまり「〜にとって…することは <ruby>大切<rt>たいせつ</rt></ruby>だ」という<ruby>意味<rt>いみ</rt></ruby>になるんだ。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'もっと<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>It is easy for me to read this book.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>にとってこの<ruby>本<rt>ほん</rt></ruby>を読むのは<ruby>簡単<rt>かんたん</rt></ruby>です。）<br/><br/><strong>It is difficult for him to wake up early.</strong><br/>（<ruby>彼<rt>かれ</rt></ruby>にとって<ruby>早起<rt>はやお</rt></ruby>きするのは<ruby>難<rt>むずか</rt></ruby>しいです。）<br/><br/>パターンはいつも<ruby>同<rt>おな</rt></ruby>じ！<br/><strong>It is 〜 for 人 to ...</strong>',
      speakable: [
        'It is easy for me to read this book.',
        'It is difficult for him to wake up early.',
      ],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'なるほど！ It is のうしろに important とか easy を入れて、for で「<ruby>誰<rt>だれ</rt></ruby>にとって」を<ruby>言<rt>い</rt></ruby>うんですね！',
    },
    {
      type: 'summary-point',
      text: '<strong>It is 〜 for 人 to ...</strong> ＝「人にとって…することは〜だ」（It は「それ」ではない<ruby>特別<rt>とくべつ</rt></ruby>な使い方）',
    },
    {
      type: 'quiz',
      question:
        '「私たちにとって英語を話すことは楽しいです。」を英語にすると？',
      options: [
        {
          letter: 'A',
          text: 'For us it is fun to speak English.',
          correct: false,
        },
        {
          letter: 'B',
          text: 'It is fun for us to speak English.',
          correct: true,
        },
        {
          letter: 'C',
          text: 'It is fun to speak English for us.',
          correct: false,
        },
        {
          letter: 'D',
          text: 'To speak English is fun for us it.',
          correct: false,
        },
      ],
      explanation:
        '<strong>It is fun for us to speak English.</strong> It is 〜 for 人 to ... の形にあてはめよう。',
    },
    {
      type: 'date',
      text: 'want 人 to / let 人 do',
    },
    {
      type: 'narrator',
      text: '<ruby>次<rt>つぎ</rt></ruby>は「人に〜してほしい」「人に〜させてあげる」の<ruby>言<rt>い</rt></ruby>い方を<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>覚<rt>おぼ</rt></ruby>えよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まず「〜してほしい」から！<br/><br/><strong>I want you to come to the party.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>はあなたにパーティーに来てほしいです。）<br/><br/><strong>want + 人 + to + <ruby>動詞<rt>どうし</rt></ruby>のもとの形</strong><br/>＝「人に〜してほしい」',
      speakable: ['I want you to come to the party.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'want のうしろに「人」と「to + <ruby>動詞<rt>どうし</rt></ruby>」が続くんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'そう！ want <ruby>以外<rt>いがい</rt></ruby>にも<ruby>同<rt>おな</rt></ruby>じパターンが使える<ruby>動詞<rt>どうし</rt></ruby>があるよ。<br/><br/><strong>My mother asked me to clean my room.</strong><br/>（お母さんは<ruby>私<rt>わたし</rt></ruby>に<ruby>部屋<rt>へや</rt></ruby>をそうじするように<ruby>頼<rt>たの</rt></ruby>みました。）<br/><br/><strong>The teacher told us to be quiet.</strong><br/>（先生は<ruby>私<rt>わたし</rt></ruby>たちに<ruby>静<rt>しず</rt></ruby>かにするように<ruby>言<rt>い</rt></ruby>いました。）<br/><br/>・<strong>ask + 人 + to ~</strong> =「人に〜するように<ruby>頼<rt>たの</rt></ruby>む」<br/>・<strong>tell + 人 + to ~</strong> =「人に〜するように<ruby>言<rt>い</rt></ruby>う」',
      speakable: [
        'My mother asked me to clean my room.',
        'The teacher told us to be quiet.',
      ],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'want, ask, tell の3つとも「人 + to ~」のパターンなんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>次<rt>つぎ</rt></ruby>はもう1つのパターン！<br/><br/><strong>Let me help you.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>にあなたを手伝わせてください。）<br/><br/><strong>let + 人 + <ruby>動詞<rt>どうし</rt></ruby>のもとの形</strong><br/>＝「人に〜させてあげる・させてください」<br/><br/><ruby>注意<rt>ちゅうい</rt></ruby>！ let のうしろは <strong>to をつけない</strong>で<ruby>動詞<rt>どうし</rt></ruby>のもとの形をそのまま使うよ！',
      speakable: ['Let me help you.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'えっ、let は to がつかないんですか！ want は to がいるのに！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'そう！ここが<ruby>大事<rt>だいじ</rt></ruby>なポイント！<br/><br/>・want / ask / tell + 人 + <strong>to</strong> + <ruby>動詞<rt>どうし</rt></ruby>のもとの形 ✅<br/>・let / help + 人 + <ruby>動詞<rt>どうし</rt></ruby>のもとの形（<strong>to なし</strong>）✅<br/><br/><strong>My parents let me go to the concert.</strong><br/>（<ruby>両親<rt>りょうしん</rt></ruby>は<ruby>私<rt>わたし</rt></ruby>をコンサートに行かせてくれました。）<br/><br/><strong>Can you help me carry this box?</strong><br/>（この<ruby>箱<rt>はこ</rt></ruby>を<ruby>運<rt>はこ</rt></ruby>ぶのを<ruby>手伝<rt>てつだ</rt></ruby>ってくれますか？）',
      speakable: [
        'My parents let me go to the concert.',
        'Can you help me carry this box?',
      ],
    },
    {
      type: 'summary-point',
      text: 'want / ask / tell + 人 + <strong>to ~</strong> ／ let / help + 人 + <strong><ruby>動詞<rt>どうし</rt></ruby>のもとの形</strong>（to なし！）',
    },
    {
      type: 'quiz',
      question:
        '「Let me (　　) you.（私にあなたを手伝わせてください。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'help', correct: true },
        { letter: 'B', text: 'to help', correct: false },
        { letter: 'C', text: 'helping', correct: false },
        { letter: 'D', text: 'helped', correct: false },
      ],
      explanation:
        'let + 人 + <ruby>動詞<rt>どうし</rt></ruby>のもとの形。let のあとは <strong>to をつけない</strong>で、もとの形をそのまま使うよ。',
    },
    {
      type: 'comparison',
      title: 'だれが読むのかに注目しよう',
      rows: [
        ['私にとって', 'It is easy for me to read this book.'],
        ['相手に頼む', 'I want you to read this book.'],
        ['私に許可する', 'My father let me read this book.'],
      ],
    },
    {
      type: 'end',
      points: [
        '<strong>It is 〜 for 人 to ...</strong> ＝「人にとって…することは〜だ」',
        '<strong>want / ask / tell + 人 + to ~</strong> ＝「人に〜してほしい / <ruby>頼<rt>たの</rt></ruby>む / <ruby>言<rt>い</rt></ruby>う」',
        '<strong>let / help + 人 + <ruby>動詞<rt>どうし</rt></ruby>のもとの形</strong> ＝「人に〜させる / 手伝う」（to なし！）',
        'want → to あり、let → to なし、この<ruby>区別<rt>くべつ</rt></ruby>がテストに出やすい！',
      ],
    },
  ],
};
