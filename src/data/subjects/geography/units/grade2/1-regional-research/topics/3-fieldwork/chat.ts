import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const fieldworkChat: HistoryChat = {
  id: 'geo2-fieldwork',
  icon: '🥾',
  title: '野外調査（フィールドワーク）の手法',
  subtitle: '〜中2地理〜 ルートマップ・野外観察・聞き取り調査',
  characters: [
    {
      id: 'teacher',
      name: '地理の先生',
      emoji: '🌍',
      colorFrom: '#2563EB',
      colorTo: '#60A5FA',
      expressions: {
        explaining: '🧑‍🏫',
        happy: '😊',
        excited: '🤩',
        thinking: '🤔',
      },
    },
    {
      id: 'student',
      name: '生徒',
      emoji: '👦',
      colorFrom: '#d97706',
      colorTo: '#fbbf24',
      expressions: {
        curious: '🙋‍♂️',
        surprised: '😲',
        thinking: '🤔',
        happy: '😄',
      },
    },
  ],
  content: [
    {
      type: 'date',
      text: 'ルートマップと事前準備',
    },
    {
      type: 'narrator',
      text: '<ruby>野外<rp>(</rp><rt>やがい</rt><rp>)</rp></ruby>調査（フィールドワーク）では、<strong>事前準備</strong>がとても大切です。まずは<strong>ルートマップ</strong>の作り方から学びましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '今日は<strong><span class="keyword"><ruby>野外<rp>(</rp><rt>やがい</rt><rp>)</rp></ruby>調査（フィールドワーク）</span></strong>の方法を学ぶよ。実際に現地を歩いて調査する方法だね',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'いきなり現地に行って歩き回ればいいんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: 'いやいや、まず<strong>事前準備</strong>が大事だよ。地図を使って調査経路を決め、<strong><span class="keyword">ルートマップ</span></strong>を作るんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'ルートマップには何を書くんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '歩く道順、<ruby>観察<rp>(</rp><rt>かんさつ</rt><rp>)</rp></ruby>ポイント、写真を撮る予定の場所などを書き込むよ。事前に地図で地域の<ruby>概要<rp>(</rp><rt>がいよう</rt><rp>)</rp></ruby>をつかんでおくと、現地で<ruby>効率的<rp>(</rp><rt>こうりつてき</rt><rp>)</rp></ruby>に調査できるんだ',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '持ち物も大切だよ。<strong>地図</strong>、<strong><ruby>筆記<rp>(</rp><rt>ひっき</rt><rp>)</rp></ruby>用具</strong>、<strong>カメラ</strong>、<strong><ruby>方位<rp>(</rp><rt>ほうい</rt><rp>)</rp></ruby><ruby>磁針<rp>(</rp><rt>じしん</rt><rp>)</rp></ruby></strong>などを忘れずにね',
    },
    {
      type: 'image',
      src: '/images/geography/grade2/regional-research/route-map.png',
      alt: 'ルートマップの作成例',
      caption: 'ルートマップに調査経路と観察ポイントを記入する',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">ルートマップ</span>に調査経路・観察ポイントを記入して事前準備する',
    },
    {
      type: 'quiz',
      question: '野外調査で歩く道順や観察地点を書き込んだ地図は？',
      options: [
        { letter: 'A', text: '土地利用図', correct: false },
        { letter: 'B', text: '地形図', correct: false },
        { letter: 'C', text: 'ルートマップ', correct: true },
        { letter: 'D', text: 'ハザードマップ', correct: false },
      ],
      explanation:
        '<strong>正解はC</strong>です。調査経路や<ruby>観察<rp>(</rp><rt>かんさつ</rt><rp>)</rp></ruby>ポイントを記入したルートマップを作ることで、<ruby>効率的<rp>(</rp><rt>こうりつてき</rt><rp>)</rp></ruby>に調査できます。',
    },
    {
      type: 'date',
      text: '写真撮影とスケッチによる記録',
    },
    {
      type: 'narrator',
      text: '現地では、<strong>写真<ruby>撮影<rp>(</rp><rt>さつえい</rt><rp>)</rp></ruby></strong>や<strong>スケッチ</strong>を使って、観察したことを正確に記録します。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '現地ではどうやって記録すればいいですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まずは<strong><span class="keyword">写真<ruby>撮影<rp>(</rp><rt>さつえい</rt><rp>)</rp></ruby></span></strong>だね。地域の様子を<ruby>客観的<rp>(</rp><rt>きゃっかんてき</rt><rp>)</rp></ruby>に記録できるよ。大事なのは、<strong><ruby>撮影<rp>(</rp><rt>さつえい</rt><rp>)</rp></ruby>場所・方角・日時をメモ</strong>しておくことだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'スケッチもするんですか？写真があれば十分じゃないですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '写真も役立つよ。でも、畑と住宅の<ruby>境目<rt>さかいめ</rt></ruby>を調べるならどうかな？<br/>スケッチなら、電柱や車は省いて、畑と住宅の境目だけを太い線で目立たせられるよ。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '写真は客観的な記録、スケッチは自分の注目点を強調する記録なんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'その通り！どちらも大事だよ。そして<ruby>観察<rp>(</rp><rt>かんさつ</rt><rp>)</rp></ruby>したことは<strong>その場でメモ</strong>をとろう。記憶が新鮮なうちにまとめるのがポイントだ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">写真</span>＝客観的な記録、<span class="keyword">スケッチ</span>＝注目点を強調した記録。その場でメモが大切',
    },
    {
      type: 'quiz',
      question: '写真撮影にはないスケッチの長所はどれ？',
      options: [
        { letter: 'A', text: '客観的に記録できる', correct: false },
        { letter: 'B', text: '注目した点を強調して記録できる', correct: true },
        { letter: 'C', text: '短時間で記録できる', correct: false },
        { letter: 'D', text: '色を正確に残せる', correct: false },
      ],
      explanation:
        '<strong>正解はB</strong>です。スケッチは自分が<ruby>注目<rp>(</rp><rt>ちゅうもく</rt><rp>)</rp></ruby>した点を<ruby>強調<rp>(</rp><rt>きょうちょう</rt><rp>)</rp></ruby>して記録できるのが特長です。',
    },
    {
      type: 'date',
      text: '聞き取り調査のマナー',
    },
    {
      type: 'narrator',
      text: '<ruby>聞<rp>(</rp><rt>き</rt><rp>)</rp></ruby>き取り調査では、地域の人々に直接話を聞きます。<strong>マナー</strong>を守ることがとても大切です。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '最後に<strong><span class="keyword"><ruby>聞<rp>(</rp><rt>き</rt><rp>)</rp></ruby>き取り調査</span></strong>の方法だよ。地域の人に直接話を聞くことで、地図や<ruby>統計<rp>(</rp><rt>とうけい</rt><rp>)</rp></ruby>だけではわからない情報が得られるんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '聞き取り調査のときに気をつけることはありますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まず事前に<strong><ruby>質問<rp>(</rp><rt>しつもん</rt><rp>)</rp></ruby>項目を準備</strong>しておくことだね。そして聞き取りのときは、<strong>調査の目的を相手に伝えて</strong>、<strong><span class="keyword">丁寧な言葉づかい</span></strong>で話すこと',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '勝手に録音したりしてもいいんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: 'それはダメだよ！相手の<ruby>許可<rp>(</rp><rt>きょか</rt><rp>)</rp></ruby>なく録音するのはマナー<ruby>違反<rp>(</rp><rt>いはん</rt><rp>)</rp></ruby>だ。<strong><span class="keyword"><ruby>個人<rp>(</rp><rt>こじん</rt><rp>)</rp></ruby>情報の取り<ruby>扱<rp>(</rp><rt>あつか</rt><rp>)</rp></ruby>い</span></strong>にも注意しようね',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'わかりました！マナーを守って丁寧に調査することが大切なんですね',
    },
    {
      type: 'quiz',
      question:
        '野外調査の前に作成する、調査経路や観察ポイントを書き込んだ地図を何というか？',
      options: [
        { letter: 'A', text: 'ルートマップ', correct: true },
        { letter: 'B', text: '地形図', correct: false },
        { letter: 'C', text: '主題図', correct: false },
        { letter: 'D', text: '白地図', correct: false },
      ],
      explanation:
        '<strong>正解はA「ルートマップ」</strong>です。調査経路や<ruby>観察<rp>(</rp><rt>かんさつ</rt><rp>)</rp></ruby>ポイントを書き込んで、効率的に調査を進めるための地図です。',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">聞き取り調査</span>は質問項目を準備し、<span class="keyword">マナーを守って丁寧に</span>行う',
    },
    {
      type: 'quiz',
      question: '聞き取り調査で気をつけるべきことはどれ？',
      options: [
        { letter: 'A', text: '相手の許可なく録音してよい', correct: false },
        { letter: 'B', text: '質問項目は準備しなくてよい', correct: false },
        { letter: 'C', text: '調査目的を伝えず質問してよい', correct: false },
        { letter: 'D', text: '個人情報の取り扱いに注意する', correct: true },
      ],
      explanation:
        '<strong>正解はD</strong>です。<ruby>個人<rp>(</rp><rt>こじん</rt><rp>)</rp></ruby>情報の取り<ruby>扱<rp>(</rp><rt>あつか</rt><rp>)</rp></ruby>いに注意し、相手の<ruby>許可<rp>(</rp><rt>きょか</rt><rp>)</rp></ruby>なく録音しないことが大切です。',
    },
    {
      type: 'end',
      points: [
        '<strong>ルートマップ</strong>に調査経路・<ruby>観察<rp>(</rp><rt>かんさつ</rt><rp>)</rp></ruby>ポイントを記入して事前準備する',
        '<strong>写真<ruby>撮影<rp>(</rp><rt>さつえい</rt><rp>)</rp></ruby></strong>は場所・方角・日時をメモ。<strong>スケッチ</strong>は注目点を<ruby>強調<rp>(</rp><rt>きょうちょう</rt><rp>)</rp></ruby>して記録',
        '<strong><ruby>聞<rp>(</rp><rt>き</rt><rp>)</rp></ruby>き取り調査</strong>は<ruby>質問<rp>(</rp><rt>しつもん</rt><rp>)</rp></ruby>項目を準備し、<strong>マナーを守って丁寧に</strong>行う',
        '<ruby>個人<rp>(</rp><rt>こじん</rt><rp>)</rp></ruby>情報の取り<ruby>扱<rp>(</rp><rt>あつか</rt><rp>)</rp></ruby>いに注意し、相手の<ruby>許可<rp>(</rp><rt>きょか</rt><rp>)</rp></ruby>なく録音しない',
      ],
    },
  ],
};
