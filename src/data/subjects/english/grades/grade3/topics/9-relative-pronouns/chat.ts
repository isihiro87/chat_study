import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const relativePronounsChat: HistoryChat = {
  id: 'eng-relative-pronouns',
  icon: '🔗',
  title: '関係代名詞をマスターしよう',
  subtitle: '〜中3英語〜 who / which / that',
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
    // === セクション1: who で「人」を説明しよう ===
    {
      type: 'date',
      text: 'who で「人」を<ruby>説明<rt>せつめい</rt></ruby>しよう',
    },
    {
      type: 'narrator',
      text: '<ruby>今回<rt>こんかい</rt></ruby>は<strong><ruby>関係代名詞<rt>かんけいだいめいし</rt></ruby></strong>（2つの文をつなげるための<ruby>言葉<rt>ことば</rt></ruby>）を<ruby>覚<rt>おぼ</rt></ruby>えよう！まずは「人」を<ruby>説明<rt>せつめい</rt></ruby>するときに使う <strong>who</strong> からだよ。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まずこの<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>The boy who plays soccer is Ken.</strong><br/>（サッカーをする<ruby>男<rt>おとこ</rt></ruby>の子はケンです。）<br/><br/>boy のうしろに <strong>who plays soccer</strong> がついて、「サッカーをする（<ruby>男<rt>おとこ</rt></ruby>の子）」と<ruby>説明<rt>せつめい</rt></ruby>しているね。',
      speakable: ['The boy who plays soccer is Ken.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'who ってふつう「<ruby>誰<rt>だれ</rt></ruby>？」って<ruby>聞<rt>き</rt></ruby>くときに使いますよね？ここでは<ruby>違<rt>ちが</rt></ruby>う使い方なんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'いい<ruby>質問<rt>しつもん</rt></ruby>！ここでの who は<ruby>関係代名詞<rt>かんけいだいめいし</rt></ruby>といって、2つの文をつなげる<ruby>役割<rt>やくわり</rt></ruby>なんだ。<br/><br/>もとの2つの文：<br/>① The boy <strong>is Ken</strong>.（その<ruby>男<rt>おとこ</rt></ruby>の子はケンです。）<br/>② <strong>He plays soccer</strong>.（<ruby>彼<rt>かれ</rt></ruby>はサッカーをします。）<br/><br/>He を who にかえて①の boy のうしろにくっつけると…<br/>→ <strong>The boy who plays soccer is Ken.</strong>',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'なるほど！ He のかわりに who を使って、2つの文を1つにしたんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'もう1つ<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>I have a friend who lives in America.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>にはアメリカに<ruby>住<rt>す</rt></ruby>んでいる<ruby>友達<rt>ともだち</rt></ruby>がいます。）<br/><br/>friend のうしろに who lives in America がついて、「アメリカに<ruby>住<rt>す</rt></ruby>んでいる」と<ruby>説明<rt>せつめい</rt></ruby>しているよ。<br/><br/><ruby>大事<rt>だいじ</rt></ruby>なルール：<strong>who は「人」を<ruby>説明<rt>せつめい</rt></ruby>するとき</strong>に使うよ！',
      speakable: ['I have a friend who lives in America.'],
    },
    {
      type: 'summary-point',
      text: '<ruby>関係代名詞<rt>かんけいだいめいし</rt></ruby> <strong>who</strong> は「<strong>人</strong>」を<ruby>説明<rt>せつめい</rt></ruby>するときに使う → 名詞（人）+ who + <ruby>動詞<rt>どうし</rt></ruby>〜',
    },
    {
      type: 'quiz',
      question: '「アメリカに住んでいる友達」を英語にすると？',
      options: [
        {
          letter: 'A',
          text: 'a friend which lives in America',
          correct: false,
        },
        { letter: 'B', text: 'a friend who live in America', correct: false },
        { letter: 'C', text: 'a friend who lives in America', correct: true },
        {
          letter: 'D',
          text: 'a friend whose lives in America',
          correct: false,
        },
      ],
      explanation:
        '「<ruby>友達<rt>ともだち</rt></ruby>」は人だから <strong>who</strong> を使うよ。who のうしろは<ruby>動詞<rt>どうし</rt></ruby>がくるよ。a friend who lives in America が<ruby>正<rt>ただ</rt></ruby>しいよ。',
    },
    // === セクション2: which / that で「もの」を説明しよう ===
    {
      type: 'date',
      text: 'which / that で「もの」を<ruby>説明<rt>せつめい</rt></ruby>しよう',
    },
    {
      type: 'narrator',
      text: '<ruby>次<rt>つぎ</rt></ruby>は「もの」を<ruby>説明<rt>せつめい</rt></ruby>するときの <strong>which</strong> と <strong>that</strong> を<ruby>例文<rt>れいぶん</rt></ruby>で見てみよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>The book which I read was interesting.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>が読んだ<ruby>本<rt>ほん</rt></ruby>はおもしろかったです。）<br/><br/>book のうしろに which I read がついて、「<ruby>私<rt>わたし</rt></ruby>が読んだ」と<ruby>説明<rt>せつめい</rt></ruby>しているね。',
      speakable: ['The book which I read was interesting.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '人のときは who で、ものの時は which なんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'その<ruby>通<rt>とお</rt></ruby>り！<ruby>整理<rt>せいり</rt></ruby>すると、<br/><br/>🔗 <strong>who</strong> → 「<strong>人</strong>」を<ruby>説明<rt>せつめい</rt></ruby>するとき<br/>🔗 <strong>which</strong> → 「<strong>もの</strong>」を<ruby>説明<rt>せつめい</rt></ruby>するとき<br/><br/>もう1つ<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう。<br/><br/><strong>This is the cat that I found.</strong><br/>（これは<ruby>私<rt>わたし</rt></ruby>が<ruby>見<rt>み</rt></ruby>つけた<ruby>猫<rt>ねこ</rt></ruby>です。）<br/><br/>ここでは which ではなく <strong>that</strong> を使っているね。',
      speakable: ['This is the cat that I found.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'confused',
      text: 'which と that は何がちがうんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>実<rt>じつ</rt></ruby>は <strong>that は人にもものにも使える</strong> <ruby>便利<rt>べんり</rt></ruby>な<ruby>関係代名詞<rt>かんけいだいめいし</rt></ruby>なんだ！<br/><br/>📌 人 → <strong>who</strong> または <strong>that</strong><br/>📌 もの → <strong>which</strong> または <strong>that</strong><br/><br/><ruby>迷<rt>まよ</rt></ruby>ったら <strong>that</strong> を使えばOKだよ！',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'that は<ruby>万能<rt>ばんのう</rt></ruby>なんですね！テストで<ruby>迷<rt>まよ</rt></ruby>ったら that を使います！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'まとめると、<br/><br/>🔗 <strong>who</strong> → 人だけ<br/>🔗 <strong>which</strong> → ものだけ<br/>🔗 <strong>that</strong> → 人でもものでもOK<br/><br/>テストでは使い分けが<ruby>出題<rt>しゅつだい</rt></ruby>されるから、who と which の<ruby>使<rt>つか</rt></ruby>い分けもしっかり<ruby>覚<rt>おぼ</rt></ruby>えておこうね！',
    },
    {
      type: 'summary-point',
      text: '<strong>who</strong> = 人 ／ <strong>which</strong> = もの ／ <strong>that</strong> = 人でもものでもOK',
    },
    {
      type: 'quiz',
      question: '「これは私が見つけた猫です。」を英語にすると？',
      options: [
        { letter: 'A', text: 'This is the cat that found me.', correct: false },
        { letter: 'B', text: 'This is the cat that I found.', correct: true },
        {
          letter: 'C',
          text: 'This is the cat that I found it.',
          correct: false,
        },
        { letter: 'D', text: 'This is the cat what I found.', correct: false },
      ],
      explanation:
        'I found the cat. の the cat が関係代名詞 that に置きかわるよ。I found の後ろに it を重ねないのがポイント。',
    },
    // === セクション3: 目的格の関係代名詞 ===
    {
      type: 'date',
      text: '<ruby>目的格<rt>もくてきかく</rt></ruby>の<ruby>関係代名詞<rt>かんけいだいめいし</rt></ruby>を使おう',
    },
    {
      type: 'narrator',
      text: '<ruby>次<rt>つぎ</rt></ruby>は<ruby>目的格<rt>もくてきかく</rt></ruby>の<ruby>関係代名詞<rt>かんけいだいめいし</rt></ruby>を<ruby>覚<rt>おぼ</rt></ruby>えよう！<ruby>目的格<rt>もくてきかく</rt></ruby>は「〜を」「〜が（した）もの」という<ruby>意味<rt>いみ</rt></ruby>で使うよ。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>今<rt>いま</rt></ruby>まで見てきた who plays soccer（サッカーを<strong>する</strong>）のような文は<strong><ruby>主格<rt>しゅかく</rt></ruby></strong>だったね。<br/><br/><ruby>今度<rt>こんど</rt></ruby>は<strong><ruby>目的格<rt>もくてきかく</rt></ruby></strong>を見てみよう！<br/><br/><strong>This is the shirt that I got.</strong><br/>（これは<ruby>私<rt>わたし</rt></ruby>がもらったシャツです。）<br/><br/>I got <strong>the shirt</strong> → the shirt <strong>that</strong> I got のように、「もらった<ruby>対象<rt>たいしょう</rt></ruby>」を<ruby>説明<rt>せつめい</rt></ruby>しているよ。',
      speakable: ['This is the shirt that I got.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '<ruby>主格<rt>しゅかく</rt></ruby>と<ruby>目的格<rt>もくてきかく</rt></ruby>ってどう<ruby>見分<rt>みわ</rt></ruby>けるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'いいポイント！<ruby>簡単<rt>かんたん</rt></ruby>な<ruby>見分<rt>みわ</rt></ruby>け方があるよ。<br/><br/>📌 <strong><ruby>主格<rt>しゅかく</rt></ruby></strong>：<ruby>関係代名詞<rt>かんけいだいめいし</rt></ruby>のうしろに<strong><ruby>動詞<rt>どうし</rt></ruby></strong>がくる<br/>→ the boy <strong>who plays</strong> soccer<br/><br/>📌 <strong><ruby>目的格<rt>もくてきかく</rt></ruby></strong>：<ruby>関係代名詞<rt>かんけいだいめいし</rt></ruby>のうしろに<strong><ruby>主語<rt>しゅご</rt></ruby>+<ruby>動詞<rt>どうし</rt></ruby></strong>がくる<br/>→ the shirt <strong>that I got</strong>',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'うしろに「<ruby>主語<rt>しゅご</rt></ruby>+<ruby>動詞<rt>どうし</rt></ruby>」が来たら<ruby>目的格<rt>もくてきかく</rt></ruby>！わかりやすい！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: "そして<ruby>目的格<rt>もくてきかく</rt></ruby>には<ruby>大事<rt>だいじ</rt></ruby>なルールがあるよ！<br/><br/><strong><ruby>目的格<rt>もくてきかく</rt></ruby>の<ruby>関係代名詞<rt>かんけいだいめいし</rt></ruby>は<ruby>省略<rt>しょうりゃく</rt></ruby>できる！</strong><br/><br/>The anime <strong>which</strong> my sister likes is popular.<br/>= The anime my sister likes is popular.<br/><br/>This is the best pizza <strong>(that)</strong> I've ever had.<br/>= This is the best pizza I've ever had.<br/><br/><ruby>会話<rt>かいわ</rt></ruby>では<ruby>省略<rt>しょうりゃく</rt></ruby>するのがふつうだよ。",
      speakable: [
        'The anime which my sister likes is popular.',
        "This is the best pizza I've ever had.",
      ],
    },
    {
      type: 'summary-point',
      text: '<ruby>目的格<rt>もくてきかく</rt></ruby>の<ruby>関係代名詞<rt>かんけいだいめいし</rt></ruby>は<strong><ruby>省略<rt>しょうりゃく</rt></ruby>できる</strong>！うしろに「<ruby>主語<rt>しゅご</rt></ruby>+<ruby>動詞<rt>どうし</rt></ruby>」が来たら<ruby>目的格<rt>もくてきかく</rt></ruby>のサイン',
    },
    {
      type: 'quiz',
      question: '「姉が好きなアニメは人気があります。」を英語にすると？',
      options: [
        {
          letter: 'A',
          text: 'The anime which my sister likes is popular.',
          correct: true,
        },
        {
          letter: 'B',
          text: 'The anime who my sister likes is popular.',
          correct: false,
        },
        {
          letter: 'C',
          text: 'The anime whose my sister likes is popular.',
          correct: false,
        },
        {
          letter: 'D',
          text: 'The anime what my sister likes is popular.',
          correct: false,
        },
      ],
      explanation:
        'アニメは「もの」だから <strong>which</strong> か that を使うよ。my sister likes の<ruby>目的語<rt>もくてきご</rt></ruby>になっているから<ruby>目的格<rt>もくてきかく</rt></ruby>。<ruby>省略<rt>しょうりゃく</rt></ruby>もOKだよ。',
    },
    // === セクション4: 関係代名詞節が主語になる文 ===
    {
      type: 'date',
      text: '<ruby>関係代名詞節<rt>かんけいだいめいしせつ</rt></ruby>が<ruby>主語<rt>しゅご</rt></ruby>になる文',
    },
    {
      type: 'narrator',
      text: '<ruby>最後<rt>さいご</rt></ruby>に、<ruby>関係代名詞<rt>かんけいだいめいし</rt></ruby>のついた<ruby>部分<rt>ぶぶん</rt></ruby>が<ruby>文全体<rt>ぶんぜんたい</rt></ruby>の<ruby>主語<rt>しゅご</rt></ruby>になるパターンを<ruby>覚<rt>おぼ</rt></ruby>えよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>The picture that you took is beautiful.</strong><br/>（あなたが<ruby>撮<rt>と</rt></ruby>った<ruby>写真<rt>しゃしん</rt></ruby>は<ruby>美<rt>うつく</rt></ruby>しいです。）<br/><br/>この文の<ruby>主語<rt>しゅご</rt></ruby>はどこまでだと<ruby>思<rt>おも</rt></ruby>う？',
      speakable: ['The picture that you took is beautiful.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'えっと… The picture that you took までが<ruby>主語<rt>しゅご</rt></ruby>ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<ruby>正解<rt>せいかい</rt></ruby>！<strong>The picture that you took</strong>（あなたが<ruby>撮<rt>と</rt></ruby>った<ruby>写真<rt>しゃしん</rt></ruby>）が<ruby>主語<rt>しゅご</rt></ruby>で、<strong>is beautiful</strong> が<ruby>述語<rt>じゅつご</rt></ruby>なんだ。<br/><br/><ruby>関係代名詞節<rt>かんけいだいめいしせつ</rt></ruby>（that you took）がついた<ruby>名詞<rt>めいし</rt></ruby>が<ruby>長<rt>なが</rt></ruby>い<ruby>主語<rt>しゅご</rt></ruby>になるんだよ。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'もう1つ見てみよう！<br/><br/><strong>The bus that goes to the zoo has already left.</strong><br/>（<ruby>動物園<rt>どうぶつえん</rt></ruby>に行くバスはもう<ruby>出発<rt>しゅっぱつ</rt></ruby>しました。）<br/><br/><ruby>主語<rt>しゅご</rt></ruby>：<strong>The bus that goes to the zoo</strong><br/><ruby>述語<rt>じゅつご</rt></ruby>：<strong>has already left</strong><br/><br/><ruby>関係代名詞節<rt>かんけいだいめいしせつ</rt></ruby>が<ruby>主語<rt>しゅご</rt></ruby>を<ruby>修飾<rt>しゅうしょく</rt></ruby>しているから、<ruby>述語<rt>じゅつご</rt></ruby>の<ruby>動詞<rt>どうし</rt></ruby>が<ruby>遠<rt>とお</rt></ruby>くなるのがポイントだよ。',
      speakable: ['The bus that goes to the zoo has already left.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '<ruby>主語<rt>しゅご</rt></ruby>が<ruby>長<rt>なが</rt></ruby>くなるから、<ruby>述語<rt>じゅつご</rt></ruby>の<ruby>動詞<rt>どうし</rt></ruby>を<ruby>見失<rt>みうしな</rt></ruby>いそうですね…！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'コツは「<ruby>関係代名詞節<rt>かんけいだいめいしせつ</rt></ruby>をカッコでくくって考える」こと！<br/><br/>The bus <strong>[that goes to the zoo]</strong> | has already left.<br/>The picture <strong>[that you took]</strong> | is beautiful.<br/><br/>カッコの<ruby>外<rt>そと</rt></ruby>にある<ruby>動詞<rt>どうし</rt></ruby>が<ruby>文全体<rt>ぶんぜんたい</rt></ruby>の<ruby>述語<rt>じゅつご</rt></ruby>だよ！',
    },
    {
      type: 'summary-point',
      text: '<ruby>関係代名詞節<rt>かんけいだいめいしせつ</rt></ruby>が<ruby>主語<rt>しゅご</rt></ruby>を<ruby>修飾<rt>しゅうしょく</rt></ruby>する文では、<ruby>述語<rt>じゅつご</rt></ruby>の<ruby>動詞<rt>どうし</rt></ruby>が<ruby>遠<rt>とお</rt></ruby>くなる → カッコでくくって<ruby>考<rt>かんが</rt></ruby>えよう',
    },
    {
      type: 'quiz',
      question:
        'The bus that goes to the zoo has already left. の主語はどこまで？',
      options: [
        { letter: 'A', text: 'The bus', correct: false },
        { letter: 'B', text: 'The bus that goes', correct: false },
        {
          letter: 'C',
          text: 'The bus that goes to the zoo has',
          correct: false,
        },
        { letter: 'D', text: 'The bus that goes to the zoo', correct: true },
      ],
      explanation:
        '「<ruby>動物園<rt>どうぶつえん</rt></ruby>に行くバス」= <strong>The bus that goes to the zoo</strong> が<ruby>主語<rt>しゅご</rt></ruby>だよ。has already left が<ruby>述語<rt>じゅつご</rt></ruby>。<ruby>関係代名詞節<rt>かんけいだいめいしせつ</rt></ruby>をカッコでくくって<ruby>考<rt>かんが</rt></ruby>えよう！',
    },
    {
      type: 'comparison',
      title: '説明する名詞と関係代名詞',
      rows: [
        ['人が主語', 'I know a boy who plays tennis.'],
        ['物が主語', 'I have a dog that runs fast.'],
        ['物が目的語', 'This is the book which I bought.'],
      ],
    },
    {
      type: 'end',
      points: [
        '<ruby>関係代名詞<rt>かんけいだいめいし</rt></ruby>は2つの文をつなげて、名詞をうしろから<ruby>説明<rt>せつめい</rt></ruby>する<ruby>言葉<rt>ことば</rt></ruby>',
        'who → 「人」を<ruby>説明<rt>せつめい</rt></ruby>するとき',
        'which → 「もの」を<ruby>説明<rt>せつめい</rt></ruby>するとき',
        'that → 人でもものでもOK。<ruby>迷<rt>まよ</rt></ruby>ったら that を使おう',
        '<ruby>目的格<rt>もくてきかく</rt></ruby>の<ruby>関係代名詞<rt>かんけいだいめいし</rt></ruby>は<ruby>省略<rt>しょうりゃく</rt></ruby>できる（<ruby>主格<rt>しゅかく</rt></ruby>は<ruby>省略<rt>しょうりゃく</rt></ruby>不可）',
        '<ruby>関係代名詞節<rt>かんけいだいめいしせつ</rt></ruby>が<ruby>主語<rt>しゅご</rt></ruby>になると<ruby>述語<rt>じゅつご</rt></ruby>が<ruby>遠<rt>とお</rt></ruby>くなる → カッコでくくって<ruby>考<rt>かんが</rt></ruby>えよう',
      ],
    },
  ],
};
