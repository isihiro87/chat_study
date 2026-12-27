import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const thirdPersonSingularChat: HistoryChat = {
  id: 'eng-third-person-singular',
  icon: '👆',
  title: '三人称単数現在をマスターしよう',
  subtitle: '〜中1英語〜 he / she / it + 動詞s',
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
      text: 'he / she / it のときの<ruby>動詞<rt>どうし</rt></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>一般動詞<rt>いっぱんどうし</rt></ruby>のトピックでも少しやったけど、he / she / it のときの<ruby>動詞<rt>どうし</rt></ruby>のかたちをくわしく見ていこう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この2つの<ruby>例文<rt>れいぶん</rt></ruby>を<ruby>比<rt>くら</rt></ruby>べてみよう！<br/><br/><strong>I play soccer.</strong>（<ruby>私<rt>わたし</rt></ruby>はサッカーをします。）<br/><strong>He plays soccer.</strong>（<ruby>彼<rt>かれ</rt></ruby>はサッカーをします。）',
      speakable: ['I play soccer.', 'He plays soccer.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'He のときは play<strong>s</strong> になってますね！ s がついてる！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'よく<ruby>気<rt>き</rt></ruby>づいたね！<ruby>英語<rt>えいご</rt></ruby>では「だれが」が <strong>he（<ruby>彼<rt>かれ</rt></ruby>）</strong>、<strong>she（<ruby>彼女<rt>かのじょ</rt></ruby>）</strong>、<strong>it（それ）</strong> のように<strong>1人・1つ</strong>のとき、<ruby>動詞<rt>どうし</rt></ruby>のおしりに <strong>s</strong> をつけるんだよ。<br/><br/><strong>I</strong> play → そのまま<br/><strong>He</strong> play<strong>s</strong> → s がつく！<br/><strong>She</strong> like<strong>s</strong> → s がつく！',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'I や you のときは s をつけなくていいんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'そう！<ruby>整理<rt>せいり</rt></ruby>してみよう。<br/><br/>👤 <strong>I</strong> play → s <strong>つけない</strong><br/>👤 <strong>You</strong> play → s <strong>つけない</strong><br/>👤 <strong>He / She / It</strong> play<strong>s</strong> → s <strong>つける！</strong><br/>👥 <strong>We / They</strong> play → s <strong>つけない</strong><br/><br/><strong>he / she / it だけ<ruby>特別<rt>とくべつ</rt></ruby></strong>！<ruby>覚<rt>おぼ</rt></ruby>えておいてね。',
    },
    {
      type: 'summary-point',
      text: 'he / she / it（1人・1つ）のとき → <ruby>動詞<rt>どうし</rt></ruby>のおしりに <strong>s</strong> をつける',
    },
    {
      type: 'quiz',
      question:
        '「She (　　) music.（彼女は音楽が好きです。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'like', correct: false },
        { letter: 'B', text: 'is like', correct: false },
        { letter: 'C', text: 'liking', correct: false },
        { letter: 'D', text: 'likes', correct: true },
      ],
      explanation:
        'She は1人だから、<ruby>動詞<rt>どうし</rt></ruby>のおしりに s をつけるよ。like → <strong>likes</strong>',
    },
    {
      type: 'date',
      text: 's / es のつけ方',
    },
    {
      type: 'narrator',
      text: 's をつけるだけじゃない<ruby>特別<rt>とくべつ</rt></ruby>な場合もあるよ。<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>確認<rt>かくにん</rt></ruby>しよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>He watches TV every day.</strong><br/>（<ruby>彼<rt>かれ</rt></ruby>は<ruby>毎日<rt>まいにち</rt></ruby>テレビを見ます。）<br/><br/>watch に s じゃなくて <strong>es</strong> がついてるね。なんでかわかるかな？',
      speakable: ['He watches TV every day.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'confused',
      text: 'watchs じゃないんですか？ なんで es なんだろう…？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>動詞<rt>どうし</rt></ruby>のおしりが <strong>s, x, ch, sh, o</strong> で<ruby>終<rt>お</rt></ruby>わるときは、<strong>s じゃなくて es</strong> をつけるんだよ。<br/><br/>watch → watch<strong>es</strong>（ch で<ruby>終<rt>お</rt></ruby>わる）<br/>go → go<strong>es</strong>（o で<ruby>終<rt>お</rt></ruby>わる）<br/>wash → wash<strong>es</strong>（sh で<ruby>終<rt>お</rt></ruby>わる）<br/><br/>もう1つ、y で<ruby>終<rt>お</rt></ruby>わるときは <strong>y を i にかえて es</strong> だよ。<br/><br/>study → stud<strong>ies</strong>',
      speakable: ['She goes to school.', 'He studies English.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '<ruby>名詞<rt>めいし</rt></ruby>の<ruby>複数形<rt>ふくすうけい</rt></ruby>のときと<ruby>同<rt>おな</rt></ruby>じルールですね！ box → boxes、city → cities と<ruby>似<rt>に</rt></ruby>てる！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'すごい！よく<ruby>気<rt>き</rt></ruby>づいたね！<ruby>名詞<rt>めいし</rt></ruby>の「2つ<ruby>以上<rt>いじょう</rt></ruby>」のつけ方と、<ruby>動詞<rt>どうし</rt></ruby>の s のつけ方はほぼ<ruby>同<rt>おな</rt></ruby>じルールなんだ。<br/><br/>もう1つ<ruby>特別<rt>とくべつ</rt></ruby>な<ruby>動詞<rt>どうし</rt></ruby>を<ruby>覚<rt>おぼ</rt></ruby>えておこう。<br/><br/><strong>have</strong> は he / she / it のとき <strong>has</strong> になるよ。<br/><br/><strong>She has a dog.</strong>（<ruby>彼女<rt>かのじょ</rt></ruby>はイヌを<ruby>飼<rt>か</rt></ruby>っています。）',
      speakable: ['She has a dog.'],
    },
    {
      type: 'summary-point',
      text: 'ふつうは <strong>s</strong>、s/x/ch/sh/oで<ruby>終<rt>お</rt></ruby>わるときは <strong>es</strong>、yで<ruby>終<rt>お</rt></ruby>わるときは <strong>yをiにかえてes</strong>、have → <strong>has</strong>',
    },
    {
      type: 'quiz',
      question:
        '「He (　　) to school.（彼は学校に行きます。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'go', correct: false },
        { letter: 'B', text: 'gos', correct: false },
        { letter: 'C', text: 'goes', correct: true },
        { letter: 'D', text: 'going', correct: false },
      ],
      explanation:
        'He は1人だから s つき形にするよ。go は o で<ruby>終<rt>お</rt></ruby>わるから <strong>es</strong> をつけて <strong>goes</strong> だよ。',
    },
    {
      type: 'date',
      text: '「〜しない」「〜しますか？」',
    },
    {
      type: 'narrator',
      text: 'he / she / it のとき、「〜しない」「〜しますか？」はどうなるかな？<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>確認<rt>かくにん</rt></ruby>！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: "この2つの<ruby>例文<rt>れいぶん</rt></ruby>を<ruby>比<rt>くら</rt></ruby>べてみよう！<br/><br/><strong>I don't like math.</strong>（<ruby>私<rt>わたし</rt></ruby>は<ruby>数学<rt>すうがく</rt></ruby>が<ruby>好<rt>す</rt></ruby>きじゃないです。）<br/><strong>He doesn't like math.</strong>（<ruby>彼<rt>かれ</rt></ruby>は<ruby>数学<rt>すうがく</rt></ruby>が<ruby>好<rt>す</rt></ruby>きじゃないです。）",
      speakable: ["I don't like math.", "He doesn't like math."],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: "I のときは don't で、He のときは <strong>doesn't</strong> にかわってる！あと likes じゃなくて like になってますね。",
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: "よく見てるね！ he / she / it の「〜しない」は <strong>doesn't + もとの形</strong> だよ。<br/><br/>He like<strong>s</strong> math.<br/>→ He <strong>doesn't like</strong> math.<br/><br/>s が doesn't に<ruby>引<rt>ひ</rt></ruby>っこしたイメージだね！「〜しますか？」も<ruby>同<rt>おな</rt></ruby>じで、<strong>Does</strong> を使うよ。<br/><br/><strong>Does she play tennis?</strong>（<ruby>彼女<rt>かのじょ</rt></ruby>はテニスをしますか？）<br/><ruby>答<rt>こた</rt></ruby>え: <strong>Yes, she does.</strong> / <strong>No, she doesn't.</strong>",
      speakable: ['Does she play tennis?', 'Yes, she does.'],
    },
    {
      type: 'summary-point',
      text: "he / she / it の「〜しない」→ <strong>doesn't</strong> + もとの形 ／「〜しますか？」→ <strong>Does</strong> を<ruby>一番<rt>いちばん</rt></ruby><ruby>最初<rt>さいしょ</rt></ruby>に",
    },
    {
      type: 'quiz',
      question:
        '「She likes cats.（彼女はネコが好きです。）」を「〜しない」の文にすると？',
      options: [
        { letter: 'A', text: "She don't like cats.", correct: false },
        { letter: 'B', text: "She doesn't like cats.", correct: true },
        { letter: 'C', text: "She isn't like cats.", correct: false },
        { letter: 'D', text: "She doesn't likes cats.", correct: false },
      ],
      explanation:
        "She は1人だから <strong>doesn't</strong> を使うよ。likes の s が<ruby>消<rt>き</rt></ruby>えて <strong>like</strong> にもどるよ。",
    },
    {
      type: 'date',
      text: '<ruby>人名<rt>じんめい</rt></ruby>・家族が<ruby>主語<rt>しゅご</rt></ruby>のとき＆<ruby>頻度<rt>ひんど</rt></ruby>の<ruby>副詞<rt>ふくし</rt></ruby>',
    },
    {
      type: 'narrator',
      text: 'he / she / it だけじゃなく、<ruby>人<rt>ひと</rt></ruby>の名前や家族も<ruby>三人称単数<rt>さんにんしょうたんすう</rt></ruby>になるよ。<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>確認<rt>かくにん</rt></ruby>しよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>人<rt>ひと</rt></ruby>の名前や家族も、1人なら<ruby>三人称単数<rt>さんにんしょうたんすう</rt></ruby>だよ。<br/><br/><strong>Ken plays soccer.</strong>（ケンはサッカーをします。）<br/><strong>My sister likes music.</strong>（<ruby>私<rt>わたし</rt></ruby>の<ruby>姉<rt>あね</rt></ruby>は<ruby>音楽<rt>おんがく</rt></ruby>が<ruby>好<rt>す</rt></ruby>きです。）<br/><strong>Your father teaches math.</strong>（あなたのお<ruby>父<rt>とう</rt></ruby>さんは<ruby>数学<rt>すうがく</rt></ruby>を<ruby>教<rt>おし</rt></ruby>えます。）',
      speakable: [
        'Ken plays soccer.',
        'My sister likes music.',
        'Your father teaches math.',
      ],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'Ken も My sister も<ruby>全部<rt>ぜんぶ</rt></ruby> s がついてる！ 1人の人なら<ruby>全部<rt>ぜんぶ</rt></ruby><ruby>三人称単数<rt>さんにんしょうたんすう</rt></ruby>なんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'Ken と My sister はそうだね。でも、1人でも I は一人称、you は二人称だよ。<ruby>迷<rt>まよ</rt></ruby>ったら「<strong>その人を he か she に<ruby>置<rt>お</rt></ruby>きかえられるか？</strong>」を<ruby>考<rt>かんが</rt></ruby>えてみてね。<br/><br/>Ken → <strong>he</strong> に<ruby>置<rt>お</rt></ruby>きかえられる → s つける！<br/>My sister → <strong>she</strong> に<ruby>置<rt>お</rt></ruby>きかえられる → s つける！',
    },
    {
      type: 'summary-point',
      text: '<ruby>人名<rt>じんめい</rt></ruby>（Ken, Amy）や家族（My brother, Your mother）も1人なら<ruby>三人称単数<rt>さんにんしょうたんすう</rt></ruby> → <strong>動詞に s</strong>',
    },
    {
      type: 'quiz',
      question:
        '「My sister (　　) English.（私の姉は英語を勉強します。）」の (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'studies', correct: true },
        { letter: 'B', text: 'studys', correct: false },
        { letter: 'C', text: 'studying', correct: false },
        { letter: 'D', text: 'study', correct: false },
      ],
      explanation:
        '<strong>正解はA</strong>です。My sister は1人（she に<ruby>置<rt>お</rt></ruby>きかえられる）だから<ruby>三人称単数<rt>さんにんしょうたんすう</rt></ruby>。study は y を i にかえて es → studies だよ。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'つぎは「よく〜する」「いつも〜する」の<ruby>言<rt>い</rt></ruby>い方だよ。<br/><br/><strong>He often watches TV.</strong>（<ruby>彼<rt>かれ</rt></ruby>はよくテレビを見ます。）<br/><strong>She usually goes to school by bike.</strong>（<ruby>彼女<rt>かのじょ</rt></ruby>はふだん<ruby>自転車<rt>じてんしゃ</rt></ruby>で<ruby>学校<rt>がっこう</rt></ruby>に<ruby>行<rt>い</rt></ruby>きます。）<br/><strong>Ken studies English every day.</strong>（ケンは<ruby>毎日<rt>まいにち</rt></ruby><ruby>英語<rt>えいご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>します。）',
      speakable: [
        'He often watches TV.',
        'She usually goes to school by bike.',
        'Ken studies English every day.',
      ],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'often とか usually って<ruby>動詞<rt>どうし</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に<ruby>置<rt>お</rt></ruby>いてますね。every day は<ruby>最後<rt>さいご</rt></ruby>にあるけど…<ruby>場所<rt>ばしょ</rt></ruby>がちがうんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'いいところに<ruby>気<rt>き</rt></ruby>づいた！ <ruby>整理<rt>せいり</rt></ruby>するとこうだよ。<br/><br/><strong>often, usually, sometimes</strong> → <ruby>動詞<rt>どうし</rt></ruby>の<strong><ruby>前<rt>まえ</rt></ruby></strong>に<ruby>置<rt>お</rt></ruby>く<br/>He <strong>often</strong> plays soccer.<br/><br/><strong>every day, on weekends</strong> → 文の<strong><ruby>最後<rt>さいご</rt></ruby></strong>に<ruby>置<rt>お</rt></ruby>く<br/>She plays tennis <strong>on weekends</strong>.',
    },
    {
      type: 'summary-point',
      text: '<ruby>頻度<rt>ひんど</rt></ruby>の<ruby>副詞<rt>ふくし</rt></ruby>（often / usually / sometimes）はふつう一般<ruby>動詞<rt>どうし</rt></ruby>の<strong><ruby>前<rt>まえ</rt></ruby></strong>、every day / on weekends はふつう文の<strong><ruby>最後<rt>さいご</rt></ruby></strong>。be動詞ならその後ろが基本だよ。例：He is often late.（彼はよく遅刻します。）',
    },
    {
      type: 'quiz',
      question:
        '「Ken often (　　) soccer.（ケンはよくサッカーをします。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'play', correct: false },
        { letter: 'B', text: 'playes', correct: false },
        { letter: 'C', text: 'playing', correct: false },
        { letter: 'D', text: 'plays', correct: true },
      ],
      explanation:
        'Ken は1人（三人称単数）だから play に s をつけて <strong>plays</strong> にするよ。often があっても動詞の形は変わらないよ。',
    },
    {
      type: 'comparison',
      title: '頻度を表す語と動詞の位置',
      rows: [
        ['私はよく', 'I often play soccer.'],
        ['ケンはよく', 'Ken often plays soccer.'],
        ['ケンはときどき', 'Ken sometimes plays soccer.'],
        ['ケンは毎日', 'Ken plays soccer every day.'],
      ],
    },
    {
      type: 'end',
      points: [
        'he / she / it のとき → <ruby>動詞<rt>どうし</rt></ruby>のおしりに <strong>s</strong> をつける',
        's / x / ch / sh / o で<ruby>終<rt>お</rt></ruby>わるときは <strong>es</strong>、y で<ruby>終<rt>お</rt></ruby>わるときは <strong>y を i にかえて es</strong>',
        'have は<ruby>特別<rt>とくべつ</rt></ruby>で <strong>has</strong> になる',
        "「〜しない」→ <strong>doesn't</strong> + もとの形、「〜しますか？」→ <strong>Does</strong> を前に",
        '<ruby>人名<rt>じんめい</rt></ruby>・家族（Ken, My sister）も1人なら<ruby>三人称単数<rt>さんにんしょうたんすう</rt></ruby>',
        '<ruby>頻度<rt>ひんど</rt></ruby>の<ruby>副詞<rt>ふくし</rt></ruby>（often / usually）は<ruby>動詞<rt>どうし</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>、every day は文の<ruby>最後<rt>さいご</rt></ruby>',
      ],
    },
  ],
};
