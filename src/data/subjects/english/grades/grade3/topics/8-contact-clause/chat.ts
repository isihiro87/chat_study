import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const contactClauseChat: HistoryChat = {
  id: 'eng-contact-clause',
  icon: '📎',
  title: '接触節をマスターしよう',
  subtitle: '〜中3英語〜 名詞 + 主語 + 動詞',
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
      text: '名詞＋<ruby>主語<rt>しゅご</rt></ruby>＋<ruby>動詞<rt>どうし</rt></ruby> パターン',
    },
    {
      type: 'narrator',
      text: '<ruby>今回<rt>こんかい</rt></ruby>は<strong><ruby>接触節<rt>せっしょくせつ</rt></ruby></strong>を<ruby>覚<rt>おぼ</rt></ruby>えよう。名詞のうしろに「<ruby>主語<rt>しゅご</rt></ruby>＋<ruby>動詞<rt>どうし</rt></ruby>」をそのままくっつけて<ruby>説明<rt>せつめい</rt></ruby>を加える形だよ！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まずこの<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>The book I bought yesterday was interesting.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>がきのう<ruby>買<rt>か</rt></ruby>った<ruby>本<rt>ほん</rt></ruby>はおもしろかったです。）<br/><br/>book のうしろに I bought yesterday がくっついているね。',
      speakable: ['The book I bought yesterday was interesting.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'あれ？ 〜ing も<ruby>過去分詞<rt>かこぶんし</rt></ruby>も使ってないのに、名詞のうしろから<ruby>説明<rt>せつめい</rt></ruby>してますね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'いいところに<ruby>気<rt>き</rt></ruby>づいたね！これが<strong><ruby>接触節<rt>せっしょくせつ</rt></ruby></strong>だよ。名詞のうしろに「<ruby>主語<rt>しゅご</rt></ruby>＋<ruby>動詞<rt>どうし</rt></ruby>」をそのままくっつけるんだ。<br/><br/><strong>The book</strong> + <strong>I bought yesterday</strong><br/>（<ruby>本<rt>ほん</rt></ruby>）+ （<ruby>私<rt>わたし</rt></ruby>がきのう<ruby>買<rt>か</rt></ruby>った）<br/><br/>「<ruby>私<rt>わたし</rt></ruby>がきのう<ruby>買<rt>か</rt></ruby>った<ruby>本<rt>ほん</rt></ruby>」になるよ！',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'ふつうの文をそのまま名詞のうしろにくっつけるだけなんですか？ <ruby>簡単<rt>かんたん</rt></ruby>そう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'もう1つ<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>The girl he likes is Yuki.</strong><br/>（<ruby>彼<rt>かれ</rt></ruby>が<ruby>好<rt>す</rt></ruby>きな<ruby>女<rt>おんな</rt></ruby>の子はユキです。）<br/><br/><strong>The girl</strong> + <strong>he likes</strong><br/>（<ruby>女<rt>おんな</rt></ruby>の子）+（<ruby>彼<rt>かれ</rt></ruby>が<ruby>好<rt>す</rt></ruby>きな）<br/><br/>名詞のうしろに「<ruby>主語<rt>しゅご</rt></ruby>＋<ruby>動詞<rt>どうし</rt></ruby>」をくっつけるだけだね！',
      speakable: ['The girl he likes is Yuki.'],
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'もう1つ！<br/><br/><strong>The movie we watched was exciting.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>たちが<ruby>見<rt>み</rt></ruby>た<ruby>映画<rt>えいが</rt></ruby>はワクワクしました。）<br/><br/><strong>The movie</strong> + <strong>we watched</strong><br/>（<ruby>映画<rt>えいが</rt></ruby>）+（<ruby>私<rt>わたし</rt></ruby>たちが見た）',
      speakable: ['The movie we watched was exciting.'],
    },
    {
      type: 'summary-point',
      text: '<ruby>接触節<rt>せっしょくせつ</rt></ruby>: <strong>名詞のうしろに「<ruby>主語<rt>しゅご</rt></ruby>＋<ruby>動詞<rt>どうし</rt></ruby>」をくっつけて<ruby>説明<rt>せつめい</rt></ruby>する</strong>形',
    },
    {
      type: 'quiz',
      question: '「私がきのう買った本」を英語にすると？',
      options: [
        { letter: 'A', text: 'the book bought I yesterday', correct: false },
        { letter: 'B', text: 'the I bought yesterday book', correct: false },
        { letter: 'C', text: 'the book I buying yesterday', correct: false },
        { letter: 'D', text: 'the book I bought yesterday', correct: true },
      ],
      explanation:
        '<ruby>接触節<rt>せっしょくせつ</rt></ruby>は名詞のうしろに「<ruby>主語<rt>しゅご</rt></ruby>＋<ruby>動詞<rt>どうし</rt></ruby>」をくっつけるだけ。<strong>the book I bought yesterday</strong> だよ。',
    },
    {
      type: 'date',
      text: 'which/thatを<ruby>省略<rt>しょうりゃく</rt></ruby>した形として',
    },
    {
      type: 'narrator',
      text: '<ruby>実<rt>じつ</rt></ruby>は<ruby>接触節<rt>せっしょくせつ</rt></ruby>は、which や that を<ruby>省略<rt>しょうりゃく</rt></ruby>した形なんだ。その<ruby>関係<rt>かんけい</rt></ruby>を<ruby>例文<rt>れいぶん</rt></ruby>で見てみよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この2つの<ruby>例文<rt>れいぶん</rt></ruby>を<ruby>比<rt>くら</rt></ruby>べてみよう！<br/><br/><strong>The book <u>that</u> I bought yesterday</strong><br/><strong>The book I bought yesterday</strong><br/><br/><ruby>上<rt>うえ</rt></ruby>は that が入っていて、<ruby>下<rt>した</rt></ruby>は that が<ruby>省略<rt>しょうりゃく</rt></ruby>されているね。<ruby>意味<rt>いみ</rt></ruby>はまったく<ruby>同<rt>おな</rt></ruby>じだよ！',
      speakable: ['The book that I bought yesterday was interesting.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'that があってもなくても<ruby>意味<rt>いみ</rt></ruby>が<ruby>同<rt>おな</rt></ruby>じなんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'そう！ that や which は<ruby>省略<rt>しょうりゃく</rt></ruby>できるときがあるんだ。<ruby>省略<rt>しょうりゃく</rt></ruby>したものが<ruby>接触節<rt>せっしょくせつ</rt></ruby>だよ。<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>確認<rt>かくにん</rt></ruby>しよう。<br/><br/><strong>The movie <u>which</u> we watched</strong><br/>= <strong>The movie we watched</strong><br/>（<ruby>私<rt>わたし</rt></ruby>たちが見た<ruby>映画<rt>えいが</rt></ruby>）<br/><br/>which を<ruby>取<rt>と</rt></ruby>っても<ruby>意味<rt>いみ</rt></ruby>はかわらないね！',
      speakable: ['The movie which we watched was exciting.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'なるほど！ that や which を<ruby>省略<rt>しょうりゃく</rt></ruby>すると<ruby>接触節<rt>せっしょくせつ</rt></ruby>になるんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'ポイントをまとめると、<br/><br/>📎 <ruby>接触節<rt>せっしょくせつ</rt></ruby>は「名詞 + <ruby>主語<rt>しゅご</rt></ruby> + <ruby>動詞<rt>どうし</rt></ruby>」の形<br/>📎 that / which が<ruby>省略<rt>しょうりゃく</rt></ruby>された形と考えてもOK<br/>📎 <ruby>会話<rt>かいわ</rt></ruby>では<ruby>省略<rt>しょうりゃく</rt></ruby>するのがふつう<br/><br/><ruby>日常<rt>にちじょう</rt></ruby><ruby>会話<rt>かいわ</rt></ruby>では<ruby>接触節<rt>せっしょくせつ</rt></ruby>のほうがよく使われるよ！',
    },
    {
      type: 'summary-point',
      text: '<ruby>接触節<rt>せっしょくせつ</rt></ruby> = that / which を<ruby>省略<rt>しょうりゃく</rt></ruby>した形 → <ruby>会話<rt>かいわ</rt></ruby>では<ruby>省略<rt>しょうりゃく</rt></ruby>するのがふつう',
    },
    {
      type: 'quiz',
      question:
        '「The food (　　) she made was delicious.」の (　　) に入れられるのは？',
      options: [
        { letter: 'A', text: 'what', correct: false },
        { letter: 'B', text: 'who', correct: false },
        { letter: 'C', text: 'that（または省略）', correct: true },
        { letter: 'D', text: 'where', correct: false },
      ],
      explanation:
        'food は「もの」なので that を入れられるよ。また、that は<ruby>省略<rt>しょうりゃく</rt></ruby>もできるよ。<strong>The food she made</strong> でもOK！',
    },
    {
      type: 'date',
      text: 'いろいろな<ruby>接触節<rt>せっしょくせつ</rt></ruby>のパターン',
    },
    {
      type: 'narrator',
      text: '<ruby>接触節<rt>せっしょくせつ</rt></ruby>はいろいろな<ruby>動詞<rt>どうし</rt></ruby>で使えるよ。gave, sent, found, drew などの<ruby>動詞<rt>どうし</rt></ruby>でも<ruby>練習<rt>れんしゅう</rt></ruby>してみよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>接触節<rt>せっしょくせつ</rt></ruby>はいろいろな<ruby>動詞<rt>どうし</rt></ruby>で使えるよ。まずは「あげる・くれる」系の<ruby>動詞<rt>どうし</rt></ruby>を見てみよう！<br/><br/><strong>The present my mother gave me was wonderful.</strong><br/>（お母さんがくれたプレゼントはすてきだった。）<br/><br/><strong>The email he sent me was in English.</strong><br/>（<ruby>彼<rt>かれ</rt></ruby>が<ruby>送<rt>おく</rt></ruby>ってくれたメールは<ruby>英語<rt>えいご</rt></ruby>でした。）',
      speakable: [
        'The present my mother gave me was wonderful.',
        'The email he sent me was in English.',
      ],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'gave me とか sent me のように、<ruby>動詞<rt>どうし</rt></ruby>のあとに me がくることもあるんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'そう！ give, send, show, tell などの<ruby>動詞<rt>どうし</rt></ruby>は「だれに」の<ruby>部分<rt>ぶぶん</rt></ruby>も<ruby>一緒<rt>いっしょ</rt></ruby>にくっつけるよ。<br/><br/><strong>The story she told me</strong><br/>（<ruby>彼女<rt>かのじょ</rt></ruby>が<ruby>私<rt>わたし</rt></ruby>に<ruby>教<rt>おし</rt></ruby>えてくれた<ruby>話<rt>はなし</rt></ruby>）<br/><br/><strong>The picture he showed me</strong><br/>（<ruby>彼<rt>かれ</rt></ruby>が<ruby>私<rt>わたし</rt></ruby>に見せた<ruby>写真<rt>しゃしん</rt></ruby>）',
      speakable: [
        'The story she told me was interesting.',
        'The picture he showed me was beautiful.',
      ],
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '次は「見つける・<ruby>描<rt>か</rt></ruby>く・<ruby>撮<rt>と</rt></ruby>る」系の<ruby>動詞<rt>どうし</rt></ruby>だよ！<br/><br/><strong>This is a picture I found on the internet.</strong><br/>（これは<ruby>私<rt>わたし</rt></ruby>がインターネットで見つけた<ruby>写真<rt>しゃしん</rt></ruby>です。）<br/><br/><strong>The picture my brother drew was amazing.</strong><br/>（<ruby>弟<rt>おとうと</rt></ruby>が<ruby>描<rt>か</rt></ruby>いた<ruby>絵<rt>え</rt></ruby>はすごかった。）<br/><br/><strong>The photos she took in Kyoto were beautiful.</strong><br/>（<ruby>彼女<rt>かのじょ</rt></ruby>が<ruby>京都<rt>きょうと</rt></ruby>で<ruby>撮<rt>と</rt></ruby>った<ruby>写真<rt>しゃしん</rt></ruby>はきれいでした。）',
      speakable: [
        'This is a picture I found on the internet.',
        'The picture my brother drew was amazing.',
        'The photos she took in Kyoto were beautiful.',
      ],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'found, drew, took… <ruby>不規則<rt>ふきそく</rt></ruby><ruby>動詞<rt>どうし</rt></ruby>の<ruby>過去形<rt>かこけい</rt></ruby>がたくさん出てきますね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'そうだね！<ruby>接触節<rt>せっしょくせつ</rt></ruby>は<ruby>疑問文<rt>ぎもんぶん</rt></ruby>の中でも使えるよ。<br/><br/><strong>Do you know the man she met?</strong><br/>（あなたは<ruby>彼女<rt>かのじょ</rt></ruby>が会った<ruby>男<rt>おとこ</rt></ruby>の人を知っていますか。）<br/><br/><strong>Is this the pen you lost?</strong><br/>（これはあなたがなくしたペンですか。）<br/><br/><ruby>接触節<rt>せっしょくせつ</rt></ruby>の<ruby>部分<rt>ぶぶん</rt></ruby>は<ruby>疑問文<rt>ぎもんぶん</rt></ruby>でも<ruby>語順<rt>ごじゅん</rt></ruby>はかわらないよ！',
      speakable: ['Do you know the man she met?', 'Is this the pen you lost?'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '<ruby>接触節<rt>せっしょくせつ</rt></ruby>の<ruby>部分<rt>ぶぶん</rt></ruby>はいつも「名詞＋<ruby>主語<rt>しゅご</rt></ruby>＋<ruby>動詞<rt>どうし</rt></ruby>」のまま<ruby>変<rt>か</rt></ruby>わらないんですね。<ruby>疑問文<rt>ぎもんぶん</rt></ruby>になっても同じなんだ！',
    },
    {
      type: 'summary-point',
      text: '<ruby>接触節<rt>せっしょくせつ</rt></ruby>はいろいろな<ruby>動詞<rt>どうし</rt></ruby>（gave, sent, told, showed, found, drew, took）で使える。<ruby>疑問文<rt>ぎもんぶん</rt></ruby>の中でも<ruby>語順<rt>ごじゅん</rt></ruby>はかわらない！',
    },
    {
      type: 'quiz',
      question:
        '「お母さんがくれたプレゼントはすてきだった。」を英語にすると？',
      options: [
        {
          letter: 'A',
          text: 'The present gave my mother me was wonderful.',
          correct: false,
        },
        {
          letter: 'B',
          text: 'The present my mother gave me was wonderful.',
          correct: true,
        },
        {
          letter: 'C',
          text: 'The my mother gave me present was wonderful.',
          correct: false,
        },
        {
          letter: 'D',
          text: 'The present my mother giving me was wonderful.',
          correct: false,
        },
      ],
      explanation:
        'present のうしろに my mother gave me をくっつけるよ。<strong>The present my mother gave me was wonderful.</strong> が正解！',
    },
    {
      type: 'comparison',
      title: '共通する名詞を探してつなごう',
      rows: [
        ['紹介する文', 'This is a book.'],
        ['説明する文', 'I bought it yesterday.'],
        ['つないだ文', 'This is a book I bought yesterday.'],
      ],
    },
    {
      type: 'end',
      points: [
        '<ruby>接触節<rt>せっしょくせつ</rt></ruby>は「名詞 + <ruby>主語<rt>しゅご</rt></ruby> + <ruby>動詞<rt>どうし</rt></ruby>」で名詞をうしろから<ruby>説明<rt>せつめい</rt></ruby>する形',
        'that / which を<ruby>省略<rt>しょうりゃく</rt></ruby>した形と考えてもOK',
        '<ruby>会話<rt>かいわ</rt></ruby>では<ruby>省略<rt>しょうりゃく</rt></ruby>するのがふつう',
        'gave, sent, told, showed, found, drew, took などいろいろな<ruby>動詞<rt>どうし</rt></ruby>で使える',
        '<ruby>疑問文<rt>ぎもんぶん</rt></ruby>の中でも<ruby>接触節<rt>せっしょくせつ</rt></ruby>の<ruby>語順<rt>ごじゅん</rt></ruby>はかわらない',
        '<ruby>日本語<rt>にほんご</rt></ruby>の「<ruby>私<rt>わたし</rt></ruby>が<ruby>買<rt>か</rt></ruby>った<ruby>本<rt>ほん</rt></ruby>」→ <ruby>英語<rt>えいご</rt></ruby>の「the book I bought」',
      ],
    },
  ],
};
