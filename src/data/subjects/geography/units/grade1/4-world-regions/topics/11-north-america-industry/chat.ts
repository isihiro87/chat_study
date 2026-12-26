import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const northAmericaIndustryChat: HistoryChat = {
  id: 'geo1-north-america-industry',
  icon: '🗽',
  title: '北アメリカ州(2) 工業・生活文化',
  subtitle: '〜中1地理〜 ラストベルト・シリコンバレー・ヒスパニック',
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
      text: '工業の変化とICT産業',
    },
    {
      type: 'narrator',
      text: '<strong>資料を読むポイント</strong><br/>五大湖周辺と西海岸では、発達した工業にどんな違いがあるかな？',
    },
    {
      type: 'narrator',
      text: 'アメリカの<ruby>工業<rp>(</rp><rt>こうぎょう</rt><rp>)</rp></ruby>は、<ruby>五大湖<rp>(</rp><rt>ごだいこ</rt><rp>)</rp></ruby>周辺の<ruby>重工業<rp>(</rp><rt>じゅうこうぎょう</rt><rp>)</rp></ruby>から、<ruby>先端<rp>(</rp><rt>せんたん</rt><rp>)</rp></ruby>技術産業へと大きく変化しました。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'かつてアメリカの工業の中心は<ruby>五大湖<rp>(</rp><rt>ごだいこ</rt><rp>)</rp></ruby>周辺だったんだ。デトロイトの<ruby>自動車<rp>(</rp><rt>じどうしゃ</rt><rp>)</rp></ruby>工業やピッツバーグの<ruby>鉄鋼業<rp>(</rp><rt>てっこうぎょう</rt><rp>)</rp></ruby>が栄えていたよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '今はどうなっているんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: '日本やドイツとの<ruby>競争<rp>(</rp><rt>きょうそう</rt><rp>)</rp></ruby>に負けて<ruby>衰退<rp>(</rp><rt>すいたい</rt><rp>)</rp></ruby>してしまったんだ。この地域は<strong><span class="keyword">ラストベルト（さびた<ruby>工業<rp>(</rp><rt>こうぎょう</rt><rp>)</rp></ruby>地帯）</span></strong>とよばれるようになったよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '「さびた」って、そんなにひどかったんですか…。じゃあ今の工業の中心はどこですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '今は<ruby>温暖<rp>(</rp><rt>おんだん</rt><rp>)</rp></ruby>な南部や西部の<strong><span class="keyword">サンベルト</span></strong>に<ruby>先端<rp>(</rp><rt>せんたん</rt><rp>)</rp></ruby>技術産業が集まっているよ。特にカリフォルニア州の<strong><span class="keyword">シリコンバレー</span></strong>には、GoogleやAppleなどの<strong><span class="keyword">ICT（<ruby>情報通信技術<rp>(</rp><rt>じょうほうつうしんぎじゅつ</rt><rp>)</rp></ruby>）</span></strong>企業が集中しているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'ラストベルトからサンベルトへ、工業の中心が移ったんですね！',
    },
    {
      type: 'image',
      src: '/images/geography/grade1/world-regions/north-america-industry-shift.png',
      alt: '北アメリカの産業構造の変化',
      caption:
        '五大湖周辺の旧工業地帯からシリコンバレー・サンベルトへの産業移動',
    },
    {
      type: 'comparison',
      title: 'アメリカの工業地域',
      rows: [
        ['五大湖周辺', '鉄鋼業や自動車工業が発達'],
        ['シリコンバレー', '情報通信技術に関わる企業が集まる'],
      ],
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">ラストベルト</span>（五大湖周辺の衰退）→ <span class="keyword">サンベルト</span>・<span class="keyword">シリコンバレー</span>（ICT産業）へ移行',
    },
    {
      type: 'quiz',
      question: 'ICT企業が集中するカリフォルニア州の地域は？',
      options: [
        { letter: 'A', text: 'シリコンバレー', correct: true },
        { letter: 'B', text: 'ラストベルト', correct: false },
        { letter: 'C', text: 'ウォール街', correct: false },
        { letter: 'D', text: 'サンベルト', correct: false },
      ],
      explanation:
        '<strong>正解はA</strong>です。シリコンバレーにはGoogleやAppleなどのICT企業が集中しています。',
    },
    {
      type: 'date',
      text: '生活文化と移民',
    },
    {
      type: 'narrator',
      text: 'アメリカの<ruby>生活<rp>(</rp><rt>せいかつ</rt><rp>)</rp></ruby>文化と<ruby>移民<rp>(</rp><rt>いみん</rt><rp>)</rp></ruby>について見てみましょう。<strong><ruby>自動車<rp>(</rp><rt>じどうしゃ</rt><rp>)</rp></ruby>社会</strong>と<strong><ruby>大量<rp>(</rp><rt>たいりょう</rt><rp>)</rp></ruby>消費</strong>の文化が特徴的です。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'アメリカは「車の国」ともいわれるんだ。広大な<ruby>国土<rp>(</rp><rt>こくど</rt><rp>)</rp></ruby>を移動するために、<strong><span class="keyword"><ruby>自動車<rp>(</rp><rt>じどうしゃ</rt><rp>)</rp></ruby>社会</span></strong>が発達して、車がないと生活できない地域も多いんだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '日本とは全然違いますね！電車じゃなくて車が中心なんだ',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'そうなんだ。そして<strong><span class="keyword"><ruby>大量生産<rp>(</rp><rt>たいりょうせいさん</rt><rp>)</rp></ruby>・<ruby>大量消費<rp>(</rp><rt>たいりょうしょうひ</rt><rp>)</rp></ruby></span></strong>の生活様式が発達して、大型ショッピングセンターやファストフード文化が世界中に広まったんだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '最近はヒスパニックの人が増えていると聞きましたが、どんな人たちですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword">ヒスパニック</span></strong>は<ruby>中南米<rp>(</rp><rt>ちゅうなんべい</rt><rp>)</rp></ruby>出身のスペイン語を話す人々だよ。<ruby>農業<rp>(</rp><rt>のうぎょう</rt><rp>)</rp></ruby>や<ruby>建設業<rp>(</rp><rt>けんせつぎょう</rt><rp>)</rp></ruby>などで重要な<ruby>労働力<rp>(</rp><rt>ろうどうりょく</rt><rp>)</rp></ruby>になっていて、アメリカの社会や文化に大きな<ruby>影響<rp>(</rp><rt>えいきょう</rt><rp>)</rp></ruby>を与えているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'アメリカは本当にいろいろな人が集まって成り立っている国なんですね！',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">自動車社会</span>と<span class="keyword">大量生産・大量消費</span>の文化。<span class="keyword">ヒスパニック</span>移民が重要な労働力',
    },
    {
      type: 'quiz',
      question: '中南米出身のスペイン語を話す人々を何という？',
      options: [
        { letter: 'A', text: 'アボリジニ', correct: false },
        { letter: 'B', text: 'マオリ', correct: false },
        { letter: 'C', text: 'イヌイット', correct: false },
        { letter: 'D', text: 'ヒスパニック', correct: true },
      ],
      explanation:
        '<strong>正解はD</strong>です。ヒスパニックは<ruby>中南米<rp>(</rp><rt>ちゅうなんべい</rt><rp>)</rp></ruby>出身のスペイン語を話す人々で、アメリカの重要な<ruby>労働力<rp>(</rp><rt>ろうどうりょく</rt><rp>)</rp></ruby>になっています。',
    },
    {
      type: 'date',
      text: 'ニューヨークとウォール街',
    },
    {
      type: 'narrator',
      text: 'アメリカには世界的に重要な<ruby>都市<rp>(</rp><rt>とし</rt><rp>)</rp></ruby>があります。特に<ruby>経済<rp>(</rp><rt>けいざい</rt><rp>)</rp></ruby>と<ruby>政治<rp>(</rp><rt>せいじ</rt><rp>)</rp></ruby>の中心である<strong>ニューヨーク</strong>を見てみましょう。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'ニューヨークってよく聞きますが、どんなところですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<strong><span class="keyword">ニューヨーク</span></strong>は世界最大級の都市で、<strong><span class="keyword"><ruby>国連<rp>(</rp><rt>こくれん</rt><rp>)</rp></ruby>（<ruby>国際連合<rp>(</rp><rt>こくさいれんごう</rt><rp>)</rp></ruby>）</span></strong>の本部が置かれている<ruby>国際的<rp>(</rp><rt>こくさいてき</rt><rp>)</rp></ruby>に重要な都市だよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '国連の本部があるんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'そしてニューヨークの<strong><span class="keyword">ウォール<ruby>街<rp>(</rp><rt>がい</rt><rp>)</rp></ruby></span></strong>には、世界最大規模の<ruby>証券取引所<rp>(</rp><rt>しょうけんとりひきじょ</rt><rp>)</rp></ruby>があるんだ。世界中の<ruby>金融<rp>(</rp><rt>きんゆう</rt><rp>)</rp></ruby>取引の中心地で、「世界経済の<ruby>心臓<rp>(</rp><rt>しんぞう</rt><rp>)</rp></ruby>」ともよばれているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'ウォール街の動きが世界の<ruby>経済<rp>(</rp><rt>けいざい</rt><rp>)</rp></ruby>に影響するんですね。すごい場所だ！',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">ニューヨーク</span>に<span class="keyword">国連</span>本部。<span class="keyword">ウォール街</span>は世界の金融の中心',
    },
    {
      type: 'quiz',
      question: 'ニューヨークに本部が置かれている国際機関は？',
      options: [
        { letter: 'A', text: 'ASEAN', correct: false },
        { letter: 'B', text: 'EU', correct: false },
        { letter: 'C', text: '国連（国際連合）', correct: true },
        { letter: 'D', text: 'OPEC', correct: false },
      ],
      explanation:
        '<strong>正解はC</strong>です。<ruby>国連<rp>(</rp><rt>こくれん</rt><rp>)</rp></ruby>（<ruby>国際連合<rp>(</rp><rt>こくさいれんごう</rt><rp>)</rp></ruby>）の本部はニューヨークに置かれています。',
    },
    {
      type: 'date',
      text: 'ケベック州とフランス語',
    },
    {
      type: 'narrator',
      text: '北アメリカの<ruby>言語<rp>(</rp><rt>げんご</rt><rp>)</rp></ruby>は英語が中心ですが、<ruby>歴史<rp>(</rp><rt>れきし</rt><rp>)</rp></ruby>的な背景からフランス語が使われる地域もあります。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'カナダではフランス語も使われていると聞きましたが、本当ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'そうだよ。カナダの<strong><span class="keyword">ケベック<ruby>州<rp>(</rp><rt>しゅう</rt><rp>)</rp></ruby></span></strong>ではフランス語が<ruby>公用語<rp>(</rp><rt>こうようご</rt><rp>)</rp></ruby>の一つなんだ。この地域はかつて<ruby>フランスの<ruby>植民地<rp>(</rp><rt>しょくみんち</rt><rp>)</rp></ruby></ruby>だったため、今もフランス語が受け継がれているんだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '同じカナダなのに、<ruby>地域<rp>(</rp><rt>ちいき</rt><rp>)</rp></ruby>によって言葉が違うんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'カナダ全体では英語が主流だけど、ケベック州では<ruby>看板<rp>(</rp><rt>かんばん</rt><rp>)</rp></ruby>も<ruby>標識<rp>(</rp><rt>ひょうしき</rt><rp>)</rp></ruby>もフランス語が<ruby>優先<rp>(</rp><rt>ゆうせん</rt><rp>)</rp></ruby>されているんだ。<ruby>植民地<rp>(</rp><rt>しょくみんち</rt><rp>)</rp></ruby>時代の<ruby>歴史<rp>(</rp><rt>れきし</rt><rp>)</rp></ruby>が、今の文化に受け継がれている良い例だね',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '北アメリカは、自然も人々も文化も本当に多様なんですね！',
    },
    {
      type: 'summary-point',
      text: 'カナダの<span class="keyword">ケベック州</span>ではフランス語が公用語。植民地時代の歴史が今の文化に反映',
    },
    {
      type: 'quiz',
      question: 'ニューヨークにある世界の金融取引の中心地を何という？',
      options: [
        { letter: 'A', text: 'シリコンバレー', correct: false },
        { letter: 'B', text: 'ウォール街', correct: true },
        { letter: 'C', text: 'ブロードウェイ', correct: false },
        { letter: 'D', text: 'ハリウッド', correct: false },
      ],
      explanation:
        '<strong>正解はB「ウォール<ruby>街<rp>(</rp><rt>がい</rt><rp>)</rp></ruby>」</strong>です。ニューヨーク<ruby>証券取引所<rp>(</rp><rt>しょうけんとりひきじょ</rt><rp>)</rp></ruby>があり、世界中の<ruby>金融<rp>(</rp><rt>きんゆう</rt><rp>)</rp></ruby>取引の中心地です。',
    },
    {
      type: 'end',
      points: [
        '工業：<strong>ラストベルト</strong>（<ruby>五大湖<rp>(</rp><rt>ごだいこ</rt><rp>)</rp></ruby>周辺の<ruby>衰退<rp>(</rp><rt>すいたい</rt><rp>)</rp></ruby>）→ <strong>サンベルト</strong>・<strong>シリコンバレー</strong>（ICT産業）',
        '生活：<strong><ruby>自動車<rp>(</rp><rt>じどうしゃ</rt><rp>)</rp></ruby>社会</strong>・<strong><ruby>大量生産<rp>(</rp><rt>たいりょうせいさん</rt><rp>)</rp></ruby>・<ruby>大量消費<rp>(</rp><rt>たいりょうしょうひ</rt><rp>)</rp></ruby></strong>。<strong>ヒスパニック</strong><ruby>移民<rp>(</rp><rt>いみん</rt><rp>)</rp></ruby>が重要な<ruby>労働力<rp>(</rp><rt>ろうどうりょく</rt><rp>)</rp></ruby>',
        '都市：<strong>ニューヨーク</strong>（<ruby>国連<rp>(</rp><rt>こくれん</rt><rp>)</rp></ruby>本部・<strong>ウォール<ruby>街<rp>(</rp><rt>がい</rt><rp>)</rp></ruby></strong>）。<strong>ケベック<ruby>州<rp>(</rp><rt>しゅう</rt><rp>)</rp></ruby></strong>のフランス語',
      ],
    },
  ],
};
