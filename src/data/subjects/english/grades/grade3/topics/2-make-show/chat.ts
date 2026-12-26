import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const makeShowChat: HistoryChat = {
  id: 'eng-make-show',
  icon: '🎭',
  title: 'make・show の使い方',
  subtitle: '〜中3英語〜 make 人 〜 / show 人 that',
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
      text: 'make +「〜を」+「〜に」',
    },
    {
      type: 'narrator',
      text: '<ruby>今日<rt>きょう</rt></ruby>は make や show の<ruby>特別<rt>とくべつ</rt></ruby>な使い方を<ruby>覚<rt>おぼ</rt></ruby>えよう。<ruby>例文<rt>れいぶん</rt></ruby>から見ていこう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まずこの<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>The news made me happy.</strong><br/>（そのニュースは<ruby>私<rt>わたし</rt></ruby>をうれしくさせました。）<br/><br/>make は「作る」だけじゃなくて、こういう使い方もあるんだよ。',
      speakable: ['The news made me happy.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'made me happy で「<ruby>私<rt>わたし</rt></ruby>をうれしくさせた」？make って「作る」じゃないんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'make にはもう1つ<ruby>大事<rt>だいじ</rt></ruby>な<ruby>意味<rt>いみ</rt></ruby>があるんだ。<br/><br/><strong>make +「〜を」にあたることば +「〜に」にあたることば</strong><br/>＝「〜を…にする / させる」<br/><br/>The news made <strong>me</strong>（〜を） <strong>happy</strong>（〜に）<br/>→ そのニュースは<ruby>私<rt>わたし</rt></ruby>をうれしく<strong>させた</strong><br/><br/>もっと<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong>The movie made her sad.</strong><br/>（その<ruby>映画<rt>えいが</rt></ruby>は<ruby>彼女<rt>かのじょ</rt></ruby>を<ruby>悲<rt>かな</rt></ruby>しくさせました。）<br/><br/><strong>This song makes me happy.</strong><br/>（この<ruby>曲<rt>きょく</rt></ruby>は<ruby>私<rt>わたし</rt></ruby>をうれしくさせます。）<br/><br/>パターンは<ruby>同<rt>おな</rt></ruby>じ！ make +「〜を」+「〜に」だね。',
      speakable: ['The movie made her sad.', 'This song makes me happy.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'made は<ruby>過去形<rt>かこけい</rt></ruby>で、makes が<ruby>現在形<rt>げんざいけい</rt></ruby>ですよね。パターンは<ruby>同<rt>おな</rt></ruby>じなんだ！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'その<ruby>通<rt>とお</rt></ruby>り！ happy や sad のような<ruby>気持<rt>きも</rt></ruby>ちを<ruby>表<rt>あらわ</rt></ruby>す<ruby>言葉<rt>ことば</rt></ruby>がよく使われるよ。<br/><br/>make me <strong>happy</strong>（うれしくさせる）<br/>make her <strong>sad</strong>（<ruby>悲<rt>かな</rt></ruby>しくさせる）<br/>make him <strong>angry</strong>（<ruby>怒<rt>おこ</rt></ruby>らせる）<br/>make us <strong>excited</strong>（ワクワクさせる）',
    },
    {
      type: 'summary-point',
      text: '<strong>make +「〜を」+「〜に」</strong> ＝「〜を…にする / させる」（例: The news made me happy.）',
    },
    {
      type: 'quiz',
      question:
        '「The story made him (　　).（その話は彼を悲しくさせました。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'sad', correct: true },
        { letter: 'B', text: 'sadly', correct: false },
        { letter: 'C', text: 'sadness', correct: false },
        { letter: 'D', text: 'to sad', correct: false },
      ],
      explanation:
        'make + 「〜を」+「〜に」の形。「〜に」にあたるところには <strong>sad</strong> のような<ruby>気持<rt>きも</rt></ruby>ちを<ruby>表<rt>あらわ</rt></ruby>す<ruby>言葉<rt>ことば</rt></ruby>がそのまま入るよ。',
    },
    {
      type: 'date',
      text: 'show / tell + 人 + that',
    },
    {
      type: 'narrator',
      text: '<ruby>次<rt>つぎ</rt></ruby>は show や tell に that をつなげる<ruby>言<rt>い</rt></ruby>い方を<ruby>例文<rt>れいぶん</rt></ruby>から<ruby>覚<rt>おぼ</rt></ruby>えよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>He showed me that it was true.</strong><br/>（<ruby>彼<rt>かれ</rt></ruby>は<ruby>私<rt>わたし</rt></ruby>にそれが<ruby>本当<rt>ほんとう</rt></ruby>だと<ruby>示<rt>しめ</rt></ruby>しました。）<br/><br/>show +「<ruby>誰<rt>だれ</rt></ruby>に」+ <strong>that + 文</strong> で「〜に…ということを<ruby>示<rt>しめ</rt></ruby>す」という<ruby>意味<rt>いみ</rt></ruby>になるよ。',
      speakable: ['He showed me that it was true.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'that の<ruby>後<rt>うし</rt></ruby>ろに文が続くんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'そう！ <strong>that</strong> の<ruby>後<rt>うし</rt></ruby>ろには「主語 + <ruby>動詞<rt>どうし</rt></ruby> …」のまとまった文がくるよ。tell でも<ruby>同<rt>おな</rt></ruby>じ形が使えるよ！<br/><br/><strong>She told me that she was busy.</strong><br/>（<ruby>彼女<rt>かのじょ</rt></ruby>は<ruby>私<rt>わたし</rt></ruby>に<ruby>忙<rt>いそが</rt></ruby>しいと<ruby>言<rt>い</rt></ruby>いました。）<br/><br/><strong>He told us that the test was easy.</strong><br/>（<ruby>彼<rt>かれ</rt></ruby>は<ruby>私<rt>わたし</rt></ruby>たちにテストは<ruby>簡単<rt>かんたん</rt></ruby>だと<ruby>言<rt>い</rt></ruby>いました。）',
      speakable: [
        'She told me that she was busy.',
        'He told us that the test was easy.',
      ],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'show と tell のどっちを使えばいいんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong>show</strong> は「<ruby>証拠<rt>しょうこ</rt></ruby>や<ruby>行動<rt>こうどう</rt></ruby>で<ruby>示<rt>しめ</rt></ruby>す・わからせる」<br/><strong>tell</strong> は「<ruby>言葉<rt>ことば</rt></ruby>で<ruby>伝<rt>つた</rt></ruby>える」<br/><br/>ちなみに、that は<ruby>省略<rt>しょうりゃく</rt></ruby>できることも多いよ！<br/><br/>She told me <strong>(that)</strong> she was busy.<br/>→ that がなくても<ruby>意味<rt>いみ</rt></ruby>は<ruby>同<rt>おな</rt></ruby>じ！',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'show は見せて<ruby>示<rt>しめ</rt></ruby>す、tell は<ruby>言葉<rt>ことば</rt></ruby>で<ruby>伝<rt>つた</rt></ruby>える。that は<ruby>省略<rt>しょうりゃく</rt></ruby>できることもあるんですね！',
    },
    {
      type: 'summary-point',
      text: '<strong>show / tell + 人 + that + 文</strong> ＝「人に〜ということを<ruby>示<rt>しめ</rt></ruby>す / <ruby>伝<rt>つた</rt></ruby>える」（that は<ruby>省略<rt>しょうりゃく</rt></ruby>OK）',
    },
    {
      type: 'quiz',
      question:
        '「She told me (　　) she liked music.（彼女は私に音楽が好きだと言いました。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'what', correct: false },
        { letter: 'B', text: 'which', correct: false },
        { letter: 'C', text: 'if', correct: false },
        { letter: 'D', text: 'that', correct: true },
      ],
      explanation:
        'tell + 人 + <strong>that</strong> + 文で「人に〜と<ruby>伝<rt>つた</rt></ruby>える」だよ。that の<ruby>後<rt>うし</rt></ruby>ろには she liked music という文が続いているね。',
    },
    {
      type: 'comparison',
      title: '人の後ろには何が続く？',
      rows: [
        ['気持ち', 'Her smile made me happy.'],
        ['示した内容', 'The map showed us that the station was near.'],
        ['伝えた内容', 'She told me that the shop was closed.'],
      ],
    },
    {
      type: 'end',
      points: [
        '<strong>make +「〜を」にあたることば +「〜に」にあたることば</strong> ＝「〜を…にする / させる」',
        '例: The news made me happy.（そのニュースは<ruby>私<rt>わたし</rt></ruby>をうれしくさせた。）',
        '<strong>show / tell + 人 + that + 文</strong> ＝「人に〜ということを<ruby>示<rt>しめ</rt></ruby>す / <ruby>伝<rt>つた</rt></ruby>える」',
        'that は<ruby>省略<rt>しょうりゃく</rt></ruby>できることも多い',
      ],
    },
  ],
};
