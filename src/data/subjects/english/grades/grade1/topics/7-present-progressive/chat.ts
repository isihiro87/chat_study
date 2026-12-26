import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const presentProgressiveChat: HistoryChat = {
  id: 'eng-present-progressive',
  icon: '🏃',
  title: '現在進行形を覚えよう',
  subtitle: '〜中1英語〜 be動詞 + 〜ing',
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
      text: '「今〜しているところ」の<ruby>言<rt>い</rt></ruby>い方',
    },
    {
      type: 'narrator',
      text: '「<ruby>私<rt>わたし</rt></ruby>はテレビを見ます」と「<ruby>私<rt>わたし</rt></ruby>は<strong>今</strong>テレビを見ています」は<ruby>英語<rt>えいご</rt></ruby>でどうちがうかな？<ruby>例文<rt>れいぶん</rt></ruby>で見てみよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まずこの<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>I am watching TV now.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>は<strong>今</strong>テレビを見ています。）<br/><br/>今までの「I watch TV.（テレビを見ます）」と<ruby>比<rt>くら</rt></ruby>べて、何がちがうかな？',
      speakable: ['I am watching TV now.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '<strong>am</strong> がついて、watch が <strong>watching</strong> にかわってる！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'よく<ruby>気<rt>き</rt></ruby>づいたね！「<strong>今まさにしているところ</strong>」と言いたいときは、<strong>be<ruby>動詞<rt>どうし</rt></ruby> + <ruby>動詞<rt>どうし</rt></ruby>ing</strong> の形にするんだ。これを<strong><ruby>現在進行形<rt>げんざいしんこうけい</rt></ruby></strong>と<ruby>呼<rt>よ</rt></ruby>ぶよ。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'He や She や They のときはどうなりますか？',
    },
    {
      type: 'image',
      src: '/images/chat/actions.webp',
      alt: '本を読んでいる男子と昼食を食べている女子',
      caption: '今していることを、He is … と She is … で言ってみよう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>確認<rt>かくにん</rt></ruby>しよう！<br/><br/><strong>He is reading a book now.</strong>（<ruby>彼<rt>かれ</rt></ruby>は今、本を読んでいます。）<br/><strong>She is eating lunch now.</strong>（<ruby>彼女<rt>かのじょ</rt></ruby>は今、昼食を食べています。）<br/><strong>We are playing soccer now.</strong>（<ruby>私<rt>わたし</rt></ruby>たちは今、サッカーをしています。）<br/><strong>They are listening to music now.</strong>（<ruby>彼<rt>かれ</rt></ruby>らは今、音楽を聞いています。）<br/><br/>be<ruby>動詞<rt>どうし</rt></ruby>は「だれが」でかわるよ。I → am、he/she → is、we/they → are！',
      speakable: [
        'He is reading a book now.',
        'She is eating lunch now.',
        'We are playing soccer now.',
        'They are listening to music now.',
      ],
    },
    {
      type: 'summary-point',
      text: '<ruby>現在進行形<rt>げんざいしんこうけい</rt></ruby>（今〜している）: <strong>be<ruby>動詞<rt>どうし</rt></ruby>（am/is/are）+ <ruby>動詞<rt>どうし</rt></ruby>ing</strong>',
    },
    {
      type: 'quiz',
      question:
        '「She is (　　) lunch now.（彼女は今、昼食を食べています。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'eat', correct: false },
        { letter: 'B', text: 'eats', correct: false },
        { letter: 'C', text: 'eating', correct: true },
        { letter: 'D', text: 'ate', correct: false },
      ],
      explanation:
        '「今〜している」は be<ruby>動詞<rt>どうし</rt></ruby> + <ruby>動詞<rt>どうし</rt></ruby>ing。eat の ing形は <strong>eating</strong>。',
    },
    {
      type: 'date',
      text: 'ing のつけ方',
    },
    {
      type: 'narrator',
      text: '<ruby>動詞<rt>どうし</rt></ruby>に ing をつけるとき、ちょっと<ruby>特別<rt>とくべつ</rt></ruby>なルールがあるよ。<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>確認<rt>かくにん</rt></ruby>しよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '2つの<ruby>例文<rt>れいぶん</rt></ruby>を<ruby>比<rt>くら</rt></ruby>べてみよう！<br/><br/><strong>I am writing a letter now.</strong>（<ruby>私<rt>わたし</rt></ruby>は今、手紙を書いています。）<br/><strong>The dog is running now.</strong>（その犬は今、走っています。）<br/><br/>write は writeing じゃなくて <strong>writing</strong>、run は runing じゃなくて <strong>running</strong>。なんでかわかるかな？',
      speakable: ['I am writing a letter now.', 'The dog is running now.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'confused',
      text: 'write は e が<ruby>消<rt>き</rt></ruby>えてる…！ run は n が2つになってる…！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'よく<ruby>気<rt>き</rt></ruby>づいたね！ ing のつけ方には3つのパターンがあるよ。<br/><br/>📝 <strong>ふつうはそのまま ing</strong><br/>play → play<strong>ing</strong> / read → read<strong>ing</strong> / eat → eat<strong>ing</strong> / study → study<strong>ing</strong><br/><br/>📝 <strong>e で<ruby>終<rt>お</rt></ruby>わるとき → e をとって ing</strong><br/>write → writ<strong>ing</strong> / use → us<strong>ing</strong> / make → mak<strong>ing</strong><br/><br/>📝 <strong>「<ruby>短<rt>みじか</rt></ruby>い<ruby>母音<rt>ぼいん</rt></ruby> + 子音」で<ruby>終<rt>お</rt></ruby>わるとき → 子音を<ruby>重<rt>かさ</rt></ruby>ねて ing</strong><br/>run → ru<strong>nn</strong>ing / swim → swi<strong>mm</strong>ing',
      speakable: ['She is using her notebook now.'],
    },
    {
      type: 'summary-point',
      text: 'ing のつけ方: <strong>そのまま ing</strong> ／ e で<ruby>終<rt>お</rt></ruby>わる → <strong>e をとって ing</strong> ／ <ruby>短<rt>みじか</rt></ruby>い母音+子音 → <strong>子音を<ruby>重<rt>かさ</rt></ruby>ねて ing</strong>',
    },
    {
      type: 'quiz',
      question: 'use の ing形として<ruby>正<rt>ただ</rt></ruby>しいのは？',
      options: [
        { letter: 'A', text: 'useing', correct: false },
        { letter: 'B', text: 'uses', correct: false },
        { letter: 'C', text: 'using', correct: true },
        { letter: 'D', text: 'ussing', correct: false },
      ],
      explanation:
        'use は語尾の e をとって <strong>using</strong>。e で<ruby>終<rt>お</rt></ruby>わる<ruby>動詞<rt>どうし</rt></ruby>のルール。',
    },
    {
      type: 'date',
      text: '「〜していない」「〜していますか？」',
    },
    {
      type: 'narrator',
      text: '<ruby>現在進行形<rt>げんざいしんこうけい</rt></ruby>の「〜していない」「〜していますか？」はどうなるかな？<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>確認<rt>かくにん</rt></ruby>！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>She is not playing the piano now.</strong><br/>（<ruby>彼女<rt>かのじょ</rt></ruby>は今、ピアノを弾いて<strong>いません</strong>。）<br/><br/>「She is playing 〜.」と<ruby>比<rt>くら</rt></ruby>べて何がちがうかな？',
      speakable: ['She is not playing the piano now.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'is の<ruby>後<rt>うし</rt></ruby>ろに <strong>not</strong> がついてる！ be<ruby>動詞<rt>どうし</rt></ruby>のときと<ruby>同<rt>おな</rt></ruby>じやり方ですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: "バッチリ！<ruby>現在進行形<rt>げんざいしんこうけい</rt></ruby>は be<ruby>動詞<rt>どうし</rt></ruby>を使うから、<ruby>否定文<rt>ひていぶん</rt></ruby>も<ruby>疑問文<rt>ぎもんぶん</rt></ruby>も、be<ruby>動詞<rt>どうし</rt></ruby>のときと<ruby>同<rt>おな</rt></ruby>じやり方だよ。<br/><br/>❌ She <strong>is not</strong> playing the piano now.（弾いていない）<br/>　　＝ She <strong>isn't</strong> playing the piano now.（短縮形）<br/>❓ <strong>Are</strong> you studying English now?（勉強していますか？）<br/>　　<ruby>答<rt>こた</rt></ruby>え: <strong>Yes, I am.</strong> / <strong>No, I'm not.</strong><br/>❓ <strong>Are</strong> they swimming in the park now?<br/>　　<ruby>答<rt>こた</rt></ruby>え: <strong>Yes, they are.</strong> / <strong>No, they aren't.</strong>",
      speakable: [
        'Are you studying English now?',
        'Yes, I am.',
        'Are they swimming in the park now?',
        "No, they aren't.",
      ],
    },
    {
      type: 'summary-point',
      text: '「〜していない」→ be<ruby>動詞<rt>どうし</rt></ruby> + <strong>not</strong> + ing ／「〜していますか？」→ <strong>be<ruby>動詞<rt>どうし</rt></ruby>を前に</strong>',
    },
    {
      type: 'quiz',
      question:
        '「Are you studying English now?（あなたは今、英語を勉強していますか？）」に「はい」で答えるとき、正しいのは？',
      options: [
        { letter: 'A', text: 'Yes, I do.', correct: false },
        { letter: 'B', text: 'Yes, I am.', correct: true },
        { letter: 'C', text: 'Yes, I studying.', correct: false },
        { letter: 'D', text: 'Yes, you are.', correct: false },
      ],
      explanation:
        'Are で<ruby>聞<rt>き</rt></ruby>かれたから be<ruby>動詞<rt>どうし</rt></ruby>で<ruby>答<rt>こた</rt></ruby>えるよ。you → I にかえて <strong>Yes, I am.</strong>',
    },
    {
      type: 'date',
      text: 'ふだんのこと（<ruby>現在形<rt>げんざいけい</rt></ruby>）と「今〜している」（<ruby>現在進行形<rt>げんざいしんこうけい</rt></ruby>）の<ruby>使<rt>つか</rt></ruby>い<ruby>分<rt>わ</rt></ruby>け',
    },
    {
      type: 'narrator',
      text: '同じ動作でも、「ふだんしていること」と「今まさにしていること」では英文の形がちがうよ。2つの<ruby>例文<rt>れいぶん</rt></ruby>を<ruby>比<rt>くら</rt></ruby>べてみよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この2つを見てみよう！<br/><br/>① <strong>He plays tennis every day.</strong>（<ruby>彼<rt>かれ</rt></ruby>は<strong>毎日</strong>テニスをします。）<br/>② <strong>He is playing tennis now.</strong>（<ruby>彼<rt>かれ</rt></ruby>は<strong>今</strong>テニスをしています。）<br/><br/>① は plays で、② は is playing。<ruby>違<rt>ちが</rt></ruby>いはどこから決まるかな？',
      speakable: ['He plays tennis every day.', 'He is playing tennis now.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '「every day」と「now」のちがい！ ふだんのことは現在形、今していることは進行形ですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'その<ruby>通<rt>とお</rt></ruby>り！ 文の<ruby>中<rt>なか</rt></ruby>のことば（now / every day など）で見分けるんだ。<br/><br/>🕐 <strong>now / right now</strong>（今） → <ruby>現在進行形<rt>げんざいしんこうけい</rt></ruby>（be + ing）<br/>📅 <strong>every day / every morning / always / usually</strong>（ふだん） → <ruby>現在形<rt>げんざいけい</rt></ruby>（三人称単数なら s）<br/><br/>もう1つ<ruby>例<rt>れい</rt></ruby>を見てみよう！<br/><strong>The students go to school every morning.</strong>（生徒たちは毎朝、学校へ行きます。）<br/><strong>The students are going to school now.</strong>（生徒たちは今、学校へ行っています。）',
      speakable: [
        'The students go to school every morning.',
        'The students are going to school now.',
      ],
    },
    {
      type: 'summary-point',
      text: '<strong>now</strong> → <ruby>現在進行形<rt>げんざいしんこうけい</rt></ruby>（be + ing）／<strong>every day</strong> → <ruby>現在形<rt>げんざいけい</rt></ruby>（三人称単数なら s）',
    },
    {
      type: 'quiz',
      question:
        '「She (　　) English every day.（彼女は毎日、英語を勉強します。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'is studying', correct: false },
        { letter: 'B', text: 'study', correct: false },
        { letter: 'C', text: 'studies', correct: true },
        { letter: 'D', text: 'studying', correct: false },
      ],
      explanation:
        '「every day」はふだんのことなので<ruby>現在形<rt>げんざいけい</rt></ruby>。She は<ruby>三人称単数<rt>さんにんしょうたんすう</rt></ruby>なので <strong>studies</strong>。',
    },
    {
      type: 'date',
      text: '<ruby>疑問詞<rt>ぎもんし</rt></ruby>と<ruby>組<rt>く</rt></ruby>み<ruby>合<rt>あ</rt></ruby>わせる',
    },
    {
      type: 'narrator',
      text: '「<ruby>何<rt>なに</rt></ruby>を〜していますか？」「どこで〜していますか？」のように<ruby>疑問詞<rt>ぎもんし</rt></ruby>と<ruby>組<rt>く</rt></ruby>み<ruby>合<rt>あ</rt></ruby>わせることもできるよ。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>What are they reading in the library now?</strong><br/>（<ruby>彼<rt>かれ</rt></ruby>らは今、図書館で何を読んでいますか。）<br/><strong>Where is your brother running now?</strong><br/>（あなたのお<ruby>兄<rt>にい</rt></ruby>さんは今、どこで走っていますか。）<br/><br/>語順は <strong><ruby>疑問詞<rt>ぎもんし</rt></ruby> + be<ruby>動詞<rt>どうし</rt></ruby> + 主語 + ing ~?</strong> だよ。',
      speakable: [
        'What are they reading in the library now?',
        'Where is your brother running now?',
      ],
    },
    {
      type: 'summary-point',
      text: '<ruby>疑問詞<rt>ぎもんし</rt></ruby>と<ruby>組<rt>く</rt></ruby>み<ruby>合<rt>あ</rt></ruby>わせ: <strong><ruby>疑問詞<rt>ぎもんし</rt></ruby> + be<ruby>動詞<rt>どうし</rt></ruby> + <ruby>主語<rt>しゅご</rt></ruby> + ing ~?</strong>',
    },
    {
      type: 'quiz',
      question:
        '「Where are they (　　) soccer now?（彼らは今、どこでサッカーをしていますか？）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'play', correct: false },
        { letter: 'B', text: 'plays', correct: false },
        { letter: 'C', text: 'playing', correct: true },
        { letter: 'D', text: 'played', correct: false },
      ],
      explanation:
        '<ruby>疑問詞<rt>ぎもんし</rt></ruby>があっても<ruby>現在進行形<rt>げんざいしんこうけい</rt></ruby>は <strong>are + ing</strong>。',
    },
    {
      type: 'comparison',
      title: 'いつの動作かな？',
      rows: [
        ['毎朝', 'I walk to school every morning.'],
        ['今', 'I am walking to school now.'],
        ['今の動作を聞く', 'Are you walking to school now?'],
      ],
    },
    {
      type: 'end',
      points: [
        '<ruby>現在進行形<rt>げんざいしんこうけい</rt></ruby>（今〜している）: <strong>be<ruby>動詞<rt>どうし</rt></ruby> + <ruby>動詞<rt>どうし</rt></ruby>ing</strong>',
        'ing のつけ方: そのまま ing / e で<ruby>終<rt>お</rt></ruby>わる → e をとる / run → running（子音を<ruby>重<rt>かさ</rt></ruby>ねる）',
        '「〜していない」→ be<ruby>動詞<rt>どうし</rt></ruby> + not + ing、「〜していますか？」→ be<ruby>動詞<rt>どうし</rt></ruby>を前に',
        '<strong>now</strong> → <ruby>進行形<rt>しんこうけい</rt></ruby>、<strong>every day</strong> → <ruby>現在形<rt>げんざいけい</rt></ruby>',
        '<ruby>疑問詞<rt>ぎもんし</rt></ruby> + be<ruby>動詞<rt>どうし</rt></ruby> + 主語 + ing ~? の語順も使える',
      ],
    },
  ],
};
