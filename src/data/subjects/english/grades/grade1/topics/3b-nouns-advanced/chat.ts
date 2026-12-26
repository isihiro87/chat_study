import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const nounsAdvancedChat: HistoryChat = {
  id: 'eng-nouns-advanced',
  icon: '📝',
  title: '名詞の応用をマスターしよう',
  subtitle: '〜中1英語〜 不規則複数形 / How many / these・those',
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
      text: '<ruby>不規則<rt>ふきそく</rt></ruby>な<ruby>複数形<rt>ふくすうけい</rt></ruby>',
    },
    {
      type: 'narrator',
      text: 's をつけるだけじゃない！<ruby>特別<rt>とくべつ</rt></ruby>な形にかわる<ruby>名詞<rt>めいし</rt></ruby>もあるよ。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>実<rt>じつ</rt></ruby>は、おしりに s をつけない<ruby>複数形<rt>ふくすうけい</rt></ruby>もあるんだ。こういうのを<strong><ruby>不規則<rt>ふきそく</rt></ruby><ruby>複数形<rt>ふくすうけい</rt></ruby></strong>っていうよ。<br/><br/><strong>child → children</strong>（<ruby>子<rt>こ</rt></ruby>ども → <ruby>子<rt>こ</rt></ruby>どもたち）<br/><strong>man → men</strong>（<ruby>男<rt>おとこ</rt></ruby>の人 → <ruby>男<rt>おとこ</rt></ruby>の人たち）<br/><strong>woman → women</strong>（<ruby>女<rt>おんな</rt></ruby>の人 → <ruby>女<rt>おんな</rt></ruby>の人たち）',
      speakable: ['child, children', 'man, men', 'woman, women'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'えっ！childs じゃなくて <strong>children</strong>！？ぜんぜんちがう形になるんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まだあるよ！<ruby>体<rt>からだ</rt></ruby>のパーツにも<ruby>不規則<rt>ふきそく</rt></ruby>な形があるんだ。<br/><br/><strong>tooth → teeth</strong>（<ruby>歯<rt>は</rt></ruby> → <ruby>歯<rt>は</rt></ruby>〔<ruby>複数<rt>ふくすう</rt></ruby>〕）<br/><strong>foot → feet</strong>（<ruby>足<rt>あし</rt></ruby> → <ruby>足<rt>あし</rt></ruby>〔<ruby>複数<rt>ふくすう</rt></ruby>〕）<br/><br/>それから、<ruby>単数<rt>たんすう</rt></ruby>も<ruby>複数<rt>ふくすう</rt></ruby>も<strong>形がかわらない</strong>ものもあるよ。<br/><strong>fish → fish</strong>（<ruby>魚<rt>さかな</rt></ruby>）<br/><strong>sheep → sheep</strong>（ひつじ）',
      speakable: ['tooth, teeth', 'foot, feet', 'fish', 'sheep'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'fish はそのままなんだ！<ruby>数<rt>かず</rt></ruby>が多くても fish なんですね。<ruby>覚<rt>おぼ</rt></ruby>えるしかないですね…！',
    },
    {
      type: 'summary-point',
      text: '<strong><ruby>不規則<rt>ふきそく</rt></ruby><ruby>複数形<rt>ふくすうけい</rt></ruby></strong>：child→children, man→men, woman→women, tooth→teeth, foot→feet ／ <strong>形がかわらない</strong>：fish, sheep',
    },
    {
      type: 'quiz',
      question:
        '「I have two (　　).（私は足が2本あります。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'feet', correct: true },
        { letter: 'B', text: 'foot', correct: false },
        { letter: 'C', text: 'foots', correct: false },
        { letter: 'D', text: 'feets', correct: false },
      ],
      explanation:
        'foot の<ruby>複数形<rt>ふくすうけい</rt></ruby>は<ruby>不規則<rt>ふきそく</rt></ruby>で <strong>feet</strong> だよ。foots ではないので<ruby>注意<rt>ちゅうい</rt></ruby>！',
    },
    {
      type: 'date',
      text: 'How many 〜?（いくつ？）',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>数<rt>かず</rt></ruby>をたずねたいときは <strong>How many</strong> を使うよ。<br/><br/><strong>How many books do you have?</strong><br/>（あなたは本を<ruby>何冊<rt>なんさつ</rt></ruby>もっていますか？）<br/><br/>ポイントは、How many のあとには<strong><ruby>必<rt>かなら</rt></ruby>ず<ruby>複数形<rt>ふくすうけい</rt></ruby></strong>がくること！',
      speakable: ['How many books do you have?'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '<ruby>答<rt>こた</rt></ruby>え方はどうなりますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<ruby>数字<rt>すうじ</rt></ruby>を使って<ruby>答<rt>こた</rt></ruby>えるよ！<br/><br/><strong>How many books do you have?</strong><br/>→ <strong>I have three books.</strong>（3<ruby>冊<rt>さつ</rt></ruby>もっています。）<br/><br/><strong>How many children do you see?</strong><br/>→ <strong>I see five children.</strong>（<ruby>子<rt>こ</rt></ruby>どもが5人見えます。）<br/><br/>さっき<ruby>覚<rt>おぼ</rt></ruby>えた<ruby>不規則<rt>ふきそく</rt></ruby><ruby>複数形<rt>ふくすうけい</rt></ruby>もそのまま使うよ！',
      speakable: [
        'How many books do you have?',
        'I have three books.',
        'How many children do you see?',
        'I see five children.',
      ],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'How many のあとは<ruby>複数形<rt>ふくすうけい</rt></ruby>！<ruby>答<rt>こた</rt></ruby>えるときも<ruby>複数形<rt>ふくすうけい</rt></ruby>を使うんですね！',
    },
    {
      type: 'summary-point',
      text: '<strong>How many + <ruby>複数形<rt>ふくすうけい</rt></ruby></strong> で「いくつ〜？」とたずねる → <ruby>答<rt>こた</rt></ruby>えも<ruby>数字<rt>すうじ</rt></ruby> + <ruby>複数形<rt>ふくすうけい</rt></ruby>',
    },
    {
      type: 'quiz',
      question: '「あなたはペンを何本もっていますか？」を英語にすると？',
      options: [
        { letter: 'A', text: 'How many pen do you have?', correct: false },
        { letter: 'B', text: 'How many pens are you have?', correct: false },
        { letter: 'C', text: 'How much pens do you have?', correct: false },
        { letter: 'D', text: 'How many pens do you have?', correct: true },
      ],
      explanation:
        'How many のあとには<strong><ruby>複数形<rt>ふくすうけい</rt></ruby></strong>がくるよ。pen → <strong>pens</strong> にするのがポイント！',
    },
    {
      type: 'date',
      text: 'these と those（<ruby>複数<rt>ふくすう</rt></ruby>の「これら・あれら」）',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'this と that には<ruby>複数形<rt>ふくすうけい</rt></ruby>があるよ！<br/><br/><strong>this（これ）→ these（これら）</strong><br/><strong>that（あれ）→ those（あれら）</strong><br/><br/><ruby>指<rt>さ</rt></ruby>すものが2つ<ruby>以上<rt>いじょう</rt></ruby>あるときに使うんだ。',
      speakable: ['this, these', 'that, those'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'this にも<ruby>複数形<rt>ふくすうけい</rt></ruby>があるんだ！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>比<rt>くら</rt></ruby>べてみよう！<br/><br/><strong>This is a pen.</strong>（これはペンです。）<br/>→ <strong>These are pens.</strong>（これらはペンです。）<br/><br/><strong>That is a book.</strong>（あれは本です。）<br/>→ <strong>Those are books.</strong>（あれらは本です。）<br/><br/><ruby>複数<rt>ふくすう</rt></ruby>だから be<ruby>動詞<rt>どうし</rt></ruby>も <strong>is → are</strong> にかわるよ！',
      speakable: ['These are pens.', 'Those are books.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'these / those のときは are を使うんですね。<ruby>名詞<rt>めいし</rt></ruby>も<ruby>複数形<rt>ふくすうけい</rt></ruby>にするんだ！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'その<ruby>通<rt>とお</rt></ruby>り！<ruby>疑問文<rt>ぎもんぶん</rt></ruby>もかんたんだよ。<br/><br/><strong>Are these your books?</strong>（これらはあなたの本ですか？）<br/>→ <strong>Yes, they are.</strong> / <strong>No, they are not.</strong><br/><br/>this / that は <strong>it</strong> で<ruby>答<rt>こた</rt></ruby>えたけど、these / those は <strong>they</strong> で<ruby>答<rt>こた</rt></ruby>えるよ！',
      speakable: [
        'Are these your books?',
        'Yes, they are.',
        'No, they are not.',
      ],
    },
    {
      type: 'summary-point',
      text: '<strong>these</strong> = this の<ruby>複数形<rt>ふくすうけい</rt></ruby>（これら）／ <strong>those</strong> = that の<ruby>複数形<rt>ふくすうけい</rt></ruby>（あれら）→ be<ruby>動詞<rt>どうし</rt></ruby>は <strong>are</strong>、<ruby>答<rt>こた</rt></ruby>えは <strong>they</strong>',
    },
    {
      type: 'quiz',
      question:
        '（近くのノートを2冊指して）「これらはあなたのノートですか？」を英語にすると？',
      options: [
        { letter: 'A', text: 'Is this your notebook?', correct: false },
        { letter: 'B', text: 'Are those your notebooks?', correct: false },
        { letter: 'C', text: 'Are these your notebooks?', correct: true },
        { letter: 'D', text: 'These are your notebooks?', correct: false },
      ],
      explanation:
        '近くのものが<ruby>複数<rt>ふくすう</rt></ruby>なので <strong>these</strong> を使うよ。<ruby>疑問文<rt>ぎもんぶん</rt></ruby>は are を前にもってきて <strong>Are these your notebooks?</strong>',
    },
    {
      type: 'comparison',
      title: '遠くにいる子どもを数えよう',
      rows: [
        ['1人', 'That is a child.'],
        ['複数', 'Those are children.'],
        ['人数を聞く', 'How many children are there?'],
      ],
    },
    {
      type: 'end',
      points: [
        '<strong><ruby>不規則<rt>ふきそく</rt></ruby><ruby>複数形<rt>ふくすうけい</rt></ruby></strong>：child→children, man→men, woman→women, tooth→teeth, foot→feet',
        '<strong>形がかわらない<ruby>複数形<rt>ふくすうけい</rt></ruby></strong>：fish, sheep',
        '<strong>How many + <ruby>複数形<rt>ふくすうけい</rt></ruby></strong> で「いくつ〜？」とたずねる',
        '<strong>these</strong>（これら）/ <strong>those</strong>（あれら）→ be<ruby>動詞<rt>どうし</rt></ruby>は are、<ruby>答<rt>こた</rt></ruby>えは they',
      ],
    },
  ],
};
