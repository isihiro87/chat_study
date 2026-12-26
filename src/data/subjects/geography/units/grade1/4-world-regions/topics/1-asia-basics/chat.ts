import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const asiaBasicsChat: HistoryChat = {
  id: 'geo1-asia-basics',
  icon: '🏯',
  title: 'アジア州(1) 自然・文化・NIES',
  subtitle: '〜中1地理〜 季節風・ヒマラヤ山脈・チベット高原・アジアNIES',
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
      text: 'アジア州の自然と文化',
    },
    {
      type: 'narrator',
      text: 'アジア<ruby>州<rp>(</rp><rt>しゅう</rt><rp>)</rp></ruby>は世界で最も広く、人口も最も多い地域です。まずは気候や文化の特徴を見てみましょう。',
    },
    {
      type: 'narrator',
      text: '<strong>資料を読むポイント</strong><br/>夏と冬で、海と大陸の間を吹く風の向きはどう変わるかな？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'アジア州の気候に大きく<ruby>影響<rp>(</rp><rt>えいきょう</rt><rp>)</rp></ruby>しているのが、<strong><span class="keyword"><ruby>季節風<rp>(</rp><rt>きせつふう</rt><rp>)</rp></ruby>（モンスーン）</span></strong>だよ。夏は海から<ruby>大陸<rp>(</rp><rt>たいりく</rt><rp>)</rp></ruby>に向かって<ruby>湿<rp>(</rp><rt>しめ</rt><rp>)</rp></ruby>った風が<ruby>吹<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>き、冬は大陸から海に向かって<ruby>乾<rp>(</rp><rt>かわ</rt><rp>)</rp></ruby>いた風が吹くんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '季節によって風の向きが変わるんですね。それが<ruby>雨季<rp>(</rp><rt>うき</rt><rp>)</rp></ruby>と<ruby>乾季<rp>(</rp><rt>かんき</rt><rp>)</rp></ruby>を生むんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'その通り！だから東アジアや南アジアでは<ruby>稲作<rp>(</rp><rt>いなさく</rt><rp>)</rp></ruby>が<ruby>盛<rp>(</rp><rt>さか</rt><rp>)</rp></ruby>んなんだよ。アジアには<ruby>仏教<rp>(</rp><rt>ぶっきょう</rt><rp>)</rp></ruby>・イスラーム・ヒンドゥー<ruby>教<rp>(</rp><rt>きょう</rt><rp>)</rp></ruby>など多様な<ruby>宗教<rp>(</rp><rt>しゅうきょう</rt><rp>)</rp></ruby>があるのも特徴だね',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '<ruby>華人<rp>(</rp><rt>かじん</rt><rp>)</rp></ruby>っていう言葉も聞いたことがあるんですが、どういう人たちですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword">華人</span></strong>は中国系の人々のことだよ。東南アジアを中心にたくさん暮らしていて、<ruby>商業<rp>(</rp><rt>しょうぎょう</rt><rp>)</rp></ruby>や<ruby>貿易<rp>(</rp><rt>ぼうえき</rt><rp>)</rp></ruby>で大きな<ruby>影響力<rp>(</rp><rt>えいきょうりょく</rt><rp>)</rp></ruby>を持っているんだ',
    },
    {
      type: 'image',
      src: '/images/geography/grade1/world-regions/asia-monsoon-map.png',
      alt: 'アジアの季節風と地形',
      caption:
        '夏と冬で風向きが変わるモンスーン。ヒマラヤ山脈・主要河川・NIESの位置',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">季節風（モンスーン）</span>が気候を左右。<span class="keyword">多様な宗教・言語</span>と<span class="keyword">華人</span>の影響が特徴',
    },
    {
      type: 'quiz',
      question:
        'アジアの気候に大きく影響する、季節によって風向きが変わる風を何という？',
      options: [
        { letter: 'A', text: '偏西風', correct: false },
        { letter: 'B', text: '季節風（モンスーン）', correct: true },
        { letter: 'C', text: '貿易風', correct: false },
        { letter: 'D', text: 'フェーン', correct: false },
      ],
      explanation:
        '<strong>正解はB</strong>です。<ruby>季節風<rp>(</rp><rt>きせつふう</rt><rp>)</rp></ruby>（モンスーン）は夏と冬で風向きが変わり、アジアの<ruby>雨季<rp>(</rp><rt>うき</rt><rp>)</rp></ruby>と<ruby>乾季<rp>(</rp><rt>かんき</rt><rp>)</rp></ruby>を生みます。',
    },
    {
      type: 'date',
      text: 'ヒマラヤ山脈とチベット高原〜世界の屋根〜',
    },
    {
      type: 'narrator',
      text: 'アジア<ruby>州<rp>(</rp><rt>しゅう</rt><rp>)</rp></ruby>の<ruby>地形<rp>(</rp><rt>ちけい</rt><rp>)</rp></ruby>の中でも特に重要な「世界の<ruby>屋根<rp>(</rp><rt>やね</rt><rp>)</rp></ruby>」について、くわしく見てみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'アジア州には<strong><span class="keyword">ヒマラヤ山脈</span></strong>という世界最大の山脈があるよ。世界最高峰のエベレスト（<ruby>標高<rp>(</rp><rt>ひょうこう</rt><rp>)</rp></ruby>約8849m）もここにあるんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '8849m！ 想像できないくらい高いですね。チベット<ruby>高原<rp>(</rp><rt>こうげん</rt><rp>)</rp></ruby>っていうのも聞いたことがあるんですが…',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<strong><span class="keyword">チベット高原</span></strong>はヒマラヤ山脈の北側に広がる標高4000m以上の<ruby>広大<rp>(</rp><rt>こうだい</rt><rp>)</rp></ruby>な高原だよ。これらをまとめて<strong>「<span class="keyword">世界の屋根</span>」</strong>とよぶんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'この高い山がアジアの川にも<ruby>関係<rp>(</rp><rt>かんけい</rt><rp>)</rp></ruby>しているんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'そうなんだ！ヒマラヤ山脈やチベット高原の雪<ruby>解<rp>(</rp><rt>ど</rt><rp>)</rp></ruby>け水が<strong><ruby>黄河<rp>(</rp><rt>こうが</rt><rp>)</rp></ruby></strong>・<strong><ruby>長江<rp>(</rp><rt>ちょうこう</rt><rp>)</rp></ruby></strong>・<strong><ruby>メコン川<rp>(</rp><rt>めこんがわ</rt><rp>)</rp></ruby></strong>・<strong><ruby>ガンジス川<rp>(</rp><rt>がんじすがわ</rt><rp>)</rp></ruby></strong>・<strong><ruby>インダス川<rp>(</rp><rt>いんだすがわ</rt><rp>)</rp></ruby></strong>などアジアの主要な<ruby>河川<rp>(</rp><rt>かせん</rt><rp>)</rp></ruby>の<ruby>水源<rp>(</rp><rt>すいげん</rt><rp>)</rp></ruby>になっているんだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '「世界の屋根」から流れ出た水が何億人もの生活を<ruby>支<rp>(</rp><rt>ささ</rt><rp>)</rp></ruby>えているんですね！',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">ヒマラヤ山脈</span>・<span class="keyword">チベット高原</span>=「世界の屋根」。アジアの主要河川の水源',
    },
    {
      type: 'quiz',
      question: 'ヒマラヤ山脈やチベット高原をまとめて何とよぶ？',
      options: [
        { letter: 'A', text: '世界の屋根', correct: true },
        { letter: 'B', text: '世界の壁', correct: false },
        { letter: 'C', text: '世界の庭', correct: false },
        { letter: 'D', text: '世界の柱', correct: false },
      ],
      explanation:
        '<strong>正解はA</strong>です。ヒマラヤ<ruby>山脈<rp>(</rp><rt>さんみゃく</rt><rp>)</rp></ruby>とチベット<ruby>高原<rp>(</rp><rt>こうげん</rt><rp>)</rp></ruby>は「世界の<ruby>屋根<rp>(</rp><rt>やね</rt><rp>)</rp></ruby>」とよばれます。',
    },
    {
      type: 'date',
      text: 'アジアNIESの発展',
    },
    {
      type: 'narrator',
      text: '1970年代以降、急速な<ruby>経済成長<rp>(</rp><rt>けいざいせいちょう</rt><rp>)</rp></ruby>をとげた国・地域について学びましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword">アジアNIES（<ruby>新興工業経済地域<rp>(</rp><rt>しんこうこうぎょうけいざいちいき</rt><rp>)</rp></ruby>）</span></strong>って聞いたことはある？<strong><ruby>韓国<rp>(</rp><rt>かんこく</rt><rp>)</rp></ruby></strong>・<strong>シンガポール</strong>・<strong><ruby>台湾<rp>(</rp><rt>たいわん</rt><rp>)</rp></ruby></strong>・<strong>ホンコン</strong>の4つの国・地域のことだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'どうしてこの4つが特別に<ruby>呼<rp>(</rp><rt>よ</rt><rp>)</rp></ruby>ばれているんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '1970年代から<strong><span class="keyword">ハイテク<ruby>産業<rp>(</rp><rt>さんぎょう</rt><rp>)</rp></ruby></span></strong>（<ruby>半導体<rp>(</rp><rt>はんどうたい</rt><rp>)</rp></ruby>・<ruby>電子機器<rp>(</rp><rt>でんしきき</rt><rp>)</rp></ruby>など）を中心に急速に<ruby>工業化<rp>(</rp><rt>こうぎょうか</rt><rp>)</rp></ruby>して、<ruby>先進国<rp>(</rp><rt>せんしんこく</rt><rp>)</rp></ruby>に<ruby>迫<rp>(</rp><rt>せま</rt><rp>)</rp></ruby>る<ruby>経済発展<rp>(</rp><rt>けいざいはってん</rt><rp>)</rp></ruby>をとげたからなんだ！',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'シンガポールは小さな国なのに、すごいですね',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'シンガポールは<ruby>貿易<rp>(</rp><rt>ぼうえき</rt><rp>)</rp></ruby>の中<ruby>継地<rp>(</rp><rt>けいち</rt><rp>)</rp></ruby>として発展し、金<ruby>融<rp>(</rp><rt>ゆう</rt><rp>)</rp></ruby>や<ruby>観光<rp>(</rp><rt>かんこう</rt><rp>)</rp></ruby>でも世界有数の国になっているよ。小さくても<ruby>戦略的<rp>(</rp><rt>せんりゃくてき</rt><rp>)</rp></ruby>に発展した好例だね',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">アジアNIES</span>：韓国・シンガポール・台湾・ホンコン。ハイテク産業で急成長',
    },
    {
      type: 'comparison',
      title: '人口が集中する地域と大河',
      rows: [
        ['東アジア', '長江の下流域など'],
        ['南アジア', 'ガンジス川の流域など'],
      ],
    },
    {
      type: 'quiz',
      question: 'アジアNIESに含まれない国・地域はどれか？',
      options: [
        { letter: 'A', text: '韓国', correct: false },
        { letter: 'B', text: 'シンガポール', correct: false },
        { letter: 'C', text: '台湾', correct: false },
        { letter: 'D', text: 'タイ', correct: true },
      ],
      explanation:
        '<strong>正解はD「タイ」</strong>です。アジアNIESは韓国・シンガポール・台湾・ホンコンの4つの国・地域を指します。タイはASEANの加盟国です。',
    },
    {
      type: 'end',
      points: [
        '<strong><ruby>季節風<rp>(</rp><rt>きせつふう</rt><rp>)</rp></ruby>（モンスーン）</strong>がアジアの気候に大きく影響。多様な<ruby>宗教<rp>(</rp><rt>しゅうきょう</rt><rp>)</rp></ruby>・言語と<strong>華人</strong>の存在',
        '<strong>ヒマラヤ山脈</strong>・<strong>チベット高原</strong>=「世界の屋根」。アジアの主要河川の<ruby>水源<rp>(</rp><rt>すいげん</rt><rp>)</rp></ruby>',
        '<strong>アジアNIES</strong>：韓国・シンガポール・台湾・ホンコン。ハイテク産業で急成長',
      ],
    },
  ],
};
