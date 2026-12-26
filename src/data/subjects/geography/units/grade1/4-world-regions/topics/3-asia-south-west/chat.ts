import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const asiaSouthWestChat: HistoryChat = {
  id: 'geo1-asia-south-west',
  icon: '💻',
  title: 'アジア州(3) 南アジア・西アジア',
  subtitle: '〜中1地理〜 インド・ICT産業・ヒンドゥー教・OPEC・レアメタル',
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
      text: '南アジアと西アジア・中央アジア',
    },
    {
      type: 'narrator',
      text: '最後に、<ruby>南<rp>(</rp><rt>みなみ</rt><rp>)</rp></ruby>アジアの大国インドと、<ruby>石油<rp>(</rp><rt>せきゆ</rt><rp>)</rp></ruby>で知られる<ruby>西<rp>(</rp><rt>にし</rt><rp>)</rp></ruby>アジア・<ruby>中央<rp>(</rp><rt>ちゅうおう</rt><rp>)</rp></ruby>アジアを見てみましょう。',
    },
    {
      type: 'narrator',
      text: '<strong>資料を読むポイント</strong><br/>南アジアの農業と西アジアの資源に注目して、産業の違いを整理しよう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'インドは世界最大級の人口を持ち、今も<ruby>急増<rp>(</rp><rt>きゅうぞう</rt><rp>)</rp></ruby>が続いているよ。近年は<strong><span class="keyword">ICT（<ruby>情報通信技術<rp>(</rp><rt>じょうほうつうしんぎじゅつ</rt><rp>)</rp></ruby>）<ruby>産業<rp>(</rp><rt>さんぎょう</rt><rp>)</rp></ruby></span></strong>が急成長していて、バンガロールなどがIT産業の中心地になっているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'インドがIT大国になっているんですね！でも課題もありますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: '<strong><ruby>貧富<rp>(</rp><rt>ひんぷ</rt><rp>)</rp></ruby>の<ruby>格差<rp>(</rp><rt>かくさ</rt><rp>)</rp></ruby></strong>が深刻なんだ。急速に成長する都市部と、まだ<ruby>貧<rp>(</rp><rt>まず</rt><rp>)</rp></ruby>しい<ruby>農村<rp>(</rp><rt>のうそん</rt><rp>)</rp></ruby>部の差が大きいんだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '西アジアはどんな地域ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '西アジア・中央アジアは<strong><span class="keyword">イスラーム</span></strong>の文化圏だよ。モスクでの<ruby>礼拝<rp>(</rp><rt>れいはい</rt><rp>)</rp></ruby>や<ruby>断食<rp>(</rp><rt>だんじき</rt><rp>)</rp></ruby>（ラマダン）が生活の一部になっているんだ',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: 'ペルシャ<ruby>湾岸<rp>(</rp><rt>わんがん</rt><rp>)</rp></ruby>には<strong><ruby>石油<rp>(</rp><rt>せきゆ</rt><rp>)</rp></ruby></strong>や<strong><ruby>天然<rp>(</rp><rt>てんねん</rt><rp>)</rp></ruby>ガス</strong>がたくさん<ruby>産出<rp>(</rp><rt>さんしゅつ</rt><rp>)</rp></ruby>されるよ。<ruby>産油国<rp>(</rp><rt>さんゆこく</rt><rp>)</rp></ruby>は<strong><span class="keyword">OPEC（<ruby>石油輸出国機構<rp>(</rp><rt>せきゆゆしゅつこくきこう</rt><rp>)</rp></ruby>）</span></strong>を結成して、石油の<ruby>生産量<rp>(</rp><rt>せいさんりょう</rt><rp>)</rp></ruby>や<ruby>価格<rp>(</rp><rt>かかく</rt><rp>)</rp></ruby>に大きな影響力を持っているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'アジア州は地域ごとに全然違う特徴があるんですね！よく分かりました！',
    },
    {
      type: 'image',
      src: '/images/geography/grade1/world-regions/south-west-asia-resources.png',
      alt: '南アジア・西アジアの資源と産業',
      caption: 'インドのICT産業、西アジアの石油資源（OPEC）',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">インド</span>：人口急増・ICT産業の発展。課題は貧富の格差',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">西アジア・中央アジア</span>：イスラーム文化圏。石油・天然ガス。<span class="keyword">OPEC</span>',
    },
    {
      type: 'quiz',
      question: 'インドで急成長しているICT産業の中心都市は？',
      options: [
        { letter: 'A', text: 'ムンバイ', correct: false },
        { letter: 'B', text: 'バンガロール', correct: true },
        { letter: 'C', text: 'デリー', correct: false },
        { letter: 'D', text: 'コルカタ', correct: false },
      ],
      explanation:
        '<strong>正解はB</strong>です。バンガロールはインドのICT（<ruby>情報通信技術<rp>(</rp><rt>じょうほうつうしんぎじゅつ</rt><rp>)</rp></ruby>）産業の中心地です。',
    },
    {
      type: 'date',
      text: '南アジアのヒンドゥー教とガンジス川',
    },
    {
      type: 'narrator',
      text: '南アジアの<ruby>宗教<rp>(</rp><rt>しゅうきょう</rt><rp>)</rp></ruby>と<ruby>自然<rp>(</rp><rt>しぜん</rt><rp>)</rp></ruby>のつながりを見てみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '南アジアで最も広く<ruby>信仰<rp>(</rp><rt>しんこう</rt><rp>)</rp></ruby>されているのが<strong><span class="keyword">ヒンドゥー<ruby>教<rp>(</rp><rt>きょう</rt><rp>)</rp></ruby></span></strong>だよ。インドの人口の約80%が信仰していて、<ruby>牛<rp>(</rp><rt>うし</rt><rp>)</rp></ruby>を<ruby>神聖<rp>(</rp><rt>しんせい</rt><rp>)</rp></ruby>な動物としているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'だからインドでは牛を食べないんですね！ガンジス川との<ruby>関係<rp>(</rp><rt>かんけい</rt><rp>)</rp></ruby>はどうですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<strong><span class="keyword">ガンジス川</span></strong>はヒンドゥー教徒にとって<ruby>聖<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>なる川なんだ。川で<strong><ruby>沐浴<rp>(</rp><rt>もくよく</rt><rp>)</rp></ruby></strong>（身を<ruby>清<rp>(</rp><rt>きよ</rt><rp>)</rp></ruby>めること）をすると<ruby>罪<rp>(</rp><rt>つみ</rt><rp>)</rp></ruby>が清められると信じられているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'ガンジス川は<ruby>降水量<rp>(</rp><rt>こうすいりょう</rt><rp>)</rp></ruby>に違いがあると聞いたんですが…',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'いい質問だね。ガンジス川の<ruby>上流域<rp>(</rp><rt>じょうりゅういき</rt><rp>)</rp></ruby>は内陸で季節風の<ruby>水分<rp>(</rp><rt>すいぶん</rt><rp>)</rp></ruby>が届きにくいから降水量が少ないけど、海に近い<ruby>下流域<rp>(</rp><rt>かりゅういき</rt><rp>)</rp></ruby>は季節風の影響で降水量が多いんだよ',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'インドの<strong>バンガロール</strong>ではICT産業が急成長しているけど、<ruby>貧富<rp>(</rp><rt>ひんぷ</rt><rp>)</rp></ruby>の格差も<ruby>依然<rp>(</rp><rt>いぜん</rt><rp>)</rp></ruby>として大きな課題なんだ。<strong><ruby>再生可能<rp>(</rp><rt>さいせいかのう</rt><rp>)</rp></ruby>エネルギー</strong>の<ruby>導入<rp>(</rp><rt>どうにゅう</rt><rp>)</rp></ruby>も急速に進めているよ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">ヒンドゥー教</span>：ガンジス川で沐浴。インドはICT産業と再生可能エネルギーが急成長',
    },
    {
      type: 'quiz',
      question: 'ヒンドゥー教徒が聖なる川として沐浴する川は？',
      options: [
        { letter: 'A', text: 'ガンジス川', correct: true },
        { letter: 'B', text: 'メコン川', correct: false },
        { letter: 'C', text: 'インダス川', correct: false },
        { letter: 'D', text: '黄河', correct: false },
      ],
      explanation:
        '<strong>正解はA</strong>です。<ruby>ガンジス川<rp>(</rp><rt>がんじすがわ</rt><rp>)</rp></ruby>はヒンドゥー<ruby>教徒<rp>(</rp><rt>きょうと</rt><rp>)</rp></ruby>にとって<ruby>聖<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>なる川で、<ruby>沐浴<rp>(</rp><rt>もくよく</rt><rp>)</rp></ruby>が行われます。',
    },
    {
      type: 'date',
      text: '西アジアの資源と未来',
    },
    {
      type: 'narrator',
      text: '西アジア・中央アジアの<ruby>資源<rp>(</rp><rt>しげん</rt><rp>)</rp></ruby>と、石油<ruby>依存<rp>(</rp><rt>いぞん</rt><rp>)</rp></ruby>からの<ruby>脱却<rp>(</rp><rt>だっきゃく</rt><rp>)</rp></ruby>の動きを見てみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '西アジアではイスラム教の聖典である<strong><span class="keyword">コーラン</span></strong>の教えが生活の基本だよ。それに加えて、この地域には石油以外にも<strong><span class="keyword">レアメタル</span></strong>（<ruby>希少金属<rp>(</rp><rt>きしょうきんぞく</rt><rp>)</rp></ruby>）が<ruby>産出<rp>(</rp><rt>さんしゅつ</rt><rp>)</rp></ruby>されるんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'レアメタルってどんなものに使われるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: 'スマートフォンや電気自動車、<ruby>太陽光<rp>(</rp><rt>たいようこう</rt><rp>)</rp></ruby>パネルなどに<ruby>欠<rp>(</rp><rt>か</rt><rp>)</rp></ruby>かせない材料だよ。<ruby>産出量<rp>(</rp><rt>さんしゅつりょう</rt><rp>)</rp></ruby>が限られるから、とても重要な資源なんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '石油だけに<ruby>頼<rp>(</rp><rt>たよ</rt><rp>)</rp></ruby>っていて大丈夫なんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'いい<ruby>着眼点<rp>(</rp><rt>ちゃくがんてん</rt><rp>)</rp></ruby>だね。石油は<ruby>限<rp>(</rp><rt>かぎ</rt><rp>)</rp></ruby>りある資源だから、<ruby>産油国<rp>(</rp><rt>さんゆこく</rt><rp>)</rp></ruby>は<strong>産業の<ruby>多角化<rp>(</rp><rt>たかくか</rt><rp>)</rp></ruby></strong>を進めているよ。<strong>ドバイ</strong>では<strong><ruby>人工知能<rp>(</rp><rt>じんこうちのう</rt><rp>)</rp></ruby>（AI）</strong>の活用や<ruby>観光業<rp>(</rp><rt>かんこうぎょう</rt><rp>)</rp></ruby>の発展に力を入れているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '石油に頼るだけでなく、未来を見<ruby>据<rp>(</rp><rt>す</rt><rp>)</rp></ruby>えた取り組みをしているんですね！',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">レアメタル</span>：電子機器に不可欠な希少金属。<span class="keyword">ドバイ</span>：AI・観光で産業の多角化',
    },
    {
      type: 'comparison',
      title: '石油に関する組織',
      rows: [
        ['OPEC', '石油輸出国機構'],
        ['産油国の課題', '石油に頼りすぎない産業を育てる'],
      ],
    },
    {
      type: 'quiz',
      question: 'スマートフォンや電気自動車に欠かせない希少金属を何という？',
      options: [
        { letter: 'A', text: '鉄鉱石', correct: false },
        { letter: 'B', text: '石炭', correct: false },
        { letter: 'C', text: 'ボーキサイト', correct: false },
        { letter: 'D', text: 'レアメタル', correct: true },
      ],
      explanation:
        '<strong>正解はD</strong>です。レアメタル（<ruby>希少金属<rp>(</rp><rt>きしょうきんぞく</rt><rp>)</rp></ruby>）はスマートフォンや電気自動車などに<ruby>欠<rp>(</rp><rt>か</rt><rp>)</rp></ruby>かせない材料です。',
    },
    {
      type: 'end',
      points: [
        '<strong>インド</strong>：<ruby>人口急増<rp>(</rp><rt>じんこうきゅうぞう</rt><rp>)</rp></ruby>・ICT産業の発展。<ruby>貧富<rp>(</rp><rt>ひんぷ</rt><rp>)</rp></ruby>の格差が課題',
        '<strong><ruby>ヒンドゥー教<rp>(</rp><rt>ひんどぅーきょう</rt><rp>)</rp></ruby></strong>：ガンジス川で<ruby>沐浴<rp>(</rp><rt>もくよく</rt><rp>)</rp></ruby>。<strong>再生可能エネルギー</strong>の導入も進む',
        '<strong>西アジア</strong>：イスラーム・<strong>OPEC</strong>・レアメタル。<strong>ドバイ</strong>では産業の<ruby>多角化<rp>(</rp><rt>たかくか</rt><rp>)</rp></ruby>',
      ],
    },
  ],
};
