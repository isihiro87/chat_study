import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const oceaniaNatureChat: HistoryChat = {
  id: 'geo1-oceania-nature',
  icon: '🐨',
  title: 'オセアニア州(1) 自然・産業',
  subtitle: '〜中1地理〜 乾燥大陸・資源輸出・貿易相手の変化',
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
      text: '自然と文化',
    },
    {
      type: 'narrator',
      text: '<strong>資料を読むポイント</strong><br/>オーストラリアの内陸と沿岸では、土地の使い方にどんな違いがあるかな？',
    },
    {
      type: 'narrator',
      text: 'オセアニア<ruby>州<rp>(</rp><rt>しゅう</rt><rp>)</rp></ruby>は、オーストラリア<ruby>大陸<rp>(</rp><rt>たいりく</rt><rp>)</rp></ruby>と<ruby>太平洋<rp>(</rp><rt>たいへいよう</rt><rp>)</rp></ruby>に広がる多くの島々からなります。まずはその自然と<ruby>先住民<rp>(</rp><rt>せんじゅうみん</rt><rp>)</rp></ruby>の文化を見てみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'オーストラリア大陸は<strong><span class="keyword">「<ruby>乾燥<rp>(</rp><rt>かんそう</rt><rp>)</rp></ruby>大陸」</span></strong>とよばれているんだ。<ruby>内陸部<rp>(</rp><rt>ないりくぶ</rt><rp>)</rp></ruby>の大部分は<ruby>砂漠<rp>(</rp><rt>さばく</rt><rp>)</rp></ruby>や<ruby>草原<rp>(</rp><rt>そうげん</rt><rp>)</rp></ruby>が広がっていて、<ruby>降水量<rp>(</rp><rt>こうすいりょう</rt><rp>)</rp></ruby>がとても少ないんだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'そんなに乾燥しているんですか！太平洋の島々はどうなんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '太平洋には<strong><span class="keyword"><ruby>火山島<rp>(</rp><rt>かざんとう</rt><rp>)</rp></ruby></span></strong>や<strong><span class="keyword">サンゴ<ruby>礁<rp>(</rp><rt>しょう</rt><rp>)</rp></ruby></span></strong>の島がたくさんあるよ。美しい自然が残されているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'オセアニアにはもともとどんな人たちが住んでいたんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'オーストラリアには<strong><span class="keyword">アボリジニ</span></strong>とよばれる<ruby>先住民<rp>(</rp><rt>せんじゅうみん</rt><rp>)</rp></ruby>がいるよ。約5万年前から暮らしてきたとされ、世界最古の文化の一つなんだ。ニュージーランドには<strong><span class="keyword">マオリ</span></strong>という先住民がいるよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '5万年前から！すごく長い歴史があるんですね',
    },
    {
      type: 'summary-point',
      text: 'オーストラリアは<span class="keyword">「乾燥大陸」</span>。太平洋には<span class="keyword">火山島</span>・<span class="keyword">サンゴ礁</span>が広がる',
    },
    {
      type: 'summary-point',
      text: '先住民：<span class="keyword">アボリジニ</span>（オーストラリア）・<span class="keyword">マオリ</span>（ニュージーランド）',
    },
    {
      type: 'quiz',
      question: 'オーストラリアが「乾燥大陸」とよばれる理由は？',
      options: [
        { letter: 'A', text: '面積が小さいから', correct: false },
        { letter: 'B', text: '人口が少ないから', correct: false },
        {
          letter: 'C',
          text: '内陸部の大部分が砂漠や草原で降水量が少ないから',
          correct: true,
        },
        { letter: 'D', text: '火山が多いから', correct: false },
      ],
      explanation:
        '<strong>正解はC</strong>です。オーストラリアは<ruby>内陸部<rp>(</rp><rt>ないりくぶ</rt><rp>)</rp></ruby>の大部分が<ruby>砂漠<rp>(</rp><rt>さばく</rt><rp>)</rp></ruby>や<ruby>草原<rp>(</rp><rt>そうげん</rt><rp>)</rp></ruby>で<ruby>降水量<rp>(</rp><rt>こうすいりょう</rt><rp>)</rp></ruby>が少ないため「<ruby>乾燥<rp>(</rp><rt>かんそう</rt><rp>)</rp></ruby>大陸」とよばれます。',
    },
    {
      type: 'date',
      text: '太平洋の三つの海域とグレートバリアリーフ',
    },
    {
      type: 'narrator',
      text: '<ruby>太平洋<rp>(</rp><rt>たいへいよう</rt><rp>)</rp></ruby>に広がる島々は、大きく三つの<ruby>海域<rp>(</rp><rt>かいいき</rt><rp>)</rp></ruby>に分けられます。また、オーストラリアの海には世界最大のサンゴ<ruby>礁<rp>(</rp><rt>しょう</rt><rp>)</rp></ruby>があります。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '太平洋の島々は<strong><span class="keyword">ミクロネシア</span></strong>（小さな島々）、<strong><span class="keyword">メラネシア</span></strong>（黒い島々）、<strong><span class="keyword">ポリネシア</span></strong>（多くの島々）の三つに分けられるよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'それぞれの名前に意味があるんですね！グレートバリアリーフってどんなところですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<strong><span class="keyword">グレートバリアリーフ</span></strong>はオーストラリアの北東部の海に約2000kmにわたって広がる世界最大のサンゴ礁だよ。とても多くの<ruby>海洋<rp>(</rp><rt>かいよう</rt><rp>)</rp></ruby><ruby>生物<rp>(</rp><rt>せいぶつ</rt><rp>)</rp></ruby>が暮らしているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '2000kmも！すごく大きいんですね。宇宙からも見えそう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'そうなんだ。世界<ruby>遺産<rp>(</rp><rt>いさん</rt><rp>)</rp></ruby>にも<ruby>登録<rp>(</rp><rt>とうろく</rt><rp>)</rp></ruby>されているよ。でも<ruby>地球<rp>(</rp><rt>ちきゅう</rt><rp>)</rp></ruby><ruby>温暖化<rp>(</rp><rt>おんだんか</rt><rp>)</rp></ruby>の<ruby>影響<rp>(</rp><rt>えいきょう</rt><rp>)</rp></ruby>でサンゴの<ruby>白化<rp>(</rp><rt>はっか</rt><rp>)</rp></ruby>が深刻な問題になっているんだ',
    },
    {
      type: 'summary-point',
      text: '太平洋の三海域：<span class="keyword">ミクロネシア</span>・<span class="keyword">メラネシア</span>・<span class="keyword">ポリネシア</span>',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">グレートバリアリーフ</span>＝世界最大のサンゴ礁（約2000km）',
    },
    {
      type: 'quiz',
      question: '太平洋の島々を分ける三海域に含まれないものはどれ？',
      options: [
        { letter: 'A', text: 'ミクロネシア', correct: false },
        { letter: 'B', text: 'インドネシア', correct: true },
        { letter: 'C', text: 'メラネシア', correct: false },
        { letter: 'D', text: 'ポリネシア', correct: false },
      ],
      explanation:
        '<strong>正解はB</strong>です。太平洋の三海域はミクロネシア・メラネシア・ポリネシアです。インドネシアは東南アジアの国です。',
    },
    {
      type: 'date',
      text: '他地域との結び付き',
    },
    {
      type: 'narrator',
      text: 'オーストラリアは広大な土地と<ruby>豊富<rp>(</rp><rt>ほうふ</rt><rp>)</rp></ruby>な<ruby>資源<rp>(</rp><rt>しげん</rt><rp>)</rp></ruby>を活かした産業がさかんです。<ruby>貿易<rp>(</rp><rt>ぼうえき</rt><rp>)</rp></ruby>の相手も時代とともに変化しています。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'オーストラリアでは、広い土地を利用して<strong><span class="keyword"><ruby>羊<rp>(</rp><rt>ひつじ</rt><rp>)</rp></ruby>や<ruby>牛<rp>(</rp><rt>うし</rt><rp>)</rp></ruby>の<ruby>放牧<rp>(</rp><rt>ほうぼく</rt><rp>)</rp></ruby></span></strong>や<strong><span class="keyword"><ruby>小麦<rp>(</rp><rt>こむぎ</rt><rp>)</rp></ruby>の<ruby>栽培<rp>(</rp><rt>さいばい</rt><rp>)</rp></ruby></span></strong>がさかんだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '鉱産資源も多いと聞きましたが、何を輸出しているんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<strong><span class="keyword"><ruby>鉄鉱石<rp>(</rp><rt>てっこうせき</rt><rp>)</rp></ruby></span></strong>や<strong><span class="keyword"><ruby>石炭<rp>(</rp><rt>せきたん</rt><rp>)</rp></ruby></span></strong>が特に重要だよ。日本や中国などアジア<ruby>諸国<rp>(</rp><rt>しょこく</rt><rp>)</rp></ruby>にたくさん輸出しているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '貿易の相手は昔から同じなんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'いい質問だね。かつてはイギリスとの結び付きが強かったんだ。でも現在は<strong><span class="keyword">APEC（アジア<ruby>太平洋<rp>(</rp><rt>たいへいよう</rt><rp>)</rp></ruby><ruby>経済<rp>(</rp><rt>けいざい</rt><rp>)</rp></ruby><ruby>協力<rp>(</rp><rt>きょうりょく</rt><rp>)</rp></ruby><ruby>会議<rp>(</rp><rt>かいぎ</rt><rp>)</rp></ruby>）</span></strong>を通じて、アジア太平洋地域の国々との<ruby>経済的<rp>(</rp><rt>けいざいてき</rt><rp>)</rp></ruby>な結び付きを強めているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'イギリスからアジアへ、貿易の相手が変わったんですね！',
    },
    {
      type: 'image',
      src: '/images/geography/grade1/world-regions/oceania-resources-trade.png',
      alt: 'オセアニアの資源と貿易',
      caption: 'オーストラリアの鉱産資源とアジアへの貿易相手国の変化',
    },
    {
      type: 'summary-point',
      text: '農畜産業：<span class="keyword">羊・牛の放牧</span>、<span class="keyword">小麦栽培</span>。鉱産資源：<span class="keyword">鉄鉱石</span>・<span class="keyword">石炭</span>',
    },
    {
      type: 'comparison',
      title: 'オーストラリアと貿易',
      rows: [
        ['かつて', 'イギリスとの強いつながり'],
        ['近年', '鉄鉱石や石炭などをアジアへ輸出'],
      ],
    },
    {
      type: 'summary-point',
      text: '貿易相手：イギリス中心 → <span class="keyword">APEC</span>を通じたアジア太平洋地域へ',
    },
    {
      type: 'quiz',
      question: 'オーストラリアが日本や中国に多く輸出している鉱産資源は？',
      options: [
        { letter: 'A', text: '鉄鉱石と石炭', correct: true },
        { letter: 'B', text: '石油と天然ガス', correct: false },
        { letter: 'C', text: '金とダイヤモンド', correct: false },
        { letter: 'D', text: '銅とアルミニウム', correct: false },
      ],
      explanation:
        '<strong>正解はA</strong>です。オーストラリアは<ruby>鉄鉱石<rp>(</rp><rt>てっこうせき</rt><rp>)</rp></ruby>と<ruby>石炭<rp>(</rp><rt>せきたん</rt><rp>)</rp></ruby>をアジア<ruby>諸国<rp>(</rp><rt>しょこく</rt><rp>)</rp></ruby>に多く輸出しています。',
    },
    {
      type: 'date',
      text: '輸出品の変化と鉱山開発',
    },
    {
      type: 'narrator',
      text: 'オーストラリアの<ruby>輸出品<rp>(</rp><rt>ゆしゅつひん</rt><rp>)</rp></ruby>は時代とともに大きく変わりました。その変化の背景を見てみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '1960年代のオーストラリアでは、<strong><span class="keyword"><ruby>羊毛<rp>(</rp><rt>ようもう</rt><rp>)</rp></ruby></span></strong>が<ruby>輸出品<rp>(</rp><rt>ゆしゅつひん</rt><rp>)</rp></ruby>の第1位だったんだ。でも現在は<strong><span class="keyword"><ruby>鉄鉱石<rp>(</rp><rt>てっこうせき</rt><rp>)</rp></ruby></span></strong>が第1位になっているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '羊毛から鉄鉱石に変わったんですか！なぜですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'アジア<ruby>諸国<rp>(</rp><rt>しょこく</rt><rp>)</rp></ruby>の<ruby>工業化<rp>(</rp><rt>こうぎょうか</rt><rp>)</rp></ruby>が急速に進んで、<ruby>鉄鋼<rp>(</rp><rt>てっこう</rt><rp>)</rp></ruby><ruby>生産<rp>(</rp><rt>せいさん</rt><rp>)</rp></ruby>に必要な鉄鉱石の<ruby>需要<rp>(</rp><rt>じゅよう</rt><rp>)</rp></ruby>がとても増えたんだよ。オーストラリアの北西部では鉄鉱石、東部では<ruby>石炭<rp>(</rp><rt>せきたん</rt><rp>)</rp></ruby>が多く<ruby>産出<rp>(</rp><rt>さんしゅつ</rt><rp>)</rp></ruby>されているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '鉱山で<ruby>採<rp>(</rp><rt>と</rt><rp>)</rp></ruby>った資源はどうやって運ぶんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<ruby>内陸部<rp>(</rp><rt>ないりくぶ</rt><rp>)</rp></ruby>の<ruby>鉱山<rp>(</rp><rt>こうざん</rt><rp>)</rp></ruby>から<ruby>沿岸<rp>(</rp><rt>えんがん</rt><rp>)</rp></ruby>の<ruby>港<rp>(</rp><rt>みなと</rt><rp>)</rp></ruby>まで長い<strong><span class="keyword"><ruby>鉄道<rp>(</rp><rt>てつどう</rt><rp>)</rp></ruby></span></strong>が<ruby>敷設<rp>(</rp><rt>ふせつ</rt><rp>)</rp></ruby>されているよ。大量の資源を効率よく運んで輸出しているんだ。<strong><span class="keyword">ボーキサイト</span></strong>というアルミニウムの原料も重要な輸出品だよ',
    },
    {
      type: 'summary-point',
      text: '輸出品の変化：<span class="keyword">羊毛</span>（1960年代）→ <span class="keyword">鉄鉱石</span>（現在）',
    },
    {
      type: 'summary-point',
      text: '内陸部の鉱山から港まで<span class="keyword">鉄道</span>で大量輸送。<span class="keyword">ボーキサイト</span>も重要な資源',
    },
    {
      type: 'quiz',
      question: 'オーストラリアが日本や中国に多く輸出している鉱産資源はどれ？',
      options: [
        { letter: 'A', text: '石油と天然ガス', correct: false },
        { letter: 'B', text: '銅とアルミニウム', correct: false },
        { letter: 'C', text: '金とダイヤモンド', correct: false },
        { letter: 'D', text: '鉄鉱石と石炭', correct: true },
      ],
      explanation:
        '<strong>正解はD「<ruby>鉄鉱石<rp>(</rp><rt>てっこうせき</rt><rp>)</rp></ruby>と<ruby>石炭<rp>(</rp><rt>せきたん</rt><rp>)</rp></ruby>」</strong>です。オーストラリアはこれらの<ruby>鉱産<rp>(</rp><rt>こうさん</rt><rp>)</rp></ruby>資源をアジア諸国に多く輸出しています。',
    },
    {
      type: 'end',
      points: [
        'オーストラリアは<strong>「<ruby>乾燥<rp>(</rp><rt>かんそう</rt><rp>)</rp></ruby>大陸」</strong>。太平洋には<strong><ruby>火山島<rp>(</rp><rt>かざんとう</rt><rp>)</rp></ruby></strong>・<strong>サンゴ<ruby>礁<rp>(</rp><rt>しょう</rt><rp>)</rp></ruby></strong>。三海域：<strong>ミクロネシア</strong>・<strong>メラネシア</strong>・<strong>ポリネシア</strong>',
        '先住民：<strong>アボリジニ</strong>（オーストラリア）・<strong>マオリ</strong>（ニュージーランド）',
        '輸出品：<strong><ruby>羊毛<rp>(</rp><rt>ようもう</rt><rp>)</rp></ruby></strong>→<strong><ruby>鉄鉱石<rp>(</rp><rt>てっこうせき</rt><rp>)</rp></ruby></strong>に変化。<strong><ruby>石炭<rp>(</rp><rt>せきたん</rt><rp>)</rp></ruby></strong>・<strong>ボーキサイト</strong>も重要。貿易相手はイギリス→<strong>APEC</strong>経由のアジア太平洋地域',
      ],
    },
  ],
};
