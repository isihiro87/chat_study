import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const populationChat: HistoryChat = {
  id: 'geo2-population',
  icon: '👥',
  title: '人口から見た日本の特色',
  subtitle: '〜中2地理〜 過密と過疎・少子高齢化',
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
      text: '都市への人口集中と過密',
    },
    {
      type: 'narrator',
      text: '<strong>資料を読むポイント</strong><br/>人口が集中する場所と、年齢別の人口構成を分けて読み取ろう。',
    },
    {
      type: 'narrator',
      text: '日本の人口は、特定の地域に<ruby>集中<rp>(</rp><rt>しゅうちゅう</rt><rp>)</rp></ruby>しています。それが生み出す問題を見ていきましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '日本の人口は<strong><span class="keyword">三大都市圏</span></strong>（<ruby>東京<rp>(</rp><rt>とうきょう</rt><rp>)</rp></ruby>・<ruby>大阪<rp>(</rp><rt>おおさか</rt><rp>)</rp></ruby>・<ruby>名古屋<rp>(</rp><rt>なごや</rt><rp>)</rp></ruby>）に集中しているんだ。ほかにも<strong><span class="keyword"><ruby>地方中枢都市<rp>(</rp><rt>ちほうちゅうすうとし</rt><rp>)</rp></ruby></span></strong>（<ruby>札幌<rp>(</rp><rt>さっぽろ</rt><rp>)</rp></ruby>・<ruby>仙台<rp>(</rp><rt>せんだい</rt><rp>)</rp></ruby>・<ruby>広島<rp>(</rp><rt>ひろしま</rt><rp>)</rp></ruby>・<ruby>福岡<rp>(</rp><rt>ふくおか</rt><rp>)</rp></ruby>など）にも人口が集まっているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '人口が集中すると、どんな問題が起こるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: '<strong><span class="keyword"><ruby>過密<rp>(</rp><rt>かみつ</rt><rp>)</rp></ruby></span></strong>とよばれる問題だね。<ruby>通勤<rp>(</rp><rt>つうきん</rt><rp>)</rp></ruby>ラッシュや<ruby>住宅不足<rp>(</rp><rt>じゅうたくぶそく</rt><rp>)</rp></ruby>、<ruby>交通渋滞<rp>(</rp><rt>こうつうじゅうたい</rt><rp>)</rp></ruby>、ごみ処理の問題などが発生するんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'ドーナツ化現象って何ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword">ドーナツ化現象</span></strong>は、<ruby>都心<rp>(</rp><rt>としん</rt><rp>)</rp></ruby>の<ruby>地価<rp>(</rp><rt>ちか</rt><rp>)</rp></ruby>が高いから<ruby>郊外<rp>(</rp><rt>こうがい</rt><rp>)</rp></ruby>に住む人が増えて、都心部の人口が減る現象だよ。ドーナツの真ん中が空洞のように見えることからこの名前がついたんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'なるほど！名前の由来がおもしろいですね',
    },
    {
      type: 'image',
      src: '/images/geography/grade2/japan-features/population.png',
      alt: '日本の人口分布と少子高齢化の図',
      caption: '三大都市圏への人口集中と人口ピラミッドの変化',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">三大都市圏</span>（東京・大阪・名古屋）に人口集中 → <span class="keyword">過密</span>の問題',
    },
    {
      type: 'quiz',
      question:
        '人口が集中しすぎて通勤ラッシュや住宅不足などが起こる問題を何というか？',
      options: [
        { letter: 'A', text: '過疎', correct: false },
        { letter: 'B', text: '過密', correct: true },
        { letter: 'C', text: '少子化', correct: false },
        { letter: 'D', text: '高齢化', correct: false },
      ],
      explanation:
        '<strong>正解はB</strong>です。<ruby>過密<rp>(</rp><rt>かみつ</rt><rp>)</rp></ruby>とは人口が集中しすぎて<ruby>交通渋滞<rp>(</rp><rt>こうつうじゅうたい</rt><rp>)</rp></ruby>や<ruby>住宅不足<rp>(</rp><rt>じゅうたくぶそく</rt><rp>)</rp></ruby>が発生する問題です。',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">ドーナツ化現象</span>：都心の地価高騰 → 郊外に人口が移動',
    },
    {
      type: 'quiz',
      question:
        '札幌・仙台・広島・福岡のように、地方全体の行政や経済の中心となる都市の呼び名は？',
      options: [
        { letter: 'A', text: '地方中枢都市', correct: true },
        { letter: 'B', text: 'ベッドタウン', correct: false },
        { letter: 'C', text: 'ニュータウン', correct: false },
        { letter: 'D', text: '衛星都市', correct: false },
      ],
      explanation:
        '<strong>正解はA</strong>です。<ruby>地方中枢都市<rp>(</rp><rt>ちほうちゅうすうとし</rt><rp>)</rp></ruby>は各地方の中心となる都市で、<ruby>札幌<rp>(</rp><rt>さっぽろ</rt><rp>)</rp></ruby>・<ruby>仙台<rp>(</rp><rt>せんだい</rt><rp>)</rp></ruby>・<ruby>広島<rp>(</rp><rt>ひろしま</rt><rp>)</rp></ruby>・<ruby>福岡<rp>(</rp><rt>ふくおか</rt><rp>)</rp></ruby>が代表的です。',
    },
    {
      type: 'comparison',
      title: '人口ピラミッドの読み方',
      rows: [
        ['下の部分', '子どもの世代。細いほど子どもの割合が小さい'],
        ['上の部分', '高齢の世代。幅が広いほど高齢者の割合が大きい'],
      ],
    },
    {
      type: 'comparison',
      title: '人口分布の偏り',
      rows: [
        ['過密地域', '交通渋滞や住宅不足が起こりやすい'],
        ['過疎地域', '商店や公共交通の維持が難しくなる'],
      ],
    },
    {
      type: 'date',
      text: '過疎化と少子高齢化',
    },
    {
      type: 'narrator',
      text: '都市に人口が集中する一方で、<ruby>農村<rp>(</rp><rt>のうそん</rt><rp>)</rp></ruby>や<ruby>山間部<rp>(</rp><rt>さんかんぶ</rt><rp>)</rp></ruby>では深刻な問題が起きています。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '過密の反対に、人が少なくなる地域もあるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'そうなんだ。農村や<ruby>山間部<rp>(</rp><rt>さんかんぶ</rt><rp>)</rp></ruby>・<ruby>離島<rp>(</rp><rt>りとう</rt><rp>)</rp></ruby>では<strong><span class="keyword"><ruby>過疎<rp>(</rp><rt>かそ</rt><rp>)</rp></ruby>化</span></strong>が進んでいるよ。若者が<ruby>進学<rp>(</rp><rt>しんがく</rt><rp>)</rp></ruby>や<ruby>就職<rp>(</rp><rt>しゅうしょく</rt><rp>)</rp></ruby>で都市に出ていくから、残るのは<ruby>高齢者<rp>(</rp><rt>こうれいしゃ</rt><rp>)</rp></ruby>が多くなるんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '過疎化が進むと何が困るんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: '学校や<ruby>病院<rp>(</rp><rt>びょういん</rt><rp>)</rp></ruby>が<ruby>統廃合<rp>(</rp><rt>とうはいごう</rt><rp>)</rp></ruby>されたり、バスや電車が<ruby>廃止<rp>(</rp><rt>はいし</rt><rp>)</rp></ruby>されたりして、<ruby>地域社会<rp>(</rp><rt>ちいきしゃかい</rt><rp>)</rp></ruby>を維持するのが難しくなるんだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '少子高齢化もよく聞きますが、どういうことですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword"><ruby>少子高齢化<rp>(</rp><rt>しょうしこうれいか</rt><rp>)</rp></ruby></span></strong>は、<ruby>出生率<rp>(</rp><rt>しゅっしょうりつ</rt><rp>)</rp></ruby>が下がって子どもが減り、<ruby>平均寿命<rp>(</rp><rt>へいきんじゅみょう</rt><rp>)</rp></ruby>が延びて高齢者が増えることだよ。<strong><span class="keyword"><ruby>人口<rp>(</rp><rt>じんこう</rt><rp>)</rp></ruby>ピラミッド</span></strong>を見ると、昔のピラミッド型から今は<strong><span class="keyword">つぼ型</span></strong>に変わっているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'つぼ型！上が広くて下が狭い形ですね。労働する人が減ると大変だ…',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'そうだね。<ruby>労働力<rp>(</rp><rt>ろうどうりょく</rt><rp>)</rp></ruby>の不足や<ruby>社会保障費<rp>(</rp><rt>しゃかいほしょうひ</rt><rp>)</rp></ruby>（<ruby>年金<rp>(</rp><rt>ねんきん</rt><rp>)</rp></ruby>・<ruby>医療費<rp>(</rp><rt>いりょうひ</rt><rp>)</rp></ruby>）の増大が大きな課題になっているんだよ',
    },
    {
      type: 'summary-point',
      text: '農村・山間部・離島で<span class="keyword">過疎化</span>が進行（若者の都市への流出）',
    },
    {
      type: 'quiz',
      question: '少子高齢化が進んだ日本の人口ピラミッドの形はどれ？',
      options: [
        { letter: 'A', text: 'ピラミッド型', correct: false },
        { letter: 'B', text: 'つりがね型', correct: false },
        { letter: 'C', text: '星型', correct: false },
        { letter: 'D', text: 'つぼ型', correct: true },
      ],
      explanation:
        '<strong>正解はD</strong>です。<ruby>少子高齢化<rp>(</rp><rt>しょうしこうれいか</rt><rp>)</rp></ruby>で上が広く下が<ruby>狭<rp>(</rp><rt>せま</rt><rp>)</rp></ruby>い「つぼ型」に変化しています。',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">少子高齢化</span>：人口ピラミッドがピラミッド型 → <span class="keyword">つぼ型</span>に変化',
    },
    {
      type: 'quiz',
      question: '都心部の人口が減少し郊外に人口が移る現象を何というか？',
      options: [
        { letter: 'A', text: '過疎化', correct: false },
        { letter: 'B', text: '少子化', correct: false },
        { letter: 'C', text: 'ドーナツ化現象', correct: true },
        { letter: 'D', text: '都心回帰', correct: false },
      ],
      explanation:
        '<strong>正解はC「ドーナツ化現象」</strong>です。<ruby>都心<rp>(</rp><rt>としん</rt><rp>)</rp></ruby>の<ruby>地価<rp>(</rp><rt>ちか</rt><rp>)</rp></ruby>が高いため<ruby>郊外<rp>(</rp><rt>こうがい</rt><rp>)</rp></ruby>に住む人が増え、都心の人口が減少する現象です。',
    },
    {
      type: 'end',
      points: [
        '<strong>三大都市圏</strong>（東京・大阪・名古屋）と<strong><ruby>地方中枢都市<rp>(</rp><rt>ちほうちゅうすうとし</rt><rp>)</rp></ruby></strong>に人口集中 → <strong><ruby>過密<rp>(</rp><rt>かみつ</rt><rp>)</rp></ruby></strong>',
        '<strong>ドーナツ化現象</strong>：<ruby>都心<rp>(</rp><rt>としん</rt><rp>)</rp></ruby>の<ruby>地価<rp>(</rp><rt>ちか</rt><rp>)</rp></ruby>高騰で<ruby>郊外<rp>(</rp><rt>こうがい</rt><rp>)</rp></ruby>に人口移動',
        '農村・<ruby>山間部<rp>(</rp><rt>さんかんぶ</rt><rp>)</rp></ruby>・<ruby>離島<rp>(</rp><rt>りとう</rt><rp>)</rp></ruby>で<strong><ruby>過疎<rp>(</rp><rt>かそ</rt><rp>)</rp></ruby>化</strong>が進行。学校・病院の<ruby>統廃合<rp>(</rp><rt>とうはいごう</rt><rp>)</rp></ruby>などの問題',
        '<strong><ruby>少子高齢化<rp>(</rp><rt>しょうしこうれいか</rt><rp>)</rp></ruby></strong>：人口ピラミッドが<strong>つぼ型</strong>に。<ruby>労働力<rp>(</rp><rt>ろうどうりょく</rt><rp>)</rp></ruby>不足・<ruby>社会保障費<rp>(</rp><rt>しゃかいほしょうひ</rt><rp>)</rp></ruby>の増大が課題',
      ],
    },
  ],
};
