import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const pastParticipleModifierChat: HistoryChat = {
  id: 'eng-past-participle-modifier',
  icon: '📌',
  title: '過去分詞でうしろから説明しよう',
  subtitle: '〜中3英語〜 名詞 + 過去分詞',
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
      text: '<ruby>過去分詞<rt>かこぶんし</rt></ruby>の<ruby>後置修飾<rt>こうちしゅうしょく</rt></ruby> <ruby>基本<rt>きほん</rt></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>今回<rt>こんかい</rt></ruby>は、<ruby>過去分詞<rt>かこぶんし</rt></ruby>を使って<strong>名詞のうしろから<ruby>説明<rt>せつめい</rt></ruby>を加える</strong>形を<ruby>覚<rt>おぼ</rt></ruby>えよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まずこの<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>Look at the broken window.</strong><br/>（<ruby>壊<rt>こわ</rt></ruby>れた<ruby>窓<rt>まど</rt></ruby>を見て。）<br/><br/>broken は break（<ruby>壊<rt>こわ</rt></ruby>す）の<ruby>過去分詞<rt>かこぶんし</rt></ruby>で、「<ruby>壊<rt>こわ</rt></ruby>された」という<ruby>意味<rt>いみ</rt></ruby>だよ。',
      speakable: ['Look at the broken window.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'broken が window の前にあるんですね。これがうしろから<ruby>説明<rt>せつめい</rt></ruby>する形ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'いい<ruby>質問<rt>しつもん</rt></ruby>！ broken window のように<ruby>過去分詞<rt>かこぶんし</rt></ruby>1<ruby>語<rt>ご</rt></ruby>だけなら前に<ruby>置<rt>お</rt></ruby>けるんだ。でも、<ruby>過去分詞<rt>かこぶんし</rt></ruby>のうしろに「だれに」「何で」などの<ruby>情報<rt>じょうほう</rt></ruby>がつくと、<strong>名詞のうしろに<ruby>置<rt>お</rt></ruby>く</strong>よ。<br/><br/><strong>the window broken by the ball</strong><br/>（ボールで<ruby>割<rt>わ</rt></ruby>られた<ruby>窓<rt>まど</rt></ruby>）<br/><br/>window のうしろに broken by the ball がくっついて、「どんな<ruby>窓<rt>まど</rt></ruby>？」を<ruby>説明<rt>せつめい</rt></ruby>しているんだよ。',
      speakable: ['the window broken by the ball'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'なるほど！「<ruby>壊<rt>こわ</rt></ruby>された<ruby>窓<rt>まど</rt></ruby>」と「ボールで<ruby>壊<rt>こわ</rt></ruby>された<ruby>窓<rt>まど</rt></ruby>」で<ruby>位置<rt>いち</rt></ruby>がかわるんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'その<ruby>通<rt>とお</rt></ruby>り！もう1つ<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう。<br/><br/><strong>This is a book written in English.</strong><br/>（これは<ruby>英語<rt>えいご</rt></ruby>で<ruby>書<rt>か</rt></ruby>かれた<ruby>本<rt>ほん</rt></ruby>です。）<br/><br/>book のうしろに written in English がついて、「<ruby>英語<rt>えいご</rt></ruby>で<ruby>書<rt>か</rt></ruby>かれた」と<ruby>説明<rt>せつめい</rt></ruby>しているよ。',
      speakable: ['This is a book written in English.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '<ruby>日本語<rt>にほんご</rt></ruby>だと「<ruby>英語<rt>えいご</rt></ruby>で<ruby>書<rt>か</rt></ruby>かれた<ruby>本<rt>ほん</rt></ruby>」って前から<ruby>説明<rt>せつめい</rt></ruby>するけど、<ruby>英語<rt>えいご</rt></ruby>は<ruby>逆<rt>ぎゃく</rt></ruby>なんですね。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'そこが<ruby>大事<rt>だいじ</rt></ruby>なポイント！<ruby>日本語<rt>にほんご</rt></ruby>と<ruby>英語<rt>えいご</rt></ruby>では<strong>ことばの<ruby>並<rt>なら</rt></ruby>べ方が<ruby>逆<rt>ぎゃく</rt></ruby></strong>なんだ。<br/><br/><ruby>日本語<rt>にほんご</rt></ruby>：<ruby>英語<rt>えいご</rt></ruby>で<ruby>書<rt>か</rt></ruby>かれた → <ruby>本<rt>ほん</rt></ruby>（前から<ruby>説明<rt>せつめい</rt></ruby>）<br/><ruby>英語<rt>えいご</rt></ruby>：a book ← written in English（うしろから<ruby>説明<rt>せつめい</rt></ruby>）',
    },
    {
      type: 'summary-point',
      text: '<ruby>過去分詞<rt>かこぶんし</rt></ruby>（＋ほかの<ruby>言葉<rt>ことば</rt></ruby>）で、名詞の<strong>うしろから「〜された…」と<ruby>説明<rt>せつめい</rt></ruby>を加える</strong>ことができる',
    },
    {
      type: 'quiz',
      question: '「英語で書かれた本」を英語で言うと？',
      options: [
        { letter: 'A', text: 'a book written in English', correct: true },
        { letter: 'B', text: 'a written in English book', correct: false },
        { letter: 'C', text: 'a book writing in English', correct: false },
        { letter: 'D', text: 'a English written book', correct: false },
      ],
      explanation:
        '「<ruby>書<rt>か</rt></ruby>かれた」は<ruby>過去分詞<rt>かこぶんし</rt></ruby> written。in English がつくので名詞のうしろに<ruby>置<rt>お</rt></ruby>いて <strong>a book written in English</strong> だよ。',
    },
    {
      type: 'date',
      text: 'by〜との<ruby>組<rt>く</rt></ruby>み<ruby>合<rt>あ</rt></ruby>わせ',
    },
    {
      type: 'narrator',
      text: '<ruby>過去分詞<rt>かこぶんし</rt></ruby>のうしろから<ruby>説明<rt>せつめい</rt></ruby>する形で、<strong>by〜（〜によって）</strong>と<ruby>組<rt>く</rt></ruby>み<ruby>合<rt>あ</rt></ruby>わせるパターンを見てみよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>The picture painted by Picasso is famous.</strong><br/>（ピカソによって<ruby>描<rt>えが</rt></ruby>かれた<ruby>絵<rt>え</rt></ruby>は<ruby>有名<rt>ゆうめい</rt></ruby>です。）<br/><br/>picture のうしろに painted by Picasso がついて、「ピカソによって<ruby>描<rt>えが</rt></ruby>かれた」と<ruby>説明<rt>せつめい</rt></ruby>しているよ。',
      speakable: ['The picture painted by Picasso is famous.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'by Picasso で「ピカソによって」ですね！「<ruby>誰<rt>だれ</rt></ruby>がやったか」を<ruby>伝<rt>つた</rt></ruby>えるときに by を使うんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'その<ruby>通<rt>とお</rt></ruby>り！<strong><ruby>過去分詞<rt>かこぶんし</rt></ruby> + by 〜</strong>で「〜によって…された」という<ruby>意味<rt>いみ</rt></ruby>になるよ。もう1つ<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう。<br/><br/><strong>English is a language spoken in many countries.</strong><br/>（<ruby>英語<rt>えいご</rt></ruby>はたくさんの<ruby>国<rt>くに</rt></ruby>で<ruby>話<rt>はな</rt></ruby>されている<ruby>言語<rt>げんご</rt></ruby>です。）<br/><br/>language のうしろに spoken in many countries がついているね。これは by〜 じゃなくて in many countries（たくさんの<ruby>国<rt>くに</rt></ruby>で）だけど、うしろから<ruby>説明<rt>せつめい</rt></ruby>する形は<ruby>同<rt>おな</rt></ruby>じだよ！',
      speakable: ['English is a language spoken in many countries.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'by 〜だけじゃなくて、in 〜 や for 〜 みたいな<ruby>言葉<rt>ことば</rt></ruby>もつけられるんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'そう！ポイントをまとめると、<br/><br/>📌 <ruby>過去分詞<rt>かこぶんし</rt></ruby>のうしろに<ruby>説明<rt>せつめい</rt></ruby>がつくとき → 名詞のうしろに<ruby>置<rt>お</rt></ruby>く<br/>📌 <ruby>過去分詞<rt>かこぶんし</rt></ruby>の<ruby>意味<rt>いみ</rt></ruby>は「〜された」<br/>📌 by 〜 で「<ruby>誰<rt>だれ</rt></ruby>に・何によって」を<ruby>伝<rt>つた</rt></ruby>える<br/><br/><ruby>日本語<rt>にほんご</rt></ruby>の「〜された…」を見たら、この形を思い出してね！',
    },
    {
      type: 'summary-point',
      text: '<ruby>過去分詞<rt>かこぶんし</rt></ruby> + by 〜 で「〜によって…された」→ 名詞のうしろに<ruby>置<rt>お</rt></ruby>いて<ruby>説明<rt>せつめい</rt></ruby>する',
    },
    {
      type: 'quiz',
      question: '「彼女が撮った写真」を英語にすると？',
      options: [
        { letter: 'A', text: 'a her taken photo', correct: false },
        { letter: 'B', text: 'a taken by her photo', correct: false },
        { letter: 'C', text: 'a photo taking by her', correct: false },
        { letter: 'D', text: 'a photo taken by her', correct: true },
      ],
      explanation:
        '「<ruby>撮<rt>と</rt></ruby>られた」は<ruby>過去分詞<rt>かこぶんし</rt></ruby> taken。by her で「<ruby>彼女<rt>かのじょ</rt></ruby>によって」。名詞のうしろに<ruby>置<rt>お</rt></ruby>いて <strong>a photo taken by her</strong> だよ。',
    },
    {
      type: 'comparison',
      title: '何が書かれたのかな？',
      rows: [
        ['受け身の文', 'This letter was written by Ken.'],
        ['名詞を説明', 'the letter written by Ken'],
        ['文の中で', 'I read the letter written by Ken.'],
      ],
    },
    {
      type: 'end',
      points: [
        '<ruby>過去分詞<rt>かこぶんし</rt></ruby>（＋ほかの<ruby>言葉<rt>ことば</rt></ruby>）で名詞のうしろから「〜された…」と<ruby>説明<rt>せつめい</rt></ruby>を加えられる',
        '<ruby>過去分詞<rt>かこぶんし</rt></ruby>1<ruby>語<rt>ご</rt></ruby>だけなら名詞の前に<ruby>置<rt>お</rt></ruby>ける（a broken window）',
        'by 〜 をつけると「<ruby>誰<rt>だれ</rt></ruby>によって」を<ruby>伝<rt>つた</rt></ruby>えられる',
        '<ruby>日本語<rt>にほんご</rt></ruby>は前から<ruby>説明<rt>せつめい</rt></ruby>、<ruby>英語<rt>えいご</rt></ruby>はうしろから<ruby>説明<rt>せつめい</rt></ruby>するのがポイント',
      ],
    },
  ],
};
