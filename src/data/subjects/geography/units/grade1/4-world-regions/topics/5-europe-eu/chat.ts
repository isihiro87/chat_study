import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const europeEuChat: HistoryChat = {
  id: 'geo1-europe-eu',
  icon: '🇪🇺',
  title: 'ヨーロッパ州(2) EU統合・環境',
  subtitle: '〜中1地理〜 EU・環境対策・ルーラルツーリズム',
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
      text: 'ヨーロッパ統合とEU',
    },
    {
      type: 'narrator',
      text: '二度の<ruby>世界大戦<rp>(</rp><rt>せかいたいせん</rt><rp>)</rp></ruby>を<ruby>経<rp>(</rp><rt>へ</rt><rp>)</rp></ruby>て、ヨーロッパでは<ruby>平和<rp>(</rp><rt>へいわ</rt><rp>)</rp></ruby>と<ruby>経済<rp>(</rp><rt>けいざい</rt><rp>)</rp></ruby>発展のために<ruby>地域統合<rp>(</rp><rt>ちいきとうごう</rt><rp>)</rp></ruby>が進められました。',
    },
    {
      type: 'narrator',
      text: '<strong>資料を読むポイント</strong><br/>国境を越えて人や物が移動しやすくなると、暮らしはどう変わるかな？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '1993年に<strong><span class="keyword">EU（ヨーロッパ<ruby>連合<rp>(</rp><rt>れんごう</rt><rp>)</rp></ruby>）</span></strong>が発足したんだ。加盟国の多くは<strong><span class="keyword"><ruby>共通通貨<rp>(</rp><rt>きょうつうつうか</rt><rp>)</rp></ruby>ユーロ</span></strong>を使っているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'ユーロを使うと、どんないいことがあるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<ruby>両替<rp>(</rp><rt>りょうがえ</rt><rp>)</rp></ruby>なしで買い物ができるし、<strong><span class="keyword"><ruby>関税<rp>(</rp><rt>かんぜい</rt><rp>)</rp></ruby>の<ruby>撤廃<rp>(</rp><rt>てっぱい</rt><rp>)</rp></ruby></span></strong>で自由に<ruby>貿易<rp>(</rp><rt>ぼうえき</rt><rp>)</rp></ruby>もできるんだ。さらに<strong><span class="keyword">パスポート不要</span></strong>で国境を越えられるよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'パスポートなしで！？まるで一つの国みたいですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: 'そうなんだ。さらに<ruby>航空機<rp>(</rp><rt>こうくうき</rt><rp>)</rp></ruby>の<strong><span class="keyword">エアバス</span></strong>は、フランス・ドイツなど複数の国が<ruby>共同<rp>(</rp><rt>きょうどう</rt><rp>)</rp></ruby>で生産しているんだよ。一つの国ではできないことも、協力すれば実現できるんだ',
    },
    {
      type: 'image',
      src: '/images/geography/grade1/world-regions/eu-integration.png',
      alt: 'EU統合の仕組みを示す図（共通通貨・関税撤廃・パスポート不要・共同生産）',
      caption: 'EU統合の仕組み',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">EU</span>：共通通貨<span class="keyword">ユーロ</span>、<span class="keyword">関税撤廃</span>、パスポート不要、<span class="keyword">エアバス</span>の共同生産',
    },
    {
      type: 'quiz',
      question: 'EU加盟国の多くが使っている共通通貨は？',
      options: [
        { letter: 'A', text: 'ユーロ', correct: true },
        { letter: 'B', text: 'ポンド', correct: false },
        { letter: 'C', text: 'ドル', correct: false },
        { letter: 'D', text: 'フラン', correct: false },
      ],
      explanation:
        '<strong>正解はA</strong>です。EU加盟国の多くは<ruby>共通通貨<rp>(</rp><rt>きょうつうつうか</rt><rp>)</rp></ruby>ユーロを使用しています。',
    },
    {
      type: 'date',
      text: '環境への取り組み',
    },
    {
      type: 'narrator',
      text: 'ヨーロッパでは<ruby>環境問題<rp>(</rp><rt>かんきょうもんだい</rt><rp>)</rp></ruby>への<ruby>意識<rp>(</rp><rt>いしき</rt><rp>)</rp></ruby>が高く、さまざまな<ruby>対策<rp>(</rp><rt>たいさく</rt><rp>)</rp></ruby>が<ruby>進<rp>(</rp><rt>すす</rt><rp>)</rp></ruby>められています。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'ヨーロッパではどんな環境問題があったんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: '1960年代から<strong><span class="keyword"><ruby>酸性雨<rp>(</rp><rt>さんせいう</rt><rp>)</rp></ruby></span></strong>が深刻だったんだ。工場や自動車の<ruby>排気<rp>(</rp><rt>はいき</rt><rp>)</rp></ruby>ガスが原因で、<ruby>森林<rp>(</rp><rt>しんりん</rt><rp>)</rp></ruby>が<ruby>枯<rp>(</rp><rt>か</rt><rp>)</rp></ruby>れたり<ruby>湖<rp>(</rp><rt>みずうみ</rt><rp>)</rp></ruby>の<ruby>生態系<rp>(</rp><rt>せいたいけい</rt><rp>)</rp></ruby>が<ruby>壊<rp>(</rp><rt>こわ</rt><rp>)</rp></ruby>れたりしたんだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '酸性雨で森が枯れるなんて…。今はどんな対策をしているんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>風力<rp>(</rp><rt>ふうりょく</rt><rp>)</rp></ruby><ruby>発電<rp>(</rp><rt>はつでん</rt><rp>)</rp></ruby>や<ruby>太陽光<rp>(</rp><rt>たいようこう</rt><rp>)</rp></ruby>発電などの<strong><span class="keyword"><ruby>再生可能<rp>(</rp><rt>さいせいかのう</rt><rp>)</rp></ruby>エネルギー</span></strong>を積極的に<ruby>導入<rp>(</rp><rt>どうにゅう</rt><rp>)</rp></ruby>しているよ。デンマークやドイツは風力発電の<ruby>先進国<rp>(</rp><rt>せんしんこく</rt><rp>)</rp></ruby>なんだ',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '都市部では<strong><span class="keyword">パークアンドライド</span></strong>も<ruby>普及<rp>(</rp><rt>ふきゅう</rt><rp>)</rp></ruby>しているよ。<ruby>郊外<rp>(</rp><rt>こうがい</rt><rp>)</rp></ruby>の<ruby>駐車場<rp>(</rp><rt>ちゅうしゃじょう</rt><rp>)</rp></ruby>に車を停めて、<ruby>公共交通機関<rp>(</rp><rt>こうきょうこうつうきかん</rt><rp>)</rp></ruby>で中心部に移動する仕組みだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '車の量を減らして環境を守るんですね。エコツーリズムって何ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<strong><span class="keyword">エコツーリズム</span></strong>は、<ruby>自然環境<rp>(</rp><rt>しぜんかんきょう</rt><rp>)</rp></ruby>を守りながら<ruby>観光<rp>(</rp><rt>かんこう</rt><rp>)</rp></ruby>を楽しむ取り組みだよ。自然を<ruby>壊<rp>(</rp><rt>こわ</rt><rp>)</rp></ruby>さずに、その価値を伝えていくんだ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">酸性雨</span>対策、<span class="keyword">再生可能エネルギー</span>、<span class="keyword">パークアンドライド</span>、<span class="keyword">エコツーリズム</span>',
    },
    {
      type: 'quiz',
      question:
        '郊外の駐車場に車を停めて公共交通機関で中心部に移動する仕組みを何という？',
      options: [
        { letter: 'A', text: 'エコツーリズム', correct: false },
        { letter: 'B', text: 'カーシェアリング', correct: false },
        { letter: 'C', text: 'ルーラル・ツーリズム', correct: false },
        { letter: 'D', text: 'パークアンドライド', correct: true },
      ],
      explanation:
        '<strong>正解はD</strong>です。パークアンドライドは<ruby>郊外<rp>(</rp><rt>こうがい</rt><rp>)</rp></ruby>に車を停め、<ruby>公共交通機関<rp>(</rp><rt>こうきょうこうつうきかん</rt><rp>)</rp></ruby>で中心部に移動する仕組みです。',
    },
    {
      type: 'date',
      text: 'ルーラル・ツーリズム',
    },
    {
      type: 'narrator',
      text: 'ヨーロッパでは<ruby>農村<rp>(</rp><rt>のうそん</rt><rp>)</rp></ruby>を<ruby>活<rp>(</rp><rt>い</rt><rp>)</rp></ruby>かした<ruby>観光<rp>(</rp><rt>かんこう</rt><rp>)</rp></ruby>も注目されています。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '先生、エコツーリズムのほかにも環境にやさしい観光ってありますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword">ルーラル・ツーリズム</span></strong>というものがあるよ。<ruby>農村<rp>(</rp><rt>のうそん</rt><rp>)</rp></ruby>や田舎に<ruby>滞在<rp>(</rp><rt>たいざい</rt><rp>)</rp></ruby>して、<ruby>農業体験<rp>(</rp><rt>のうぎょうたいけん</rt><rp>)</rp></ruby>や自然とのふれあいを楽しむ観光なんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '田舎に旅行するんですね！どんないいことがあるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '農村地域に<ruby>観光収入<rp>(</rp><rt>かんこうしゅうにゅう</rt><rp>)</rp></ruby>がもたらされて、<ruby>過疎化<rp>(</rp><rt>かそか</rt><rp>)</rp></ruby>を防ぐことができるんだ。地域の<ruby>文化<rp>(</rp><rt>ぶんか</rt><rp>)</rp></ruby>や<ruby>伝統<rp>(</rp><rt>でんとう</rt><rp>)</rp></ruby>の<ruby>継承<rp>(</rp><rt>けいしょう</rt><rp>)</rp></ruby>にもつながるよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '観光しながら農村を守れるなんて、一石二鳥ですね！',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">ルーラル・ツーリズム</span>：農村に滞在し農業体験を楽しむ観光。過疎化防止と文化の継承に貢献',
    },
    {
      type: 'comparison',
      title: 'EUの統合と暮らし',
      rows: [
        ['貿易', '加盟国間の関税を撤廃'],
        ['通貨', '加盟国の多くがユーロを使用'],
      ],
    },
    {
      type: 'quiz',
      question: '農村に滞在して農業体験を楽しむ観光を何という？',
      options: [
        { letter: 'A', text: 'エコツーリズム', correct: false },
        { letter: 'B', text: 'マスツーリズム', correct: false },
        { letter: 'C', text: 'ルーラル・ツーリズム', correct: true },
        { letter: 'D', text: 'アグリビジネス', correct: false },
      ],
      explanation:
        '<strong>正解はC</strong>です。ルーラル・ツーリズムは<ruby>農村<rp>(</rp><rt>のうそん</rt><rp>)</rp></ruby>に<ruby>滞在<rp>(</rp><rt>たいざい</rt><rp>)</rp></ruby>し<ruby>農業体験<rp>(</rp><rt>のうぎょうたいけん</rt><rp>)</rp></ruby>を楽しむ観光で、<ruby>過疎化<rp>(</rp><rt>かそか</rt><rp>)</rp></ruby>防止にも貢献します。',
    },
    {
      type: 'end',
      points: [
        '<strong>EU</strong>：共通通貨<strong>ユーロ</strong>、<ruby>関税<rp>(</rp><rt>かんぜい</rt><rp>)</rp></ruby><ruby>撤廃<rp>(</rp><rt>てっぱい</rt><rp>)</rp></ruby>、パスポート不要、<strong>エアバス</strong>の共同生産',
        '<ruby>環境<rp>(</rp><rt>かんきょう</rt><rp>)</rp></ruby>対策：<strong><ruby>酸性雨<rp>(</rp><rt>さんせいう</rt><rp>)</rp></ruby></strong>対策、<strong><ruby>再生可能<rp>(</rp><rt>さいせいかのう</rt><rp>)</rp></ruby>エネルギー</strong>、<strong>パークアンドライド</strong>',
        '<strong>ルーラル・ツーリズム</strong>：農村に滞在し農業体験を楽しむ観光。過疎化防止と文化の継承に貢献',
      ],
    },
  ],
};
