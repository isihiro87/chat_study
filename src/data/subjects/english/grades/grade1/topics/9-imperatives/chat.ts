import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const imperativesChat: HistoryChat = {
  id: 'eng-imperatives',
  icon: '📣',
  title: '命令文をマスターしよう',
  subtitle: '〜中1英語〜 〜しなさい / 〜してください / 〜しましょう',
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
      text: '<ruby>基本<rt>きほん</rt></ruby>の<ruby>命令文<rt>めいれいぶん</rt></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>今日<rt>きょう</rt></ruby>は<strong><ruby>命令文<rt>めいれいぶん</rt></ruby></strong>を<ruby>勉強<rt>べんきょう</rt></ruby>するよ。「〜しなさい」「〜してください」「〜しましょう」のような<ruby>言<rt>い</rt></ruby>い方だよ。<ruby>例文<rt>れいぶん</rt></ruby>から見ていこう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まずこの<ruby>英文<rt>えいぶん</rt></ruby>を見てみよう！<br/><br/><strong>Open the window.</strong><br/>（<ruby>窓<rt>まど</rt></ruby>を<ruby>開<rt>あ</rt></ruby>けなさい。）',
      speakable: ['Open the window.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'あれ？<ruby>主語<rt>しゅご</rt></ruby>の I や You がない！どうしてですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'いいところに<ruby>気<rt>き</rt></ruby>づいたね！<strong><ruby>命令文<rt>めいれいぶん</rt></ruby>は<ruby>主語<rt>しゅご</rt></ruby>を<ruby>省略<rt>しょうりゃく</rt></ruby></strong>するんだ。<ruby>相手<rt>あいて</rt></ruby>（you）に<ruby>言<rt>い</rt></ruby>うときに使う<ruby>形<rt>かたち</rt></ruby>だから、わざわざ「あなたが」と<ruby>言<rt>い</rt></ruby>わなくてもいいんだよ。<br/><br/>そして大事なポイント：<strong><ruby>動詞<rt>どうし</rt></ruby>のもとの<ruby>形<rt>かたち</rt></ruby>（<ruby>原形<rt>げんけい</rt></ruby>）で<ruby>文<rt>ぶん</rt></ruby>を<ruby>始<rt>はじ</rt></ruby>める</strong>んだ。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'ほかの<ruby>例文<rt>れいぶん</rt></ruby>も見てみよう！<br/><br/><strong>Close the door.</strong>（ドアを<ruby>閉<rt>し</rt></ruby>めなさい。）<br/><strong>Come here.</strong>（ここに<ruby>来<rt>き</rt></ruby>なさい。）<br/><strong>Stand up.</strong>（<ruby>立<rt>た</rt></ruby>ちなさい。）<br/><br/>ぜんぶ<ruby>動詞<rt>どうし</rt></ruby>（Close / Come / Stand）から<ruby>始<rt>はじ</rt></ruby>まっているね！',
      speakable: ['Close the door.', 'Come here.', 'Stand up.'],
    },
    {
      type: 'summary-point',
      text: '<ruby>命令文<rt>めいれいぶん</rt></ruby>：<strong><ruby>主語<rt>しゅご</rt></ruby>なし</strong>＋<strong><ruby>動詞<rt>どうし</rt></ruby>の<ruby>原形<rt>げんけい</rt></ruby></strong>で<ruby>始<rt>はじ</rt></ruby>める',
    },
    {
      type: 'quiz',
      question:
        '「<ruby>窓<rt>まど</rt></ruby>を<ruby>開<rt>あ</rt></ruby>けなさい。」を<ruby>英語<rt>えいご</rt></ruby>にすると？',
      options: [
        { letter: 'A', text: 'You open the window.', correct: false },
        { letter: 'B', text: 'Open the window.', correct: true },
        { letter: 'C', text: 'Opens the window.', correct: false },
        { letter: 'D', text: 'Opening the window.', correct: false },
      ],
      explanation:
        '<strong>正解はB</strong>です。<ruby>命令文<rt>めいれいぶん</rt></ruby>は<ruby>主語<rt>しゅご</rt></ruby>なしで、<ruby>動詞<rt>どうし</rt></ruby>のもとの<ruby>形<rt>かたち</rt></ruby>（Open）から<ruby>始<rt>はじ</rt></ruby>めるよ。',
    },
    {
      type: 'date',
      text: 'Please をつけて<ruby>丁寧<rt>ていねい</rt></ruby>に',
    },
    {
      type: 'narrator',
      text: '<ruby>命令文<rt>めいれいぶん</rt></ruby>に Please をつけると、<ruby>丁寧<rt>ていねい</rt></ruby>な「〜してください」になるよ。<ruby>例文<rt>れいぶん</rt></ruby>で見てみよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この<ruby>例文<rt>れいぶん</rt></ruby>を見てみて！<br/><br/><strong>Please read this book.</strong><br/>（この<ruby>本<rt>ほん</rt></ruby>を<ruby>読<rt>よ</rt></ruby>んでください。）<br/><br/>さっきの「Read this book.（この<ruby>本<rt>ほん</rt></ruby>を<ruby>読<rt>よ</rt></ruby>みなさい。）」と<ruby>比<rt>くら</rt></ruby>べると、何がちがうかな？',
      speakable: ['Please read this book.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '<ruby>最初<rt>さいしょ</rt></ruby>に Please がついていますね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'その<ruby>通<rt>とお</rt></ruby>り！<strong>Please</strong> をつけると<strong>「〜してください」</strong>と<ruby>丁寧<rt>ていねい</rt></ruby>なお<ruby>願<rt>ねが</rt></ruby>いになるよ。<br/><br/><strong>Please listen to me.</strong>（<ruby>私<rt>わたし</rt></ruby>の<ruby>話<rt>はなし</rt></ruby>を<ruby>聞<rt>き</rt></ruby>いてください。）<br/><strong>Please show me your notebook.</strong>（<ruby>私<rt>わたし</rt></ruby>にあなたのノートを<ruby>見<rt>み</rt></ruby>せてください。）<br/><br/>Please は<ruby>文<rt>ぶん</rt></ruby>の<ruby>最初<rt>さいしょ</rt></ruby>でも<ruby>最後<rt>さいご</rt></ruby>でもOK！「Read this book, please.」のように<ruby>最後<rt>さいご</rt></ruby>に<ruby>置<rt>お</rt></ruby>くこともできるよ。',
      speakable: ['Please listen to me.', 'Please show me your notebook.'],
    },
    {
      type: 'summary-point',
      text: '<strong>Please ＋ <ruby>命令文<rt>めいれいぶん</rt></ruby></strong> ＝「〜してください」（<ruby>丁寧<rt>ていねい</rt></ruby>なお<ruby>願<rt>ねが</rt></ruby>い）',
    },
    {
      type: 'quiz',
      question:
        '「<ruby>私<rt>わたし</rt></ruby>の<ruby>話<rt>はなし</rt></ruby>を<ruby>聞<rt>き</rt></ruby>いてください。」を<ruby>英語<rt>えいご</rt></ruby>にすると？',
      options: [
        { letter: 'A', text: 'You listen to me.', correct: false },
        { letter: 'B', text: 'Listening to me.', correct: false },
        { letter: 'C', text: 'Please listen to me.', correct: true },
        { letter: 'D', text: 'Please listens to me.', correct: false },
      ],
      explanation:
        '<strong>正解はC</strong>です。<ruby>丁寧<rt>ていねい</rt></ruby>なお<ruby>願<rt>ねが</rt></ruby>いは <strong>Please ＋ <ruby>動詞<rt>どうし</rt></ruby>の<ruby>原形<rt>げんけい</rt></ruby></strong> だよ。',
    },
    {
      type: 'date',
      text: '<ruby>否定<rt>ひてい</rt></ruby>の<ruby>命令文<rt>めいれいぶん</rt></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>次<rt>つぎ</rt></ruby>は「〜してはいけません」「〜しないでください」の<ruby>言<rt>い</rt></ruby>い方を<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>覚<rt>おぼ</rt></ruby>えよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>Do not run here.</strong><br/>（ここで<ruby>走<rt>はし</rt></ruby>ってはいけません。）<br/><br/>「<ruby>走<rt>はし</rt></ruby>る = run」から<ruby>始<rt>はじ</rt></ruby>めるんじゃなくて、その前に何かついているね。',
      speakable: ['Do not run here.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '<strong>Do not</strong> ですね！「〜しない」っていうことかな？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: "その<ruby>通<rt>とお</rt></ruby>り！<strong>Do not</strong>（<ruby>短縮形<rt>たんしゅくけい</rt></ruby>は <strong>Don't</strong>）を<ruby>動詞<rt>どうし</rt></ruby>の前に<ruby>置<rt>お</rt></ruby>くと<strong>「〜してはいけません」</strong>になるよ。<br/><br/><strong>Don't run here.</strong>（ここで<ruby>走<rt>はし</rt></ruby>ってはいけません。）<br/><strong>Don't speak loudly in this room.</strong>（この<ruby>部屋<rt>へや</rt></ruby>で<ruby>大<rt>おお</rt></ruby>きな<ruby>声<rt>こえ</rt></ruby>で<ruby>話<rt>はな</rt></ruby>してはいけません。）<br/><br/>Please をつければ<ruby>丁寧<rt>ていねい</rt></ruby>になるよ：<strong>Please don't use that box.</strong>（その<ruby>箱<rt>はこ</rt></ruby>を<ruby>使<rt>つか</rt></ruby>わないでください。）",
      speakable: ["Don't run here.", "Please don't use that box."],
    },
    {
      type: 'summary-point',
      text: "<ruby>否定<rt>ひてい</rt></ruby>の<ruby>命令文<rt>めいれいぶん</rt></ruby>：<strong>Do not（Don't）＋ <ruby>動詞<rt>どうし</rt></ruby>の<ruby>原形<rt>げんけい</rt></ruby></strong> ＝「〜してはいけません」",
    },
    {
      type: 'quiz',
      question:
        '「ここで<ruby>走<rt>はし</rt></ruby>ってはいけません。」を<ruby>英語<rt>えいご</rt></ruby>にすると？',
      options: [
        { letter: 'A', text: 'Not run here.', correct: false },
        { letter: 'B', text: 'Run not here.', correct: false },
        { letter: 'C', text: "You don't run here.", correct: false },
        { letter: 'D', text: "Don't run here.", correct: true },
      ],
      explanation:
        "<strong>正解はD</strong>です。<ruby>否定<rt>ひてい</rt></ruby>の<ruby>命令文<rt>めいれいぶん</rt></ruby>は <strong>Don't（Do not）＋ <ruby>動詞<rt>どうし</rt></ruby>の<ruby>原形<rt>げんけい</rt></ruby></strong> だよ。",
    },
    {
      type: 'date',
      text: "Let's で「〜しましょう」",
    },
    {
      type: 'narrator',
      text: '<ruby>最後<rt>さいご</rt></ruby>は「〜しましょう」（<ruby>勧誘<rt>かんゆう</rt></ruby>）の<ruby>言<rt>い</rt></ruby>い方を<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>覚<rt>おぼ</rt></ruby>えよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: "この<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>Let's speak English.</strong><br/>（<ruby>英語<rt>えいご</rt></ruby>で<ruby>話<rt>はな</rt></ruby>しましょう。）<br/><br/>これは<ruby>相手<rt>あいて</rt></ruby>を<ruby>誘<rt>さそ</rt></ruby>うときの<ruby>言<rt>い</rt></ruby>い方だよ。",
      speakable: ["Let's speak English."],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: "Let's ってよく聞きますね！どういう意味ですか？",
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: "<strong>Let's</strong> は <strong>Let us</strong> の<ruby>短縮形<rt>たんしゅくけい</rt></ruby>で、「<ruby>私<rt>わたし</rt></ruby>たちに〜させて」→「〜しましょう」という<ruby>勧誘<rt>かんゆう</rt></ruby>の<ruby>意味<rt>いみ</rt></ruby>になるよ。<br/><br/><strong>Let's ＋ <ruby>動詞<rt>どうし</rt></ruby>の<ruby>原形<rt>げんけい</rt></ruby></strong> の<ruby>形<rt>かたち</rt></ruby>で使うんだ。<br/><br/><strong>Let's go to the library after school.</strong>（<ruby>放課後<rt>ほうかご</rt></ruby>に<ruby>図書館<rt>としょかん</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きましょう。）<br/><strong>Let's sing this song together.</strong>（いっしょにこの<ruby>歌<rt>うた</rt></ruby>を<ruby>歌<rt>うた</rt></ruby>いましょう。）",
      speakable: [
        "Let's go to the library after school.",
        "Let's sing this song together.",
      ],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '<ruby>勧誘<rt>かんゆう</rt></ruby>するときに使うんですね！<ruby>動詞<rt>どうし</rt></ruby>はもとの<ruby>形<rt>かたち</rt></ruby>でいいんだ。<ruby>覚<rt>おぼ</rt></ruby>えやすい！',
    },
    {
      type: 'summary-point',
      text: "<strong>Let's ＋ <ruby>動詞<rt>どうし</rt></ruby>の<ruby>原形<rt>げんけい</rt></ruby></strong> ＝「〜しましょう」（<ruby>勧誘<rt>かんゆう</rt></ruby>）",
    },
    {
      type: 'quiz',
      question:
        '「いっしょにこの<ruby>歌<rt>うた</rt></ruby>を<ruby>歌<rt>うた</rt></ruby>いましょう。」を<ruby>英語<rt>えいご</rt></ruby>にすると？',
      options: [
        { letter: 'A', text: 'Sing this song together.', correct: false },
        { letter: 'B', text: "Let's sing this song together.", correct: true },
        { letter: 'C', text: 'We sing this song together.', correct: false },
        {
          letter: 'D',
          text: 'Please sing this song together.',
          correct: false,
        },
      ],
      explanation:
        "<strong>正解はB</strong>です。「〜しましょう」と<ruby>誘<rt>さそ</rt></ruby>うときは <strong>Let's ＋ <ruby>動詞<rt>どうし</rt></ruby>の<ruby>原形<rt>げんけい</rt></ruby></strong> だよ。",
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: "これで<ruby>命令文<rt>めいれいぶん</rt></ruby>の4つのパターンがわかったね！<br/><br/>✅ <strong>Open the window.</strong>（〜しなさい）<br/>✅ <strong>Please read this book.</strong>（〜してください）<br/>✅ <strong>Don't run here.</strong>（〜してはいけません）<br/>✅ <strong>Let's speak English.</strong>（〜しましょう）<br/><br/>すべてに<ruby>共通<rt>きょうつう</rt></ruby>するのは<strong><ruby>動詞<rt>どうし</rt></ruby>のもとの<ruby>形<rt>かたち</rt></ruby>（<ruby>原形<rt>げんけい</rt></ruby>）</strong>を使うこと！ここを<ruby>覚<rt>おぼ</rt></ruby>えれば<ruby>完璧<rt>かんぺき</rt></ruby>だよ。",
    },
    {
      type: 'comparison',
      title: '同じ動作でも伝え方が違うよ',
      rows: [
        ['指示', 'Open the door.'],
        ['お願い', 'Please open the door.'],
        ['禁止', 'Do not open the door.'],
        ['誘い', 'Let’s open the door.'],
      ],
    },
    {
      type: 'end',
      points: [
        '<ruby>命令文<rt>めいれいぶん</rt></ruby>は<strong><ruby>主語<rt>しゅご</rt></ruby>なし</strong>＋<strong><ruby>動詞<rt>どうし</rt></ruby>の<ruby>原形<rt>げんけい</rt></ruby></strong>で<ruby>始<rt>はじ</rt></ruby>める',
        'Please ＋ <ruby>命令文<rt>めいれいぶん</rt></ruby> ＝ <ruby>丁寧<rt>ていねい</rt></ruby>な「〜してください」',
        "<ruby>否定<rt>ひてい</rt></ruby>: Don't（Do not）＋ <ruby>動詞<rt>どうし</rt></ruby>の<ruby>原形<rt>げんけい</rt></ruby> ＝「〜してはいけません」",
        "<ruby>勧誘<rt>かんゆう</rt></ruby>: Let's ＋ <ruby>動詞<rt>どうし</rt></ruby>の<ruby>原形<rt>げんけい</rt></ruby> ＝「〜しましょう」",
      ],
    },
  ],
};
