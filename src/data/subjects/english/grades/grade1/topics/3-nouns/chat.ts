import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const nounsChat: HistoryChat = {
  id: 'eng-nouns',
  icon: '📝',
  title: '名詞をマスターしよう',
  subtitle: '〜中1英語〜 単数・複数 / this・that',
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
      text: '<ruby>名詞<rt>めいし</rt></ruby>の「1つ」と「2つ<ruby>以上<rt>いじょう</rt></ruby>」',
    },
    {
      type: 'narrator',
      text: '<ruby>英語<rt>えいご</rt></ruby>では、ものが1つなのか2つ<ruby>以上<rt>いじょう</rt></ruby>なのかで<ruby>言<rt>い</rt></ruby>い方がかわるよ。<ruby>例文<rt>れいぶん</rt></ruby>から見てみよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まずこの2つの<ruby>英文<rt>えいぶん</rt></ruby>を<ruby>比<rt>くら</rt></ruby>べてみよう！<br/><br/><strong>I have a book.</strong>（<ruby>私<rt>わたし</rt></ruby>は本を1<ruby>冊<rt>さつ</rt></ruby>もっています。）<br/><strong>I have two books.</strong>（<ruby>私<rt>わたし</rt></ruby>は本を2<ruby>冊<rt>さつ</rt></ruby>もっています。）',
      speakable: ['I have a book.', 'I have two books.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'あっ！下の文は book じゃなくて book<strong>s</strong> になってる！それと、上の文には <strong>a</strong> がついてますね。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'よく気づいたね！<strong>数えられる名詞</strong>は、1つなら前に <strong>a や an</strong> をつけて、2つ以上ならふつうは最後に <strong>s</strong> をつけるよ。<br/><br/><strong>a book</strong> は本が1冊。<strong>books</strong> は本が2冊以上。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 's をつけるだけなら<ruby>簡単<rt>かんたん</rt></ruby>そう！ほかにも<ruby>例<rt>れい</rt></ruby>はありますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>例文<rt>れいぶん</rt></ruby>で見てみよう！<br/><br/><strong>I have three boxes.</strong>（<ruby>私<rt>わたし</rt></ruby>は<ruby>箱<rt>はこ</rt></ruby>を3つもっています。）<br/>→ x で<ruby>終<rt>お</rt></ruby>わるときは <strong>es</strong> をつけるよ<br/><br/><strong>I like big cities.</strong>（<ruby>私<rt>わたし</rt></ruby>は大きな<ruby>都市<rt>とし</rt></ruby>が<ruby>好<rt>す</rt></ruby>きです。）<br/>→ 子音字のあとに y が来て、y で<ruby>終<rt>お</rt></ruby>わるときは <strong>y を i にかえて es</strong> をつけるよ',
      speakable: ['I have three boxes.', 'I like big cities.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'box → boxes、city → cities ですね。<ruby>全部<rt>ぜんぶ</rt></ruby> s をつけるだけじゃないんだ…！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: '基本は最後に <strong>s</strong> をつけるよ。もう1つ覚えておいてほしいのが、<strong>a</strong> と <strong>an</strong> の使い分け。次のことばが母音で始まるときは <strong>an</strong> を使うよ。<br/><br/><strong>a book</strong> は子音で始まる book の前に a。<br/><strong>an apple</strong> は母音で始まる apple の前に an。',
      speakable: ['a book', 'an apple'],
    },
    {
      type: 'summary-point',
      text: '1つのとき → 前に <strong>a</strong>（または <strong>an</strong>）／ 2つ<ruby>以上<rt>いじょう</rt></ruby>のとき → おしりに <strong>s</strong>（es）',
    },
    {
      type: 'quiz',
      question:
        '「I have two (　　).（私はネコを2匹飼っています。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'cat', correct: false },
        { letter: 'B', text: 'cates', correct: false },
        { letter: 'C', text: 'cats', correct: true },
        { letter: 'D', text: 'a cat', correct: false },
      ],
      explanation:
        '2つ<ruby>以上<rt>いじょう</rt></ruby>のときはおしりに <strong>s</strong> をつけるよ。cat → <strong>cats</strong>',
    },
    {
      type: 'date',
      text: 'this と that',
    },
    {
      type: 'narrator',
      text: '<ruby>次<rt>つぎ</rt></ruby>は「これ」「あれ」の<ruby>言<rt>い</rt></ruby>い方を<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>覚<rt>おぼ</rt></ruby>えよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この2つの<ruby>英文<rt>えいぶん</rt></ruby>を<ruby>比<rt>くら</rt></ruby>べてみよう！<br/><br/><strong>This is a pen.</strong>（これはペンです。）<br/><strong>That is a book.</strong>（あれは本です。）',
      speakable: ['This is a pen.', 'That is a book.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'This と That って何がちがうんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'いい<ruby>質問<rt>しつもん</rt></ruby>！<br/><br/><strong>this</strong> =「これ」→ <strong>近く</strong>にあるものを<ruby>指<rt>さ</rt></ruby>すとき<br/><strong>that</strong> =「あれ」→ <strong><ruby>遠<rt>とお</rt></ruby>く</strong>にあるものを<ruby>指<rt>さ</rt></ruby>すとき<br/><br/>手が<ruby>届<rt>とど</rt></ruby>くくらい近くなら <strong>this</strong>、<ruby>離<rt>はな</rt></ruby>れているなら <strong>that</strong> だよ！',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '「<ruby>疑問文<rt>ぎもんぶん</rt></ruby>（〜ですか？と<ruby>聞<rt>き</rt></ruby>く文）」にするときはどうなりますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>例文<rt>れいぶん</rt></ruby>で見てみよう！<br/><br/><strong>That is a school.</strong>（あれは<ruby>学校<rt>がっこう</rt></ruby>です。）<br/>→ <strong>Is that a school?</strong>（あれは<ruby>学校<rt>がっこう</rt></ruby>ですか？）<br/><br/>be<ruby>動詞<rt>どうし</rt></ruby>の is を前にもってくるだけ！<ruby>答<rt>こた</rt></ruby>え方は <strong>Yes, it is.</strong> / <strong>No, it is not.</strong> だよ。this も that も、<ruby>答<rt>こた</rt></ruby>えるときは <strong>it</strong> を使うよ。',
      speakable: ['Is that a school?', 'Yes, it is.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'be<ruby>動詞<rt>どうし</rt></ruby>のときと<ruby>同<rt>おな</rt></ruby>じやり方ですね！<ruby>答<rt>こた</rt></ruby>えるときは it を使うんだ！',
    },
    {
      type: 'summary-point',
      text: '<strong>this</strong> = 近くのもの（これ）／ <strong>that</strong> = <ruby>遠<rt>とお</rt></ruby>くのもの（あれ）→ <ruby>答<rt>こた</rt></ruby>えるときは <strong>it</strong>',
    },
    {
      type: 'quiz',
      question:
        '（遠くの建物を指して）「あれは図書館ですか？」を英語にすると？',
      options: [
        { letter: 'A', text: 'This is a library?', correct: false },
        { letter: 'B', text: 'Is that a library?', correct: true },
        { letter: 'C', text: 'Is this a library?', correct: false },
        { letter: 'D', text: 'That a library is?', correct: false },
      ],
      explanation:
        '<ruby>遠<rt>とお</rt></ruby>くのものを<ruby>指<rt>さ</rt></ruby>すときは <strong>that</strong> を使うよ。「〜ですか？」だから is を前にもってきて <strong>Is that a library?</strong>',
    },
    {
      type: 'comparison',
      title: '数と距離に注目しよう',
      rows: [
        ['近くの1個', 'This is an apple.'],
        ['遠くの1個', 'That is an apple.'],
        ['2個', 'I have two apples.'],
      ],
    },
    {
      type: 'end',
      points: [
        '1つのとき → 前に <strong>a</strong>（a, i, u, e, o の<ruby>音<rt>おと</rt></ruby>ではじまるときは <strong>an</strong>）',
        '2つ<ruby>以上<rt>いじょう</rt></ruby>のとき → おしりに <strong>s</strong>（x, s, ch, sh で<ruby>終<rt>お</rt></ruby>わるときは <strong>es</strong>）',
        '<strong>this</strong> = 近くのもの（これ）、<strong>that</strong> = <ruby>遠<rt>とお</rt></ruby>くのもの（あれ）',
        'this / that の<ruby>答<rt>こた</rt></ruby>え方は <strong>it</strong> を使う',
      ],
    },
  ],
};
