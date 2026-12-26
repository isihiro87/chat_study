import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const presentParticipleModifierChat: HistoryChat = {
  id: 'eng-present-participle-modifier',
  icon: '🏷️',
  title: '現在分詞でうしろから説明しよう',
  subtitle: '〜中3英語〜 名詞 + ~ing',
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
      text: '<ruby>現在分詞<rt>げんざいぶんし</rt></ruby>の<ruby>後置修飾<rt>こうちしゅうしょく</rt></ruby> <ruby>基本<rt>きほん</rt></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>前回<rt>ぜんかい</rt></ruby>は<ruby>過去分詞<rt>かこぶんし</rt></ruby>（〜された）でうしろから<ruby>説明<rt>せつめい</rt></ruby>する形を<ruby>覚<rt>おぼ</rt></ruby>えたね。<ruby>今回<rt>こんかい</rt></ruby>は<strong>〜ing（〜している）</strong>で名詞をうしろから<ruby>説明<rt>せつめい</rt></ruby>する形だよ！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まずこの<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>The boy running in the park is Ken.</strong><br/>（<ruby>公園<rt>こうえん</rt></ruby>で<ruby>走<rt>はし</rt></ruby>っている<ruby>男<rt>おとこ</rt></ruby>の子はケンです。）<br/><br/>boy のうしろに running in the park がついて、「<ruby>公園<rt>こうえん</rt></ruby>で<ruby>走<rt>はし</rt></ruby>っている」と<ruby>説明<rt>せつめい</rt></ruby>しているね。',
      speakable: ['The boy running in the park is Ken.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '<ruby>過去分詞<rt>かこぶんし</rt></ruby>のときと<ruby>同<rt>おな</rt></ruby>じように、名詞のうしろに<ruby>置<rt>お</rt></ruby>いて<ruby>説明<rt>せつめい</rt></ruby>するんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'その<ruby>通<rt>とお</rt></ruby>り！ちがいは<ruby>意味<rt>いみ</rt></ruby>だけだよ。<br/><br/>・<ruby>過去分詞<rt>かこぶんし</rt></ruby>→「〜<strong>された</strong>」<br/>・<ruby>現在分詞<rt>げんざいぶんし</rt></ruby>（〜ing）→「〜<strong>している</strong>」<br/><br/>もう1つ<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう。<br/><br/><strong>The girl playing the piano is Yuki.</strong><br/>（ピアノを<ruby>弾<rt>ひ</rt></ruby>いている<ruby>女<rt>おんな</rt></ruby>の子はユキです。）',
      speakable: ['The girl playing the piano is Yuki.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'girl のうしろに playing the piano がついているんですね。「ピアノを<ruby>弾<rt>ひ</rt></ruby>いている<ruby>女<rt>おんな</rt></ruby>の子」ってことか！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'バッチリ！もう1つ見てみよう。<br/><br/><strong>The man standing over there is my father.</strong><br/>（あそこに<ruby>立<rt>た</rt></ruby>っている<ruby>男<rt>おとこ</rt></ruby>の人は<ruby>私<rt>わたし</rt></ruby>のお<ruby>父<rt>とう</rt></ruby>さんです。）<br/><br/>man のうしろに standing over there がついて、「あそこに<ruby>立<rt>た</rt></ruby>っている」と<ruby>説明<rt>せつめい</rt></ruby>しているよ。',
      speakable: ['The man standing over there is my father.'],
    },
    {
      type: 'summary-point',
      text: '<ruby>現在分詞<rt>げんざいぶんし</rt></ruby>（〜ing + ほかの<ruby>言葉<rt>ことば</rt></ruby>）で、名詞のうしろから<strong>「〜している…」と<ruby>説明<rt>せつめい</rt></ruby>を加える</strong>ことができる',
    },
    {
      type: 'quiz',
      question: '「公園で走っている男の子」を英語にすると？',
      options: [
        { letter: 'A', text: 'the boy running in the park', correct: true },
        { letter: 'B', text: 'the running in the park boy', correct: false },
        { letter: 'C', text: 'the boy run in the park', correct: false },
        { letter: 'D', text: 'the boy ran in the park', correct: false },
      ],
      explanation:
        '「<ruby>走<rt>はし</rt></ruby>っている」は<ruby>現在分詞<rt>げんざいぶんし</rt></ruby> running。in the park がつくので boy のうしろに<ruby>置<rt>お</rt></ruby>いて <strong>the boy running in the park</strong> だよ。',
    },
    {
      type: 'date',
      text: '<ruby>過去分詞<rt>かこぶんし</rt></ruby>との<ruby>比較<rt>ひかく</rt></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>現在分詞<rt>げんざいぶんし</rt></ruby>と<ruby>過去分詞<rt>かこぶんし</rt></ruby>、どっちを使うか<ruby>迷<rt>まよ</rt></ruby>いやすいところを<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>整理<rt>せいり</rt></ruby>しよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この2つの<ruby>例文<rt>れいぶん</rt></ruby>を<ruby>比<rt>くら</rt></ruby>べてみよう！<br/><br/><strong>the boy running in the park</strong><br/>（<ruby>公園<rt>こうえん</rt></ruby>で<strong><ruby>走<rt>はし</rt></ruby>っている</strong><ruby>男<rt>おとこ</rt></ruby>の子）<br/><br/><strong>the window broken by the ball</strong><br/>（ボールで<strong><ruby>割<rt>わ</rt></ruby>られた</strong><ruby>窓<rt>まど</rt></ruby>）<br/><br/>ちがいがわかるかな？',
      speakable: [
        'the boy running in the park',
        'the window broken by the ball',
      ],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'running は「<ruby>走<rt>はし</rt></ruby>っている」で、broken は「<ruby>割<rt>わ</rt></ruby>られた」…。「〜している」と「〜された」のちがいですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<ruby>完璧<rt>かんぺき</rt></ruby>！<ruby>整理<rt>せいり</rt></ruby>すると、<br/><br/>📌 <strong>〜ing（<ruby>現在分詞<rt>げんざいぶんし</rt></ruby>）</strong>→「〜<strong>している</strong>」<br/>→ <ruby>自分<rt>じぶん</rt></ruby>から<ruby>動<rt>うご</rt></ruby>いているイメージ<br/><br/>📌 <strong><ruby>過去分詞<rt>かこぶんし</rt></ruby></strong>→「〜<strong>された</strong>」<br/>→ だれかにされたイメージ<br/><br/><ruby>迷<rt>まよ</rt></ruby>ったら「<ruby>自分<rt>じぶん</rt></ruby>で<ruby>動<rt>うご</rt></ruby>いてる？」「<ruby>誰<rt>だれ</rt></ruby>かにされてる？」で<ruby>判断<rt>はんだん</rt></ruby>しよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>比<rt>くら</rt></ruby>べてみよう！<br/><br/><strong>the girl singing a song</strong><br/>（<ruby>歌<rt>うた</rt></ruby>を<strong><ruby>歌<rt>うた</rt></ruby>っている</strong><ruby>女<rt>おんな</rt></ruby>の子）→ <ruby>自分<rt>じぶん</rt></ruby>で<ruby>歌<rt>うた</rt></ruby>っている → 〜ing<br/><br/><strong>the song sung by the girl</strong><br/>（その<ruby>女<rt>おんな</rt></ruby>の子に<strong><ruby>歌<rt>うた</rt></ruby>われた</strong><ruby>歌<rt>うた</rt></ruby>）→ <ruby>歌<rt>うた</rt></ruby>われた → <ruby>過去分詞<rt>かこぶんし</rt></ruby>',
      speakable: ['the girl singing a song', 'the song sung by the girl'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '<ruby>同<rt>おな</rt></ruby>じ「<ruby>歌<rt>うた</rt></ruby>う」でも、<ruby>女<rt>おんな</rt></ruby>の子のことを言うなら 〜ing で、<ruby>歌<rt>うた</rt></ruby>のことを言うなら<ruby>過去分詞<rt>かこぶんし</rt></ruby>なんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'その<ruby>通<rt>とお</rt></ruby>り！<ruby>説明<rt>せつめい</rt></ruby>される名詞が「<ruby>自分<rt>じぶん</rt></ruby>で<ruby>動<rt>うご</rt></ruby>いている」なら 〜ing、「<ruby>誰<rt>だれ</rt></ruby>かにされている」なら<ruby>過去分詞<rt>かこぶんし</rt></ruby>を使うんだよ。',
    },
    {
      type: 'summary-point',
      text: '〜ing =「〜している」（<ruby>自分<rt>じぶん</rt></ruby>で<ruby>動<rt>うご</rt></ruby>いている） ／ <ruby>過去分詞<rt>かこぶんし</rt></ruby> =「〜された」（<ruby>誰<rt>だれ</rt></ruby>かにされている）',
    },
    {
      type: 'quiz',
      question: '「その女の子に歌われた歌」を英語にすると？',
      options: [
        { letter: 'A', text: 'the song singing by the girl', correct: false },
        { letter: 'B', text: 'the song sings by the girl', correct: false },
        { letter: 'C', text: 'the song sing by the girl', correct: false },
        { letter: 'D', text: 'the song sung by the girl', correct: true },
      ],
      explanation:
        '<ruby>歌<rt>うた</rt></ruby>は「<ruby>歌<rt>うた</rt></ruby>われる」ものだから<ruby>過去分詞<rt>かこぶんし</rt></ruby> sung を使うよ。<strong>the song sung by the girl</strong> が<ruby>正<rt>ただ</rt></ruby>しいよ。',
    },
    {
      type: 'comparison',
      title: '歌っているのはだれ？',
      rows: [
        ['進行形', 'The girl is singing on the stage.'],
        ['名詞を説明', 'the girl singing on the stage'],
        ['文の中で', 'I know the girl singing on the stage.'],
      ],
    },
    {
      type: 'end',
      points: [
        '<ruby>現在分詞<rt>げんざいぶんし</rt></ruby>（〜ing）で名詞のうしろから「〜している…」と<ruby>説明<rt>せつめい</rt></ruby>を加えられる',
        '〜ing =「〜している」（<ruby>自分<rt>じぶん</rt></ruby>で<ruby>動<rt>うご</rt></ruby>いている）',
        '<ruby>過去分詞<rt>かこぶんし</rt></ruby> =「〜された」（<ruby>誰<rt>だれ</rt></ruby>かにされている）',
        '<ruby>迷<rt>まよ</rt></ruby>ったら「<ruby>自分<rt>じぶん</rt></ruby>で<ruby>動<rt>うご</rt></ruby>いてる？」「<ruby>誰<rt>だれ</rt></ruby>かにされてる？」で<ruby>判断<rt>はんだん</rt></ruby>しよう',
      ],
    },
  ],
};
