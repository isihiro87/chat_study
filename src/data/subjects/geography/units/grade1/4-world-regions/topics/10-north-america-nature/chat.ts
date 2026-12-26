import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const northAmericaNatureChat: HistoryChat = {
  id: 'geo1-north-america-nature',
  icon: '🏔️',
  title: '北アメリカ州(1) 自然・農業',
  subtitle: '〜中1地理〜 ロッキー山脈・適地適作・アグリビジネス',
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
      text: '自然環境と多文化社会',
    },
    {
      type: 'narrator',
      text: '<strong>資料を読むポイント</strong><br/>山脈の東側をたどり、小麦ととうもろこしの栽培地域を比べよう。',
    },
    {
      type: 'narrator',
      text: '<ruby>北<rp>(</rp><rt>きた</rt><rp>)</rp></ruby>アメリカ<ruby>州<rp>(</rp><rt>しゅう</rt><rp>)</rp></ruby>は、雄大な自然と<strong>多様な文化</strong>が共存する地域です。まずは自然環境と人々の多様性を見てみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '北アメリカの西部には、南北に<strong><span class="keyword">ロッキー<ruby>山脈<rp>(</rp><rt>さんみゃく</rt><rp>)</rp></ruby></span></strong>がそびえ、中央部には<strong><span class="keyword">グレートプレーンズ（<ruby>大平原<rp>(</rp><rt>だいへいげん</rt><rp>)</rp></ruby>）</span></strong>が広がっているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'ロッキー山脈って、すごく大きいんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '全長4,800km以上もあるんだ！そして中央のグレートプレーンズは、見渡す限りの<ruby>平原<rp>(</rp><rt>へいげん</rt><rp>)</rp></ruby>が広がっていて、農業の大拠点になっているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '北アメリカにはどんな人々が住んでいるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'とても多様だよ。<strong><span class="keyword">ヨーロッパ系</span></strong>・<strong><span class="keyword">アフリカ系</span></strong>・<strong><span class="keyword">アジア系</span></strong>・<strong><span class="keyword">ヒスパニック</span></strong>など、世界中から集まった人々が暮らしているんだ',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'そしてアメリカ・カナダ・メキシコの3か国は<strong><span class="keyword">USMCA（<ruby>米国<rp>(</rp><rt>べいこく</rt><rp>)</rp></ruby>・メキシコ・カナダ<ruby>協定<rp>(</rp><rt>きょうてい</rt><rp>)</rp></ruby>）</span></strong>を結んで、<ruby>経済<rp>(</rp><rt>けいざい</rt><rp>)</rp></ruby>的な結びつきを強めているよ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">ロッキー山脈</span>・<span class="keyword">グレートプレーンズ</span>の雄大な自然。<span class="keyword">多文化社会</span>と<span class="keyword">USMCA</span>',
    },
    {
      type: 'quiz',
      question: 'アメリカ・カナダ・メキシコの3か国が結んだ経済協定は？',
      options: [
        { letter: 'A', text: 'USMCA', correct: true },
        { letter: 'B', text: 'EU', correct: false },
        { letter: 'C', text: 'APEC', correct: false },
        { letter: 'D', text: 'ASEAN', correct: false },
      ],
      explanation:
        '<strong>正解はA</strong>です。USMCA（<ruby>米国<rp>(</rp><rt>べいこく</rt><rp>)</rp></ruby>・メキシコ・カナダ<ruby>協定<rp>(</rp><rt>きょうてい</rt><rp>)</rp></ruby>）は3か国の経済的な結びつきを強めています。',
    },
    {
      type: 'date',
      text: 'ミシシッピ川・五大湖と気候',
    },
    {
      type: 'narrator',
      text: '北アメリカには雄大な<ruby>河川<rp>(</rp><rt>かせん</rt><rp>)</rp></ruby>や<ruby>湖<rp>(</rp><rt>みずうみ</rt><rp>)</rp></ruby>があります。そして<ruby>気候<rp>(</rp><rt>きこう</rt><rp>)</rp></ruby>にも大きな特徴があります。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'ロッキー山脈やグレートプレーンズ以外にも、大きな自然はありますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: 'もちろん！大陸の中央を南北に流れる<strong><span class="keyword">ミシシッピ<ruby>川<rp>(</rp><rt>がわ</rt><rp>)</rp></ruby></span></strong>は、北アメリカ最大級の<ruby>河川<rp>(</rp><rt>かせん</rt><rp>)</rp></ruby>だよ。多くの<ruby>支流<rp>(</rp><rt>しりゅう</rt><rp>)</rp></ruby>を集めて<ruby>メキシコ<ruby>湾<rp>(</rp><rt>わん</rt><rp>)</rp></ruby></ruby>に注いでいるんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'すごく長い川なんですね！あと、五大湖って聞いたことがあります',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword"><ruby>五大湖<rp>(</rp><rt>ごだいこ</rt><rp>)</rp></ruby></span></strong>はアメリカとカナダの<ruby>国境<rp>(</rp><rt>こっきょう</rt><rp>)</rp></ruby>付近にある5つの巨大な湖だよ。世界最大の<ruby>淡水湖群<rp>(</rp><rt>たんすいこぐん</rt><rp>)</rp></ruby>で、かつてはこの周辺で<ruby>重工業<rp>(</rp><rt>じゅうこうぎょう</rt><rp>)</rp></ruby>が栄えたんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '北アメリカでは台風みたいな災害はあるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: 'カリブ海では<strong><span class="keyword">ハリケーン</span></strong>という<ruby>熱帯低気圧<rp>(</rp><rt>ねったいていきあつ</rt><rp>)</rp></ruby>が発生するよ。日本の<ruby>台風<rp>(</rp><rt>たいふう</rt><rp>)</rp></ruby>と同じしくみだけど、発生する海域が違うんだ。アメリカ南部に大きな<ruby>被害<rp>(</rp><rt>ひがい</rt><rp>)</rp></ruby>をもたらすことがあるよ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">ミシシッピ川</span>は大陸最大級の河川。<span class="keyword">五大湖</span>は世界最大の淡水湖群。<span class="keyword">ハリケーン</span>がカリブ海で発生',
    },
    {
      type: 'quiz',
      question: 'アメリカとカナダの国境付近にある世界最大の淡水湖群は？',
      options: [
        { letter: 'A', text: 'カスピ海', correct: false },
        { letter: 'B', text: 'ビクトリア湖', correct: false },
        { letter: 'C', text: 'バイカル湖', correct: false },
        { letter: 'D', text: '五大湖', correct: true },
      ],
      explanation:
        '<strong>正解はD</strong>です。<ruby>五大湖<rp>(</rp><rt>ごだいこ</rt><rp>)</rp></ruby>はアメリカとカナダの<ruby>国境<rp>(</rp><rt>こっきょう</rt><rp>)</rp></ruby>付近にある世界最大の<ruby>淡水湖群<rp>(</rp><rt>たんすいこぐん</rt><rp>)</rp></ruby>です。',
    },
    {
      type: 'date',
      text: '適地適作と大規模農業',
    },
    {
      type: 'narrator',
      text: 'アメリカの<ruby>農業<rp>(</rp><rt>のうぎょう</rt><rp>)</rp></ruby>は、広大な国土を活かした<strong><ruby>大規模<rp>(</rp><rt>だいきぼ</rt><rp>)</rp></ruby>農業</strong>が特徴です。「<ruby>適地適作<rp>(</rp><rt>てきちてきさく</rt><rp>)</rp></ruby>」のしくみを見てみましょう。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '「適地適作」って何ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword"><ruby>適地適作<rp>(</rp><rt>てきちてきさく</rt><rp>)</rp></ruby></span></strong>とは、その土地の<ruby>気候<rp>(</rp><rt>きこう</rt><rp>)</rp></ruby>や<ruby>土壌<rp>(</rp><rt>どじょう</rt><rp>)</rp></ruby>に最も適した作物を栽培する方法だよ。中央部では<ruby>小麦<rp>(</rp><rt>こむぎ</rt><rp>)</rp></ruby>やとうもろこし、南部では<ruby>綿花<rp>(</rp><rt>めんか</rt><rp>)</rp></ruby>というように、地域ごとに違う作物を育てるんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'その土地に合ったものを作るんですね！でも、あんなに広い土地をどうやって管理するんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: 'いい質問！<strong><span class="keyword">センターピボット</span></strong>という<ruby>円形<rp>(</rp><rt>えんけい</rt><rp>)</rp></ruby>の自動かんがい装置を使って、広大な農地に効率よく水をまいているんだ。上空から見ると、緑の円がたくさん並んで見えるよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '作った穀物はどうやって売るんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'カーギルなどの<strong><span class="keyword"><ruby>穀物<rp>(</rp><rt>こくもつ</rt><rp>)</rp></ruby>メジャー</span></strong>とよばれる<ruby>巨大<rp>(</rp><rt>きょだい</rt><rp>)</rp></ruby>企業が、生産から<ruby>流通<rp>(</rp><rt>りゅうつう</rt><rp>)</rp></ruby>・<ruby>輸出<rp>(</rp><rt>ゆしゅつ</rt><rp>)</rp></ruby>までを一貫して行う<strong><span class="keyword">アグリビジネス</span></strong>が発展しているんだよ',
    },
    {
      type: 'image',
      src: '/images/geography/grade1/world-regions/north-america-agriculture-map.png',
      alt: '北アメリカの適地適作',
      caption: '小麦地帯・とうもろこし地帯・綿花地帯・酪農地帯の分布',
    },
    {
      type: 'comparison',
      title: 'アメリカの適地適作',
      rows: [
        ['中央部の比較的乾燥した地域', '小麦'],
        ['中央部の湿潤な地域', 'とうもろこし・大豆'],
        ['西部の乾燥地域', '放牧・かんがい農業'],
      ],
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">適地適作</span>で地域に合った農業。<span class="keyword">センターピボット</span>と<span class="keyword">アグリビジネス</span>（穀物メジャー）',
    },
    {
      type: 'quiz',
      question:
        '穀物の生産から流通・輸出までを一貫して行う巨大企業のビジネスを何という？',
      options: [
        { letter: 'A', text: 'フェアトレード', correct: false },
        { letter: 'B', text: 'モノカルチャー', correct: false },
        { letter: 'C', text: 'アグリビジネス', correct: true },
        { letter: 'D', text: 'プランテーション', correct: false },
      ],
      explanation:
        '<strong>正解はC</strong>です。アグリビジネスは<ruby>穀物<rp>(</rp><rt>こくもつ</rt><rp>)</rp></ruby>メジャーとよばれる巨大企業が生産から<ruby>流通<rp>(</rp><rt>りゅうつう</rt><rp>)</rp></ruby>・<ruby>輸出<rp>(</rp><rt>ゆしゅつ</rt><rp>)</rp></ruby>まで行うビジネスです。',
    },
    {
      type: 'date',
      text: 'フィードロットとバイオテクノロジー',
    },
    {
      type: 'narrator',
      text: 'アメリカの<ruby>農業<rp>(</rp><rt>のうぎょう</rt><rp>)</rp></ruby>では、<ruby>畜産<rp>(</rp><rt>ちくさん</rt><rp>)</rp></ruby>や<ruby>品種改良<rp>(</rp><rt>ひんしゅかいりょう</rt><rp>)</rp></ruby>でも先進的な方法が使われています。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'アメリカの<ruby>牛肉<rp>(</rp><rt>ぎゅうにく</rt><rp>)</rp></ruby>はどうやって生産しているんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword">フィードロット</span></strong>という<ruby>施設<rp>(</rp><rt>しせつ</rt><rp>)</rp></ruby>で、<ruby>肉牛<rp>(</rp><rt>にくぎゅう</rt><rp>)</rp></ruby>を<ruby>柵<rp>(</rp><rt>さく</rt><rp>)</rp></ruby>のある<ruby>区画<rp>(</rp><rt>くかく</rt><rp>)</rp></ruby>に集めて大量の<ruby>穀物飼料<rp>(</rp><rt>こくもつしりょう</rt><rp>)</rp></ruby>を与え、効率よく<ruby>肥育<rp>(</rp><rt>ひいく</rt><rp>)</rp></ruby>するんだ。大量の牛肉を安定して生産できるよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '放牧じゃなくて、<ruby>区画<rp>(</rp><rt>くかく</rt><rp>)</rp></ruby>で育てるんですね！すごく効率的だ',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: 'さらに<strong><span class="keyword">バイオテクノロジー</span></strong>も<ruby>農業<rp>(</rp><rt>のうぎょう</rt><rp>)</rp></ruby>に活用されているよ。<ruby>遺伝子<rp>(</rp><rt>いでんし</rt><rp>)</rp></ruby>の技術で害虫に強い品種や、<ruby>収穫量<rp>(</rp><rt>しゅうかくりょう</rt><rp>)</rp></ruby>の多い品種が開発されているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '科学の力で農業がどんどん進化しているんですね',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">フィードロット</span>で効率的に肉牛を肥育。<span class="keyword">バイオテクノロジー</span>で品種改良も進む',
    },
    {
      type: 'quiz',
      question:
        'アメリカの農業で、気候や土壌に合わせて作物を栽培する方法を何という？',
      options: [
        { letter: 'A', text: '二毛作', correct: false },
        { letter: 'B', text: '適地適作', correct: true },
        { letter: 'C', text: '焼畑農業', correct: false },
        { letter: 'D', text: '混合農業', correct: false },
      ],
      explanation:
        '<strong>正解はB「<ruby>適地適作<rp>(</rp><rt>てきちてきさく</rt><rp>)</rp></ruby>」</strong>です。その土地の<ruby>気候<rp>(</rp><rt>きこう</rt><rp>)</rp></ruby>や<ruby>土壌<rp>(</rp><rt>どじょう</rt><rp>)</rp></ruby>に最も適した作物を栽培する方法で、アメリカ農業の大きな特徴です。',
    },
    {
      type: 'end',
      points: [
        '自然：<strong>ロッキー<ruby>山脈<rp>(</rp><rt>さんみゃく</rt><rp>)</rp></ruby></strong>・<strong>ミシシッピ<ruby>川<rp>(</rp><rt>がわ</rt><rp>)</rp></ruby></strong>・<strong><ruby>五大湖<rp>(</rp><rt>ごだいこ</rt><rp>)</rp></ruby></strong>。<strong>ハリケーン</strong>がカリブ海で発生',
        '農業：<strong><ruby>適地適作<rp>(</rp><rt>てきちてきさく</rt><rp>)</rp></ruby></strong>・<strong>センターピボット</strong>・<strong>アグリビジネス</strong>。<strong>フィードロット</strong>・<strong>バイオテクノロジー</strong>',
        '多文化：ヨーロッパ系・アフリカ系・アジア系・<strong>ヒスパニック</strong>。<strong>USMCA</strong>で3か国が経済連携',
      ],
    },
  ],
};
