import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const indirectQuestionsChat: HistoryChat = {
  id: 'eng-indirect-questions',
  icon: '🤔',
  title: '間接疑問文を覚えよう',
  subtitle: '〜中3英語〜 I know what he likes.',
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
      text: '<ruby>間接疑問文<rt>かんせつぎもんぶん</rt></ruby>（what / who）',
    },
    {
      type: 'narrator',
      text: '<ruby>今日<rt>きょう</rt></ruby>は<strong><ruby>間接疑問文<rt>かんせつぎもんぶん</rt></ruby></strong>を<ruby>覚<rt>おぼ</rt></ruby>えよう。<ruby>間接疑問文<rt>かんせつぎもんぶん</rt></ruby>とは、<ruby>疑問<rt>ぎもん</rt></ruby>のことばが文の<ruby>途中<rt>とちゅう</rt></ruby>に入る<ruby>言<rt>い</rt></ruby>い方だよ。<ruby>例文<rt>れいぶん</rt></ruby>から見ていこう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まずこの2つの<ruby>例文<rt>れいぶん</rt></ruby>を<ruby>比<rt>くら</rt></ruby>べてみよう！<br/><br/>① <strong>What does he like?</strong>（<ruby>彼<rt>かれ</rt></ruby>は何が<ruby>好<rt>す</rt></ruby>きですか？）<br/><br/>② <strong>I know what he likes.</strong>（<ruby>私<rt>わたし</rt></ruby>は<ruby>彼<rt>かれ</rt></ruby>が何を<ruby>好<rt>す</rt></ruby>きか知っています。）<br/><br/>①はふつうの<ruby>疑問文<rt>ぎもんぶん</rt></ruby>。②はその<ruby>疑問<rt>ぎもん</rt></ruby>が文の<ruby>途中<rt>とちゅう</rt></ruby>に入っているね。',
      speakable: ['What does he like?', 'I know what he likes.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'あれ？①は does he like なのに、②は he likes になってる！ことばの<ruby>並<rt>なら</rt></ruby>べ方がちがいますね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'よく<ruby>気<rt>き</rt></ruby>づいたね！ それが<ruby>間接疑問文<rt>かんせつぎもんぶん</rt></ruby>の<ruby>最大<rt>さいだい</rt></ruby>のポイント！<br/><br/><ruby>疑問<rt>ぎもん</rt></ruby>のことばが文の<ruby>途中<rt>とちゅう</rt></ruby>に入ると、そのうしろは<strong>「主語 + <ruby>動詞<rt>どうし</rt></ruby>」の<ruby>順番<rt>じゅんばん</rt></ruby></strong>になるんだ。<ruby>疑問文<rt>ぎもんぶん</rt></ruby>のことばの<ruby>並<rt>なら</rt></ruby>べ方にはならないよ！<br/><br/>❌ I know what <strong>does he like</strong>.<br/>⭕ I know what <strong>he likes</strong>.',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '<ruby>疑問<rt>ぎもん</rt></ruby>のことばのあとは「主語 + <ruby>動詞<rt>どうし</rt></ruby>」の<ruby>順番<rt>じゅんばん</rt></ruby>にするんですね。does も<ruby>消<rt>き</rt></ruby>えてる！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: "その<ruby>通<rt>とお</rt></ruby>り！ does が<ruby>消<rt>き</rt></ruby>えるかわりに、<ruby>動詞<rt>どうし</rt></ruby>に s がもどるんだよ。もう少し<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう。<br/><br/><strong>I don't know who made this cake.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>は<ruby>誰<rt>だれ</rt></ruby>がこのケーキを作ったか知りません。）<br/><br/><strong>Do you know what she wants?</strong><br/>（あなたは<ruby>彼女<rt>かのじょ</rt></ruby>が何をほしいか知っていますか？）",
      speakable: [
        "I don't know who made this cake.",
        'Do you know what she wants?',
      ],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'Do you know ... ? のうしろにも<ruby>間接疑問文<rt>かんせつぎもんぶん</rt></ruby>が入るんですね！ what she wants で「<ruby>彼女<rt>かのじょ</rt></ruby>が何をほしいか」だ！',
    },
    {
      type: 'summary-point',
      text: '<ruby>間接疑問文<rt>かんせつぎもんぶん</rt></ruby>: <ruby>疑問<rt>ぎもん</rt></ruby>のことばのあとは<strong>「主語 + <ruby>動詞<rt>どうし</rt></ruby>」の<ruby>順番<rt>じゅんばん</rt></ruby></strong>（<ruby>疑問文<rt>ぎもんぶん</rt></ruby>のことばの<ruby>並<rt>なら</rt></ruby>べ方にしない！）',
    },
    {
      type: 'quiz',
      question:
        '「I know what he (　　).（私は彼が何を好きか知っています。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'does likes', correct: false },
        { letter: 'B', text: 'like', correct: false },
        { letter: 'C', text: 'liking', correct: false },
        { letter: 'D', text: 'likes', correct: true },
      ],
      explanation:
        '<ruby>間接疑問文<rt>かんせつぎもんぶん</rt></ruby>では<ruby>疑問<rt>ぎもん</rt></ruby>のことばのあとは「主語 + <ruby>動詞<rt>どうし</rt></ruby>」の<ruby>順番<rt>じゅんばん</rt></ruby>。he（1人）だから <strong>likes</strong>（s つき）だよ。',
    },
    {
      type: 'date',
      text: '<ruby>間接疑問文<rt>かんせつぎもんぶん</rt></ruby>（where / when / how）',
    },
    {
      type: 'narrator',
      text: 'what や who <ruby>以外<rt>いがい</rt></ruby>にも、where / when / how でも<ruby>間接疑問文<rt>かんせつぎもんぶん</rt></ruby>が作れるよ！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>Do you know where she lives?</strong><br/>（あなたは<ruby>彼女<rt>かのじょ</rt></ruby>がどこに住んでいるか知っていますか？）<br/><br/>ふつうの<ruby>疑問文<rt>ぎもんぶん</rt></ruby>: Where <strong>does she live</strong>?<br/><ruby>間接疑問文<rt>かんせつぎもんぶん</rt></ruby>: where <strong>she lives</strong><br/><br/>やっぱり<ruby>疑問<rt>ぎもん</rt></ruby>のことばのあとは「主語 + <ruby>動詞<rt>どうし</rt></ruby>」だね！',
      speakable: ['Do you know where she lives?'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'where のあとも she lives の<ruby>順番<rt>じゅんばん</rt></ruby>ですね！ when や how も<ruby>同<rt>おな</rt></ruby>じですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: "まったく<ruby>同<rt>おな</rt></ruby>じルール！<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>確認<rt>かくにん</rt></ruby>しよう。<br/><br/><strong>Tell me when the party starts.</strong><br/>（パーティーがいつ<ruby>始<rt>はじ</rt></ruby>まるか教えてください。）<br/><br/><strong>I don't know how she did it.</strong><br/>（<ruby>彼女<rt>かのじょ</rt></ruby>がどうやってそれをしたか<ruby>私<rt>わたし</rt></ruby>は知りません。）<br/><br/>when / how のうしろも「主語 + <ruby>動詞<rt>どうし</rt></ruby>」の<ruby>順番<rt>じゅんばん</rt></ruby>だね。",
      speakable: [
        'Tell me when the party starts.',
        "I don't know how she did it.",
      ],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'Tell me のうしろにも<ruby>使<rt>つか</rt></ruby>えるんですね！ know だけじゃないんだ。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: "そう！ <ruby>間接疑問文<rt>かんせつぎもんぶん</rt></ruby>がよく使われるパターンをまとめるよ。<br/><br/>・<strong>I know</strong> what he likes.（〜を知っている）<br/>・<strong>Do you know</strong> where she lives?（〜を知っていますか？）<br/>・<strong>I don't know</strong> when it starts.（〜を知らない）<br/>・<strong>Tell me</strong> how you did it.（〜を教えて）<br/>・<strong>I wonder</strong> who he is.（〜かなあと思う）<br/><br/>どれも<ruby>疑問<rt>ぎもん</rt></ruby>のことばのあとは「主語 + <ruby>動詞<rt>どうし</rt></ruby>」の<ruby>順番<rt>じゅんばん</rt></ruby>だよ！",
    },
    {
      type: 'summary-point',
      text: 'I know / Do you know / Tell me / I wonder + <ruby>疑問<rt>ぎもん</rt></ruby>のことば + <strong>主語 + <ruby>動詞<rt>どうし</rt></ruby></strong>',
    },
    {
      type: 'quiz',
      question:
        '「Tell me when the meeting (　　).（会議がいつ始まるか教えてください。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'does start', correct: false },
        { letter: 'B', text: 'is start', correct: false },
        { letter: 'C', text: 'starts', correct: true },
        { letter: 'D', text: 'start does', correct: false },
      ],
      explanation:
        '<ruby>間接疑問文<rt>かんせつぎもんぶん</rt></ruby>では when のあとは「主語 + <ruby>動詞<rt>どうし</rt></ruby>」の<ruby>順番<rt>じゅんばん</rt></ruby>。the meeting（1つ）だから <strong>starts</strong> だよ。',
    },
    {
      type: 'comparison',
      title: '疑問詞の後ろの語順を比べよう',
      rows: [
        ['直接聞く', 'Where does Ken live?'],
        ['文に組み込む', 'Do you know where Ken lives?'],
        ['答える', 'I know where Ken lives.'],
      ],
    },
    {
      type: 'end',
      points: [
        '<ruby>間接疑問文<rt>かんせつぎもんぶん</rt></ruby> ＝ <ruby>疑問<rt>ぎもん</rt></ruby>のことばが文の<ruby>途中<rt>とちゅう</rt></ruby>に入る<ruby>言<rt>い</rt></ruby>い方',
        '<ruby>疑問<rt>ぎもん</rt></ruby>のことば（what / who / where / when / how）のあとは<strong>「主語 + <ruby>動詞<rt>どうし</rt></ruby>」の<ruby>順番<rt>じゅんばん</rt></ruby></strong>',
        '<ruby>疑問文<rt>ぎもんぶん</rt></ruby>のことばの<ruby>並<rt>なら</rt></ruby>べ方にはしない！（❌ does he like → ⭕ he likes）',
        'I know / Do you know / Tell me / I wonder などとセットで使うよ',
      ],
    },
  ],
};
