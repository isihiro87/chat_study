import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const acidAlkaliPropertyChat: HistoryChat = {
  id: 'sci3-acid-alkali-property',
  icon: '🧪',
  title: '酸性・アルカリ性の性質',
  subtitle: '〜中3化学〜 指示薬・pH・酸とアルカリの正体',
  characters: [
    {
      id: 'teacher',
      name: '理科の先生',
      emoji: '👩‍🏫',
      colorFrom: '#059669',
      colorTo: '#34d399',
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
      text: '<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>・アルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>の<ruby>性質<rp>(</rp><rt>せいしつ</rt><rp>)</rp></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>水溶液<rp>(</rp><rt>すいようえき</rt><rp>)</rp></ruby>には<strong><ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby></strong>・<strong><ruby>中性<rp>(</rp><rt>ちゅうせい</rt><rp>)</rp></ruby></strong>・<strong>アルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby></strong>の3つの<ruby>性質<rp>(</rp><rt>せいしつ</rt><rp>)</rp></ruby>があります。<ruby>指示薬<rp>(</rp><rt>しじやく</rt><rp>)</rp></ruby>を使って<ruby>見分<rp>(</rp><rt>みわ</rt><rp>)</rp></ruby>けてみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>水溶液<rp>(</rp><rt>すいようえき</rt><rp>)</rp></ruby>の<ruby>性質<rp>(</rp><rt>せいしつ</rt><rp>)</rp></ruby>を<ruby>調<rp>(</rp><rt>しら</rt><rp>)</rp></ruby>べる<ruby>指示薬<rp>(</rp><rt>しじやく</rt><rp>)</rp></ruby>を3つ<ruby>覚<rp>(</rp><rt>おぼ</rt><rp>)</rp></ruby>えよう！<br/><strong><span class="keyword">リトマス<ruby>紙<rp>(</rp><rt>し</rt><rp>)</rp></ruby></span></strong>：<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>→<ruby>青<rp>(</rp><rt>あお</rt><rp>)</rp></ruby>を<ruby>赤<rp>(</rp><rt>あか</rt><rp>)</rp></ruby>に、アルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>→<ruby>赤<rp>(</rp><rt>あか</rt><rp>)</rp></ruby>を<ruby>青<rp>(</rp><rt>あお</rt><rp>)</rp></ruby>に<br/><strong><span class="keyword">BTB<ruby>溶液<rp>(</rp><rt>ようえき</rt><rp>)</rp></ruby></span></strong>：<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>→<ruby>黄色<rp>(</rp><rt>きいろ</rt><rp>)</rp></ruby>、<ruby>中性<rp>(</rp><rt>ちゅうせい</rt><rp>)</rp></ruby>→<ruby>緑色<rp>(</rp><rt>みどりいろ</rt><rp>)</rp></ruby>、アルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>→<ruby>青色<rp>(</rp><rt>あおいろ</rt><rp>)</rp></ruby><br/><strong><span class="keyword">フェノールフタレイン<ruby>溶液<rp>(</rp><rt>ようえき</rt><rp>)</rp></ruby></span></strong>：アルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>だけ<ruby>赤色<rp>(</rp><rt>あかいろ</rt><rp>)</rp></ruby>に！<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>・<ruby>中性<rp>(</rp><rt>ちゅうせい</rt><rp>)</rp></ruby>では<ruby>無色<rp>(</rp><rt>むしょく</rt><rp>)</rp></ruby>のまま',
    },
    {
      type: 'image',
      src: '/images/science/grade3/chemistry/btb-phenolphthalein.svg',
      alt: 'BTB溶液とフェノールフタレイン',
      caption: 'BTB: 黄(酸性)→緑(中性)→青(アルカリ性)',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'リトマス<ruby>紙<rp>(</rp><rt>し</rt><rp>)</rp></ruby>は<ruby>青<rp>(</rp><rt>あお</rt><rp>)</rp></ruby>が<ruby>赤<rp>(</rp><rt>あか</rt><rp>)</rp></ruby>になるのと、<ruby>赤<rp>(</rp><rt>あか</rt><rp>)</rp></ruby>が<ruby>青<rp>(</rp><rt>あお</rt><rp>)</rp></ruby>になるの…<ruby>混乱<rp>(</rp><rt>こんらん</rt><rp>)</rp></ruby>しそうです',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<ruby>覚<rp>(</rp><rt>おぼ</rt><rp>)</rp></ruby>え<ruby>方<rp>(</rp><rt>かた</rt><rp>)</rp></ruby>があるよ！「<ruby>酸<rp>(</rp><rt>さん</rt><rp>)</rp></ruby>は<ruby>青<rp>(</rp><rt>あお</rt><rp>)</rp></ruby>を<ruby>赤<rp>(</rp><rt>あか</rt><rp>)</rp></ruby>くする」→<ruby>酸<rp>(</rp><rt>さん</rt><rp>)</rp></ruby>っぱいものを食べると<ruby>顔<rp>(</rp><rt>かお</rt><rp>)</rp></ruby>が<ruby>赤<rp>(</rp><rt>あか</rt><rp>)</rp></ruby>くなる、ってイメージだよ。<ruby>中性<rp>(</rp><rt>ちゅうせい</rt><rp>)</rp></ruby>ならリトマス<ruby>紙<rp>(</rp><rt>し</rt><rp>)</rp></ruby>はどちらも<ruby>変化<rp>(</rp><rt>へんか</rt><rp>)</rp></ruby>しないからね！',
    },
    {
      type: 'image',
      src: '/images/science/grade3/chemistry/litmus-paper.svg',
      alt: 'リトマス紙の色変化',
      caption:
        '青色リトマス紙は酸性で赤に、赤色リトマス紙はアルカリ性で青に変化',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '<ruby>具体的<rp>(</rp><rt>ぐたいてき</rt><rp>)</rp></ruby>にどんな<ruby>水溶液<rp>(</rp><rt>すいようえき</rt><rp>)</rp></ruby>が<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>やアルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>なんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>の<ruby>水溶液<rp>(</rp><rt>すいようえき</rt><rp>)</rp></ruby>：<strong><ruby>塩酸<rp>(</rp><rt>えんさん</rt><rp>)</rp></ruby></strong>、<strong><ruby>硫酸<rp>(</rp><rt>りゅうさん</rt><rp>)</rp></ruby></strong>、<strong><ruby>酢酸<rp>(</rp><rt>さくさん</rt><rp>)</rp></ruby></strong>（<ruby>食酢<rp>(</rp><rt>しょくす</rt><rp>)</rp></ruby>）、<ruby>炭酸水<rp>(</rp><rt>たんさんすい</rt><rp>)</rp></ruby>など<br/>アルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>の<ruby>水溶液<rp>(</rp><rt>すいようえき</rt><rp>)</rp></ruby>：<strong><ruby>水酸化<rp>(</rp><rt>すいさんか</rt><rp>)</rp></ruby>ナトリウム<ruby>水溶液<rp>(</rp><rt>すいようえき</rt><rp>)</rp></ruby></strong>、<strong><ruby>石灰水<rp>(</rp><rt>せっかいすい</rt><rp>)</rp></ruby></strong>、<strong>アンモニア<ruby>水<rp>(</rp><rt>すい</rt><rp>)</rp></ruby></strong>など<br/><ruby>中性<rp>(</rp><rt>ちゅうせい</rt><rp>)</rp></ruby>の<ruby>水溶液<rp>(</rp><rt>すいようえき</rt><rp>)</rp></ruby>：<strong><ruby>食塩水<rp>(</rp><rt>しょくえんすい</rt><rp>)</rp></ruby></strong>、<strong><ruby>砂糖水<rp>(</rp><rt>さとうみず</rt><rp>)</rp></ruby></strong>など',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>の<ruby>水溶液<rp>(</rp><rt>すいようえき</rt><rp>)</rp></ruby>に<strong>マグネシウムリボン</strong>を入れると、<ruby>気体<rp>(</rp><rt>きたい</rt><rp>)</rp></ruby>が<ruby>発生<rp>(</rp><rt>はっせい</rt><rp>)</rp></ruby>するよ。この<ruby>気体<rp>(</rp><rt>きたい</rt><rp>)</rp></ruby>は<strong><ruby>水素<rp>(</rp><rt>すいそ</rt><rp>)</rp></ruby>（H<sub>2</sub>）</strong>！H<sup>+</sup>がマグネシウムから<ruby>電子<rp>(</rp><rt>でんし</rt><rp>)</rp></ruby>を<ruby>受<rp>(</rp><rt>う</rt><rp>)</rp></ruby>け<ruby>取<rp>(</rp><rt>と</rt><rp>)</rp></ruby>って<ruby>水素分子<rp>(</rp><rt>すいそぶんし</rt><rp>)</rp></ruby>になるんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'うすい塩酸とマグネシウムで水素が出るんですね。アルカリ性の水溶液でも、金属と反応して水素が出ますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: '金属と水溶液の組み合わせによるよ。うすい水酸化ナトリウム水溶液にマグネシウムを入れても、ほとんど変化は見られないんだ。でも、アルミニウムなら反応して水素が出るよ。',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">リトマス紙</span>：酸性で青→赤、アルカリ性で赤→青、中性は変化なし。<span class="keyword">BTB溶液</span>：黄(酸)→緑(中)→青(ア)。<span class="keyword">フェノールフタレイン</span>：アルカリ性だけ赤色（酸性・中性は無色）。酸性の水溶液にMgを入れると<strong>水素が発生</strong>',
    },
    {
      type: 'quiz',
      question: 'フェノールフタレイン溶液が赤色になるのはどの性質の水溶液？',
      options: [
        { letter: 'A', text: '酸性', correct: false },
        { letter: 'B', text: 'アルカリ性', correct: true },
        { letter: 'C', text: '中性', correct: false },
        { letter: 'D', text: '酸性と中性', correct: false },
      ],
      explanation:
        '<strong>正解はB「アルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>」</strong>です。フェノールフタレイン<ruby>溶液<rp>(</rp><rt>ようえき</rt><rp>)</rp></ruby>はアルカリ性のときだけ<ruby>赤色<rp>(</rp><rt>あかいろ</rt><rp>)</rp></ruby>に変わり、<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>・<ruby>中性<rp>(</rp><rt>ちゅうせい</rt><rp>)</rp></ruby>では<ruby>無色<rp>(</rp><rt>むしょく</rt><rp>)</rp></ruby>のままです。',
    },
    {
      type: 'date',
      text: '<ruby>酸<rp>(</rp><rt>さん</rt><rp>)</rp></ruby>・アルカリの<ruby>電離<rp>(</rp><rt>でんり</rt><rp>)</rp></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>酸<rp>(</rp><rt>さん</rt><rp>)</rp></ruby>やアルカリが水に<ruby>溶<rp>(</rp><rt>と</rt><rp>)</rp></ruby>けるとき、イオンに<ruby>分<rp>(</rp><rt>わ</rt><rp>)</rp></ruby>かれます。この<ruby>電離<rp>(</rp><rt>でんり</rt><rp>)</rp></ruby>のようすを<ruby>式<rp>(</rp><rt>しき</rt><rp>)</rp></ruby>で<ruby>表<rp>(</rp><rt>あらわ</rt><rp>)</rp></ruby>してみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>酸<rp>(</rp><rt>さん</rt><rp>)</rp></ruby>が水に<ruby>溶<rp>(</rp><rt>と</rt><rp>)</rp></ruby>けると<strong>H<sup>+</sup></strong>を<ruby>出<rp>(</rp><rt>だ</rt><rp>)</rp></ruby>すよ。<ruby>電離式<rp>(</rp><rt>でんりしき</rt><rp>)</rp></ruby>を<ruby>覚<rp>(</rp><rt>おぼ</rt><rp>)</rp></ruby>えよう！<br/><strong>HCl → H<sup>+</sup> + Cl<sup>−</sup></strong>（<ruby>塩酸<rp>(</rp><rt>えんさん</rt><rp>)</rp></ruby>）<br/><strong>H<sub>2</sub>SO<sub>4</sub> → 2H<sup>+</sup> + SO<sub>4</sub><sup>2−</sup></strong>（<ruby>硫酸<rp>(</rp><rt>りゅうさん</rt><rp>)</rp></ruby>）',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '<ruby>硫酸<rp>(</rp><rt>りゅうさん</rt><rp>)</rp></ruby>はH<sup>+</sup>が<strong>2つ</strong><ruby>出<rp>(</rp><rt>で</rt><rp>)</rp></ruby>るんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'そう！H<sub>2</sub>SO<sub>4</sub>にはHが2つあるから、H<sup>+</sup>も2つ<ruby>出<rp>(</rp><rt>で</rt><rp>)</rp></ruby>るんだ。アルカリの<ruby>電離式<rp>(</rp><rt>でんりしき</rt><rp>)</rp></ruby>はこうだよ：<br/><strong>NaOH → Na<sup>+</sup> + OH<sup>−</sup></strong>（<ruby>水酸化<rp>(</rp><rt>すいさんか</rt><rp>)</rp></ruby>ナトリウム）<br/>アルカリは<ruby>電離<rp>(</rp><rt>でんり</rt><rp>)</rp></ruby>して<strong>OH<sup>−</sup></strong>を<ruby>出<rp>(</rp><rt>だ</rt><rp>)</rp></ruby>すんだ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">電離式</span>：HCl → H⁺ + Cl⁻、H₂SO₄ → 2H⁺ + SO₄²⁻、NaOH → Na⁺ + OH⁻。酸はH⁺を、アルカリはOH⁻を出す',
    },
    {
      type: 'quiz',
      question: '硫酸（H₂SO₄）が電離したときに出るH⁺の数は？',
      options: [
        { letter: 'A', text: '2個', correct: true },
        { letter: 'B', text: '1個', correct: false },
        { letter: 'C', text: '3個', correct: false },
        { letter: 'D', text: '4個', correct: false },
      ],
      explanation:
        '<strong>正解はA「2個」</strong>です。H₂SO₄にはHが2つあるので、<ruby>電離<rp>(</rp><rt>でんり</rt><rp>)</rp></ruby>するとH⁺が2個<ruby>生<rp>(</rp><rt>しょう</rt><rp>)</rp></ruby>じます（H₂SO₄ → 2H⁺ + SO₄²⁻）。',
    },
    {
      type: 'date',
      text: 'pHとイオン',
    },
    {
      type: 'narrator',
      text: '<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>やアルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>の<ruby>正体<rp>(</rp><rt>しょうたい</rt><rp>)</rp></ruby>はイオンです。その<ruby>強<rp>(</rp><rt>つよ</rt><rp>)</rp></ruby>さを<ruby>数値<rp>(</rp><rt>すうち</rt><rp>)</rp></ruby>で<ruby>表<rp>(</rp><rt>あらわ</rt><rp>)</rp></ruby>したものが<strong><span class="keyword">pH</span></strong>です。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>の<ruby>正体<rp>(</rp><rt>しょうたい</rt><rp>)</rp></ruby>は<strong>H<sup>+</sup>（<ruby>水素<rp>(</rp><rt>すいそ</rt><rp>)</rp></ruby>イオン）</strong>！アルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>の<ruby>正体<rp>(</rp><rt>しょうたい</rt><rp>)</rp></ruby>は<strong>OH<sup>−</sup>（<ruby>水酸化物<rp>(</rp><rt>すいさんかぶつ</rt><rp>)</rp></ruby>イオン）</strong>だよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'pHって何ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: '<strong>pH</strong>は<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>・アルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>の<ruby>強<rp>(</rp><rt>つよ</rt><rp>)</rp></ruby>さを<ruby>数値<rp>(</rp><rt>すうち</rt><rp>)</rp></ruby>で<ruby>表<rp>(</rp><rt>あらわ</rt><rp>)</rp></ruby>したもの。<strong>0〜14</strong>の<ruby>範囲<rp>(</rp><rt>はんい</rt><rp>)</rp></ruby>で、<strong>pH 7が<ruby>中性<rp>(</rp><rt>ちゅうせい</rt><rp>)</rp></ruby></strong>。7より小さいと<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>、大きいとアルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>だよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'pH 2とpH 5だと、どっちが<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>が<ruby>強<rp>(</rp><rt>つよ</rt><rp>)</rp></ruby>いんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong>pH 2</strong>のほうが<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>が<ruby>強<rp>(</rp><rt>つよ</rt><rp>)</rp></ruby>い！pHは<ruby>小<rp>(</rp><rt>ちい</rt><rp>)</rp></ruby>さいほどH<sup>+</sup>が<ruby>多<rp>(</rp><rt>おお</rt><rp>)</rp></ruby>くて<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>が<ruby>強<rp>(</rp><rt>つよ</rt><rp>)</rp></ruby>い。<ruby>逆<rp>(</rp><rt>ぎゃく</rt><rp>)</rp></ruby>に、pH 10とpH 13ならpH 13のほうがアルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>が<ruby>強<rp>(</rp><rt>つよ</rt><rp>)</rp></ruby>いよ',
    },
    {
      type: 'image',
      src: '/images/science/grade3/chemistry/ph-scale.svg',
      alt: 'pHスケール',
      caption: 'pH 0〜14のスケール（7が中性）',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'レモンの<ruby>果汁<rp>(</rp><rt>かじゅう</rt><rp>)</rp></ruby>はpH 2くらいで<ruby>強<rp>(</rp><rt>つよ</rt><rp>)</rp></ruby>い<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>、<ruby>石<rp>(</rp><rt>せっ</rt><rp>)</rp></ruby>けん水はpH 10くらいでアルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>ですね！',
    },
    {
      type: 'summary-point',
      text: '酸性の正体 = <span class="keyword">H<sup>+</sup></span>、アルカリ性の正体 = <span class="keyword">OH<sup>−</sup></span>。<span class="keyword">pH</span> 7が中性、小さいほど酸性が強い、大きいほどアルカリ性が強い',
    },
    {
      type: 'quiz',
      question: '酸性の水溶液に共通して含まれるイオンは？',
      options: [
        { letter: 'A', text: 'Na⁺', correct: false },
        { letter: 'B', text: 'OH⁻', correct: false },
        { letter: 'C', text: 'Cl⁻', correct: false },
        { letter: 'D', text: 'H⁺', correct: true },
      ],
      explanation:
        '<strong>正解はD「H<sup>+</sup>（<ruby>水素<rp>(</rp><rt>すいそ</rt><rp>)</rp></ruby>イオン）」</strong>です。<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>の<ruby>正体<rp>(</rp><rt>しょうたい</rt><rp>)</rp></ruby>はH<sup>+</sup>で、H<sup>+</sup>が<ruby>多<rp>(</rp><rt>おお</rt><rp>)</rp></ruby>いほど<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>が<ruby>強<rp>(</rp><rt>つよ</rt><rp>)</rp></ruby>くなります。',
    },
    {
      type: 'date',
      text: '<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>・アルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>を示すものの<ruby>正体<rp>(</rp><rt>しょうたい</rt><rp>)</rp></ruby>の<ruby>実験<rp>(</rp><rt>じっけん</rt><rp>)</rp></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>電圧<rp>(</rp><rt>でんあつ</rt><rp>)</rp></ruby>をかけてイオンの<ruby>移動<rp>(</rp><rt>いどう</rt><rp>)</rp></ruby>を<ruby>観察<rp>(</rp><rt>かんさつ</rt><rp>)</rp></ruby>する<ruby>実験<rp>(</rp><rt>じっけん</rt><rp>)</rp></ruby>で、<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>・アルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>の<ruby>正体<rp>(</rp><rt>しょうたい</rt><rp>)</rp></ruby>を<ruby>確<rp>(</rp><rt>たし</rt><rp>)</rp></ruby>かめましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '青色リトマス紙の中央に、うすい塩酸をしみこませた糸を置くと、そこが赤くなるよ。<br/>電圧をかけると、<strong>赤い部分が<ruby>陰極<rt>いんきょく</rt></ruby>側</strong>に広がったんだ。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '赤い部分が<ruby>陰極<rt>いんきょく</rt></ruby>側に広がったなら、酸性を示すイオンも陰極に向かったんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: 'そのとおり！H<sup>+</sup>は＋の電気を帯びているから、−の<ruby>陰極<rt>いんきょく</rt></ruby>に向かうよ。<br/>水酸化ナトリウム水溶液と赤色リトマス紙で試すと、今度は<strong>青い部分が<ruby>陽極<rt>ようきょく</rt></ruby>側</strong>に広がるんだ。−の電気を帯びたOH<sup>−</sup>が、＋の陽極に向かうからだよ。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>の<ruby>正体<rp>(</rp><rt>しょうたい</rt><rp>)</rp></ruby>がH<sup>+</sup>（<ruby>陽<rp>(</rp><rt>よう</rt><rp>)</rp></ruby>イオン）、アルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>の<ruby>正体<rp>(</rp><rt>しょうたい</rt><rp>)</rp></ruby>がOH<sup>−</sup>（<ruby>陰<rp>(</rp><rt>いん</rt><rp>)</rp></ruby>イオン）って<ruby>証明<rp>(</rp><rt>しょうめい</rt><rp>)</rp></ruby>できたんですね！',
    },
    {
      type: 'summary-point',
      text: '塩酸では赤色が<strong>陰極側</strong>へ（H⁺の移動）。水酸化ナトリウム水溶液では青色が<strong>陽極側</strong>へ（OH⁻の移動）。',
    },
    {
      type: 'quiz',
      question:
        '塩酸を使った電気泳動の実験で、青色リトマス紙の変色が広がるのはどちら側？',
      options: [
        { letter: 'A', text: '両方同じ', correct: false },
        { letter: 'B', text: '陰極側', correct: true },
        { letter: 'C', text: '陽極側', correct: false },
        { letter: 'D', text: '変色しない', correct: false },
      ],
      explanation:
        '<strong>正解はB「陰極側」</strong>。青色リトマス紙を赤くするH⁺は、プラスの電気を帯びているので、マイナスの陰極に向かいます。',
    },
    {
      type: 'end',
      points: [
        '<strong><ruby>指示薬<rp>(</rp><rt>しじやく</rt><rp>)</rp></ruby></strong>：リトマス<ruby>紙<rp>(</rp><rt>し</rt><rp>)</rp></ruby>・BTB<ruby>溶液<rp>(</rp><rt>ようえき</rt><rp>)</rp></ruby>・フェノールフタレインで<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>・<ruby>中性<rp>(</rp><rt>ちゅうせい</rt><rp>)</rp></ruby>・アルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>を<ruby>判別<rp>(</rp><rt>はんべつ</rt><rp>)</rp></ruby>',
        '<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>の<ruby>水溶液<rp>(</rp><rt>すいようえき</rt><rp>)</rp></ruby>：<ruby>塩酸<rp>(</rp><rt>えんさん</rt><rp>)</rp></ruby>・<ruby>硫酸<rp>(</rp><rt>りゅうさん</rt><rp>)</rp></ruby>・<ruby>酢酸<rp>(</rp><rt>さくさん</rt><rp>)</rp></ruby>。アルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>：<ruby>水酸化<rp>(</rp><rt>すいさんか</rt><rp>)</rp></ruby>ナトリウム・<ruby>石灰水<rp>(</rp><rt>せっかいすい</rt><rp>)</rp></ruby>・アンモニア<ruby>水<rp>(</rp><rt>すい</rt><rp>)</rp></ruby>。<ruby>中性<rp>(</rp><rt>ちゅうせい</rt><rp>)</rp></ruby>：<ruby>食塩水<rp>(</rp><rt>しょくえんすい</rt><rp>)</rp></ruby>・<ruby>砂糖水<rp>(</rp><rt>さとうみず</rt><rp>)</rp></ruby>',
        '<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>の<ruby>正体<rp>(</rp><rt>しょうたい</rt><rp>)</rp></ruby>は<strong>H<sup>+</sup></strong>、アルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>の<ruby>正体<rp>(</rp><rt>しょうたい</rt><rp>)</rp></ruby>は<strong>OH<sup>−</sup></strong>。<strong>pH</strong> 7が<ruby>中性<rp>(</rp><rt>ちゅうせい</rt><rp>)</rp></ruby>',
        '<ruby>電離式<rp>(</rp><rt>でんりしき</rt><rp>)</rp></ruby>：HCl → H<sup>+</sup> + Cl<sup>−</sup>、H<sub>2</sub>SO<sub>4</sub> → 2H<sup>+</sup> + SO<sub>4</sub><sup>2−</sup>、NaOH → Na<sup>+</sup> + OH<sup>−</sup>',
        '<ruby>電気泳動<rp>(</rp><rt>でんきえいどう</rt><rp>)</rp></ruby>の<ruby>実験<rp>(</rp><rt>じっけん</rt><rp>)</rp></ruby>で<ruby>酸性<rp>(</rp><rt>さんせい</rt><rp>)</rp></ruby>の<ruby>正体<rp>(</rp><rt>しょうたい</rt><rp>)</rp></ruby>がH<sup>+</sup>、アルカリ<ruby>性<rp>(</rp><rt>せい</rt><rp>)</rp></ruby>の<ruby>正体<rp>(</rp><rt>しょうたい</rt><rp>)</rp></ruby>がOH<sup>−</sup>と<ruby>証明<rp>(</rp><rt>しょうめい</rt><rp>)</rp></ruby>できる',
      ],
    },
  ],
};
