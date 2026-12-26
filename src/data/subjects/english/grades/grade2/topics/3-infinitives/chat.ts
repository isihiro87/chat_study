import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const infinitivesChat: HistoryChat = {
  id: 'eng-infinitives',
  icon: '🎯',
  title: '不定詞をマスターしよう',
  subtitle: '〜中2英語〜 to + 動詞のもとの形',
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
      text: '<ruby>不定詞<rt>ふていし</rt></ruby>（to + 動詞のもとの形）〜すること',
    },
    {
      type: 'narrator',
      text: '<ruby>今日<rt>きょう</rt></ruby>は<strong><ruby>不定詞<rt>ふていし</rt></ruby>（to + 動詞のもとの形）</strong>を<ruby>学<rt>まな</rt></ruby>ぶよ。<ruby>不定詞<rt>ふていし</rt></ruby>には3つの使い方があるんだ。まずは「〜すること」から<ruby>例文<rt>れいぶん</rt></ruby>で見ていこう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まずこの<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>I want to play soccer.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>はサッカーをしたいです。）<br/><br/>want の<ruby>後<rt>うし</rt></ruby>ろに <strong>to play</strong> がくっついているね。この <strong>to + 動詞のもとの形</strong> が<ruby>不定詞<rt>ふていし</rt></ruby>だよ。',
      speakable: ['I want to play soccer.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'to play で「<ruby>遊<rt>あそ</rt></ruby>ぶ<strong>こと</strong>」という<ruby>意味<rt>いみ</rt></ruby>になるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'その<ruby>通<rt>とお</rt></ruby>り！ to play =「<ruby>遊<rt>あそ</rt></ruby>ぶこと・すること」だよ。<br/><br/>want + to play = 「すること」を「したい」<br/>→「サッカーを<strong>したい</strong>」<br/><br/>こんなふうに <strong>to + 動詞のもとの形</strong> で「〜すること」という<ruby>意味<rt>いみ</rt></ruby>になるのが<ruby>不定詞<rt>ふていし</rt></ruby>の1つ目の使い方だよ。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'もっと<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>I like to read books.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>は<ruby>本<rt>ほん</rt></ruby>を読むことが<ruby>好<rt>す</rt></ruby>きです。）<br/><br/><strong>To swim is fun.</strong><br/>（<ruby>泳<rt>およ</rt></ruby>ぐことは<ruby>楽<rt>たの</rt></ruby>しいです。）<br/><br/><ruby>全部<rt>ぜんぶ</rt></ruby> <strong>to + 動詞のもとの形</strong> =「〜すること」のパターンだね。',
      speakable: ['I like to read books.', 'To swim is fun.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'want to 〜 と like to 〜 はよく使いそうですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'そう！<ruby>不定詞<rt>ふていし</rt></ruby>の「〜すること」でよく出てくるパターンをまとめておこう。<br/><br/>・<strong>want to 〜</strong> =「〜したい」<br/>・<strong>like to 〜</strong> =「〜するのが<ruby>好<rt>す</rt></ruby>き」<br/>・<strong>begin to 〜</strong> =「〜し<ruby>始<rt>はじ</rt></ruby>める」<br/>・<strong>try to 〜</strong> =「〜しようとする」<br/><br/>これを<ruby>覚<rt>おぼ</rt></ruby>えるだけで<ruby>不定詞<rt>ふていし</rt></ruby>の<ruby>半分<rt>はんぶん</rt></ruby>はマスターだよ！',
    },
    {
      type: 'summary-point',
      text: '<ruby>不定詞<rt>ふていし</rt></ruby>「〜すること」: <strong>to + 動詞のもとの形</strong> → want to 〜（〜したい）、like to 〜（〜するのが<ruby>好<rt>す</rt></ruby>き）',
    },
    {
      type: 'quiz',
      question:
        '「I want (　　) tennis.（私はテニスをしたいです。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'play', correct: false },
        { letter: 'B', text: 'playing', correct: false },
        { letter: 'C', text: 'to play', correct: true },
        { letter: 'D', text: 'to playing', correct: false },
      ],
      explanation:
        'want の<ruby>後<rt>うし</rt></ruby>ろは <strong>to + 動詞のもとの形</strong> だよ。want to play =「したい」だね。',
    },
    {
      type: 'date',
      text: '「〜するために」と「〜するための」',
    },
    {
      type: 'narrator',
      text: '<ruby>不定詞<rt>ふていし</rt></ruby>の<ruby>残<rt>のこ</rt></ruby>り2つの使い方を<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>覚<rt>おぼ</rt></ruby>えよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>I went to the park to play soccer.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>はサッカーをする<strong>ために</strong><ruby>公園<rt>こうえん</rt></ruby>に行きました。）<br/><br/>to play soccer は「サッカーを<strong>するために</strong>」という<ruby>意味<rt>いみ</rt></ruby>。「なんのために<ruby>公園<rt>こうえん</rt></ruby>に行ったの？」の<ruby>答<rt>こた</rt></ruby>えになっているね。',
      speakable: ['I went to the park to play soccer.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'さっきの「〜すること」と形が<ruby>同<rt>おな</rt></ruby>じ to play なのに、<ruby>意味<rt>いみ</rt></ruby>がちがうんですね…！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'よく<ruby>気<rt>き</rt></ruby>づいたね！見<ruby>分<rt>わ</rt></ruby>け方を<ruby>教<rt>おし</rt></ruby>えるよ。<br/><br/>① I <strong>want to play</strong> soccer.（サッカーをする<strong>こと</strong>がしたい）<br/>→ want の<ruby>後<rt>うし</rt></ruby>ろにあるから「〜すること」<br/><br/>② I went to the park <strong>to play</strong> soccer.（サッカーをする<strong>ために</strong>行った）<br/>→「なんのために？」の<ruby>答<rt>こた</rt></ruby>えになっているから「〜するために」<br/><br/>もう1つ<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう。<br/><br/><strong>I got up early to catch the train.</strong><br/>（<ruby>電車<rt>でんしゃ</rt></ruby>に<ruby>乗<rt>の</rt></ruby>るために<ruby>早<rt>はや</rt></ruby>く起きました。）',
      speakable: ['I got up early to catch the train.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '「なんのために？」で<ruby>答<rt>こた</rt></ruby>えが出たら「〜するために」ですね！わかりやすい！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'じゃあ3つ目の使い方！この<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう。<br/><br/><strong>I have a book to read.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>には読む<strong>ための</strong><ruby>本<rt>ほん</rt></ruby>があります。）<br/><br/>to read は book を<ruby>説明<rt>せつめい</rt></ruby>しているよ。「どんな<ruby>本<rt>ほん</rt></ruby>？」→「読む<strong>ための</strong><ruby>本<rt>ほん</rt></ruby>」だね。',
      speakable: ['I have a book to read.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '<ruby>本<rt>ほん</rt></ruby>の<ruby>後<rt>うし</rt></ruby>ろに to read がくっついて、<ruby>本<rt>ほん</rt></ruby>を<ruby>説明<rt>せつめい</rt></ruby>してるんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<ruby>完璧<rt>かんぺき</rt></ruby>！もっと<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう。<br/><br/><strong>I want something to drink.</strong><br/>（<ruby>何<rt>なに</rt></ruby>か飲む<strong>もの</strong>がほしいです。）<br/><br/><strong>I have a lot of homework to do.</strong><br/>（やる<strong>べき</strong><ruby>宿題<rt>しゅくだい</rt></ruby>がたくさんあります。）<br/><br/>「〜するための」「〜するべき」のように、<ruby>前<rt>まえ</rt></ruby>の<ruby>言葉<rt>ことば</rt></ruby>を<ruby>説明<rt>せつめい</rt></ruby>するのが3つ目の使い方だよ。',
      speakable: [
        'I want something to drink.',
        'I have a lot of homework to do.',
      ],
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: '<ruby>最後<rt>さいご</rt></ruby>に3つの使い方を<ruby>整理<rt>せいり</rt></ruby>しよう！<br/><br/>① <strong>〜すること</strong>: I want <strong>to play</strong> soccer.（〜したい）<br/>② <strong>〜するために</strong>: I went to the park <strong>to play</strong> soccer.（なんのために？）<br/>③ <strong>〜するための</strong>: I have a book <strong>to read</strong>.（どんな<ruby>本<rt>ほん</rt></ruby>？）<br/><br/>形は<ruby>全部<rt>ぜんぶ</rt></ruby><ruby>同<rt>おな</rt></ruby>じ <strong>to + 動詞のもとの形</strong>。<ruby>意味<rt>いみ</rt></ruby>は文の中での<ruby>使<rt>つか</rt></ruby>われ方で<ruby>決<rt>き</rt></ruby>まるよ！',
    },
    {
      type: 'summary-point',
      text: '<ruby>不定詞<rt>ふていし</rt></ruby>3つの使い方: ① <strong>〜すること</strong>（want to 〜）/ ② <strong>〜するために</strong>（なんのために？）/ ③ <strong>〜するための</strong>（どんな〜？）',
    },
    {
      type: 'quiz',
      question:
        '「I went to the library to study.（勉強するために図書館に行きました。）」の to study はどの使い方？',
      options: [
        { letter: 'A', text: '〜すること', correct: false },
        { letter: 'B', text: '〜するために', correct: true },
        { letter: 'C', text: '〜するための', correct: false },
        { letter: 'D', text: 'どれでもない', correct: false },
      ],
      explanation:
        '「なんのために<ruby>図書館<rt>としょかん</rt></ruby>に行った？」→「<ruby>勉強<rt>べんきょう</rt></ruby>するために」と<ruby>答<rt>こた</rt></ruby>えられるので、<strong>「〜するために」</strong>の使い方だよ。',
    },
    {
      type: 'comparison',
      title: 'to read は何を説明する？',
      rows: [
        ['すること', 'I like to read.'],
        ['目的', 'I went to the library to read.'],
        ['名詞の説明', 'I have a book to read.'],
      ],
    },
    {
      type: 'end',
      points: [
        '<ruby>不定詞<rt>ふていし</rt></ruby> = <strong>to + 動詞のもとの形</strong>',
        '①「<strong>〜すること</strong>」: I want to play soccer.（〜したい）',
        '②「<strong>〜するために</strong>」: I went to the park to play soccer.（なんのために？）',
        '③「<strong>〜するための</strong>」: I have a book to read.（どんな〜？）',
      ],
    },
  ],
};
