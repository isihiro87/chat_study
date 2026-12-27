import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const hokkaidoChat: HistoryChat = {
  id: 'geo2-hokkaido',
  icon: '🦌',
  title: '北海道地方',
  subtitle: '〜中2地理〜 亜寒帯気候・アイヌ・大規模農業・酪農・観光',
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
      text: '広大な土地と亜寒帯気候',
    },
    {
      type: 'image',
      src: '/images/geography/grade2/japan-regions/hokkaido-overview.jpeg',
      alt: '北海道地方の地図',
      caption: '北海道地方の全体図',
    },
    {
      type: 'narrator',
      text: '<ruby>北海道<rp>(</rp><rt>ほっかいどう</rt><rp>)</rp></ruby>は日本の<ruby>面積<rp>(</rp><rt>めんせき</rt><rp>)</rp></ruby>の約22%を<ruby>占<rp>(</rp><rt>し</rt><rp>)</rp></ruby>める広大な地域です。厳しい<ruby>寒<rp>(</rp><rt>さむ</rt><rp>)</rp></ruby>さとどう向き合っているか見てみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '北海道は日本で唯一<strong><span class="keyword"><ruby>亜寒帯<rp>(</rp><rt>あかんたい</rt><rp>)</rp></ruby>（<ruby>冷帯<rp>(</rp><rt>れいたい</rt><rp>)</rp></ruby>）<ruby>気候<rp>(</rp><rt>きこう</rt><rp>)</rp></ruby></span></strong>に<ruby>属<rp>(</rp><rt>ぞく</rt><rp>)</rp></ruby>しているんだ。冬は<ruby>内陸<rp>(</rp><rt>ないりく</rt><rp>)</rp></ruby>部で<ruby>氷点下<rp>(</rp><rt>ひょうてんか</rt><rp>)</rp></ruby>20度以下になることもあるよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'マイナス20度！どうやって暮らしているんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<strong><ruby>二重窓<rp>(</rp><rt>にじゅうまど</rt><rp>)</rp></ruby></strong>や<strong><ruby>断熱材<rp>(</rp><rt>だんねつざい</rt><rp>)</rp></ruby></strong>で寒さを防いでいるよ。道路には<strong>ロードヒーティング</strong>（<ruby>融雪<rp>(</rp><rt>ゆうせつ</rt><rp>)</rp></ruby>装置）もあるんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '北海道は<ruby>梅雨<rp>(</rp><rt>つゆ</rt><rp>)</rp></ruby>がないって本当ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '本当だよ！梅雨がなくて<ruby>台風<rp>(</rp><rt>たいふう</rt><rp>)</rp></ruby>の<ruby>影響<rp>(</rp><rt>えいきょう</rt><rp>)</rp></ruby>も少ないから、夏は比較的すごしやすいんだ',
    },
    {
      type: 'image',
      src: '/images/geography/grade2/japan-regions/hokkaido-climate.png',
      alt: '北海道地方の気候と暮らしの工夫の図',
      caption: '亜寒帯気候と二重窓・断熱材・ロードヒーティング',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">亜寒帯気候</span>で冬は厳しい寒さ。二重窓・断熱材・ロードヒーティングで対策。梅雨なし',
    },
    {
      type: 'quiz',
      question: '北海道が属する気候帯はどれ？',
      options: [
        { letter: 'A', text: '温帯', correct: false },
        { letter: 'B', text: '亜寒帯（冷帯）', correct: true },
        { letter: 'C', text: '亜熱帯', correct: false },
        { letter: 'D', text: '熱帯', correct: false },
      ],
      explanation:
        '<strong>正解はB「<ruby>亜寒帯<rp>(</rp><rt>あかんたい</rt><rp>)</rp></ruby>（<ruby>冷帯<rp>(</rp><rt>れいたい</rt><rp>)</rp></ruby>）」</strong>です。冬は<ruby>氷点下<rp>(</rp><rt>ひょうてんか</rt><rp>)</rp></ruby>20度以下になることもあり、<ruby>梅雨<rp>(</rp><rt>つゆ</rt><rp>)</rp></ruby>がないのが特徴です。',
    },
    {
      type: 'date',
      text: '水産資源とアイヌの歴史',
    },
    {
      type: 'narrator',
      text: '北海道の豊かな<ruby>水産資源<rp>(</rp><rt>すいさんしげん</rt><rp>)</rp></ruby>と、先住民族アイヌの<ruby>歴史<rp>(</rp><rt>れきし</rt><rp>)</rp></ruby>を学びましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '北海道は<ruby>漁業<rp>(</rp><rt>ぎょぎょう</rt><rp>)</rp></ruby>が盛んで、さけ・ほたて・<ruby>昆布<rp>(</rp><rt>こんぶ</rt><rp>)</rp></ruby>・いかなどが<ruby>水揚<rp>(</rp><rt>みずあ</rt><rp>)</rp></ruby>げされているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'アイヌの人たちのことも教えてください',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword">アイヌ</span></strong>の人々は北海道にもともと暮らしていた<ruby>先住民族<rp>(</rp><rt>せんじゅうみんぞく</rt><rp>)</rp></ruby>で、独自の言語・文化・<ruby>自然観<rp>(</rp><rt>しぜんかん</rt><rp>)</rp></ruby>を持っていたんだ。<ruby>明治<rp>(</rp><rt>めいじ</rt><rp>)</rp></ruby>時代以降、<ruby>開拓<rp>(</rp><rt>かいたく</rt><rp>)</rp></ruby>が進む中で土地や文化が<ruby>奪<rp>(</rp><rt>うば</rt><rp>)</rp></ruby>われた歴史があるよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '今はアイヌの文化を守る取り組みはあるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '2020年に<ruby>白老<rp>(</rp><rt>しらおい</rt><rp>)</rp></ruby>町に<strong><span class="keyword">ウポポイ（<ruby>民族共生象徴空間<rp>(</rp><rt>みんぞくきょうせいしょうちょうくうかん</rt><rp>)</rp></ruby>）</span></strong>が開設されて、アイヌ文化の<ruby>保存<rp>(</rp><rt>ほぞん</rt><rp>)</rp></ruby>・<ruby>継承<rp>(</rp><rt>けいしょう</rt><rp>)</rp></ruby>が進められているんだ',
    },
    {
      type: 'summary-point',
      text: '豊かな<span class="keyword">水産資源</span>。<span class="keyword">アイヌ</span>文化の継承（<span class="keyword">ウポポイ</span>）',
    },
    {
      type: 'quiz',
      question:
        '北海道白老町にある、国立アイヌ民族博物館や国立民族共生公園などを含む施設全体の愛称は？',
      options: [
        { letter: 'A', text: 'ウポポイ（民族共生象徴空間）', correct: true },
        { letter: 'B', text: '国立アイヌ民族博物館', correct: false },
        { letter: 'C', text: 'アイヌ文化交流センター', correct: false },
        { letter: 'D', text: '北海道開拓記念館', correct: false },
      ],
      explanation:
        '<strong>正解はA「ウポポイ（<ruby>民族共生象徴空間<rp>(</rp><rt>みんぞくきょうせいしょうちょうくうかん</rt><rp>)</rp></ruby>）」</strong>です。アイヌの<ruby>歴史<rp>(</rp><rt>れきし</rt><rp>)</rp></ruby>や文化を学べる<ruby>施設<rp>(</rp><rt>しせつ</rt><rp>)</rp></ruby>として2020年に開設されました。',
    },
    {
      type: 'date',
      text: '大規模農業と酪農',
    },
    {
      type: 'narrator',
      text: '北海道の広大な土地を生かした<ruby>農業<rp>(</rp><rt>のうぎょう</rt><rp>)</rp></ruby>を見てみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>石狩平野<rp>(</rp><rt>いしかりへいや</rt><rp>)</rp></ruby>では<strong><span class="keyword"><ruby>客土<rp>(</rp><rt>きゃくど</rt><rp>)</rp></ruby></span></strong>（よその土を運んでくる土地改良）と<ruby>品種改良<rp>(</rp><rt>ひんしゅかいりょう</rt><rp>)</rp></ruby>で<ruby>稲作<rp>(</rp><rt>いなさく</rt><rp>)</rp></ruby>が発展したんだ。もともとは<ruby>泥炭地<rp>(</rp><rt>でいたんち</rt><rp>)</rp></ruby>で稲作に向いていなかったんだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'よその土を運んできたんですか！大変な<ruby>努力<rp>(</rp><rt>どりょく</rt><rp>)</rp></ruby>ですね',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<ruby>十勝平野<rp>(</rp><rt>とかちへいや</rt><rp>)</rp></ruby>では<strong><span class="keyword"><ruby>輪作<rp>(</rp><rt>りんさく</rt><rp>)</rp></ruby></span></strong>が行われているよ。じゃがいも→<ruby>小麦<rp>(</rp><rt>こむぎ</rt><rp>)</rp></ruby>→てんさい→<ruby>豆類<rp>(</rp><rt>まめるい</rt><rp>)</rp></ruby>のように作物を順番に変えて、土地の力を回復させるんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '<ruby>根釧台地<rp>(</rp><rt>こんせんだいち</rt><rp>)</rp></ruby>の<ruby>酪農<rp>(</rp><rt>らくのう</rt><rp>)</rp></ruby>も有名ですよね？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '根釧台地は<ruby>冷涼<rp>(</rp><rt>れいりょう</rt><rp>)</rp></ruby>で<ruby>霧<rp>(</rp><rt>きり</rt><rp>)</rp></ruby>が多いから<ruby>畑作<rp>(</rp><rt>はたさく</rt><rp>)</rp></ruby>に向かないんだ。その代わり広大な<ruby>牧草地<rp>(</rp><rt>ぼくそうち</rt><rp>)</rp></ruby>で<strong><ruby>酪農<rp>(</rp><rt>らくのう</rt><rp>)</rp></ruby></strong>が盛んで、<ruby>生乳<rp>(</rp><rt>せいにゅう</rt><rp>)</rp></ruby>の生産量は<strong>日本一</strong>だよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'てんさいって何ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'てんさいは<ruby>砂糖<rp>(</rp><rt>さとう</rt><rp>)</rp></ruby>の<ruby>原料<rp>(</rp><rt>げんりょう</rt><rp>)</rp></ruby>になる作物だよ。<ruby>沖縄<rp>(</rp><rt>おきなわ</rt><rp>)</rp></ruby>のさとうきびと並んで日本の砂糖を<ruby>支<rp>(</rp><rt>ささ</rt><rp>)</rp></ruby>えているんだ',
    },
    {
      type: 'image',
      src: '/images/geography/grade2/japan-regions/hokkaido-agriculture.png',
      alt: '北海道地方の農業と観光の図',
      caption: '石狩平野の稲作・十勝平野の輪作・根釧台地の酪農',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">石狩平野</span>の稲作（<span class="keyword">客土</span>）、<span class="keyword">十勝平野</span>の<span class="keyword">輪作</span>、<span class="keyword">根釧台地</span>の<span class="keyword">酪農</span>（生乳日本一）',
    },
    {
      type: 'comparison',
      title: '北海道の農業地域',
      rows: [
        ['十勝平野', '小麦・てんさい・じゃがいもなどの畑作'],
        ['根釧台地', '乳牛を飼育する酪農'],
        ['石狩平野', '稲作'],
      ],
    },
    {
      type: 'quiz',
      question:
        '十勝平野で行われている、作物を順番に変えて栽培する方法を何というか？',
      options: [
        { letter: 'A', text: '二毛作', correct: false },
        { letter: 'B', text: '混合農業', correct: false },
        { letter: 'C', text: '促成栽培', correct: false },
        { letter: 'D', text: '輪作', correct: true },
      ],
      explanation:
        '<strong>正解はD「<ruby>輪作<rp>(</rp><rt>りんさく</rt><rp>)</rp></ruby>」</strong>です。じゃがいも→小麦→てんさい→豆類のように作物を順番に変えて、土地の力を回復させる<ruby>農法<rp>(</rp><rt>のうほう</rt><rp>)</rp></ruby>です。',
    },
    {
      type: 'date',
      text: 'ブランド化と観光',
    },
    {
      type: 'narrator',
      text: '北海道は食のブランド化と豊かな<ruby>自然<rp>(</rp><rt>しぜん</rt><rp>)</rp></ruby>を生かした<ruby>観光<rp>(</rp><rt>かんこう</rt><rp>)</rp></ruby>にも力を入れています。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<ruby>夕張<rp>(</rp><rt>ゆうばり</rt><rp>)</rp></ruby>メロンや<ruby>富良野<rp>(</rp><rt>ふらの</rt><rp>)</rp></ruby>のラベンダーなど、<ruby>地域<rp>(</rp><rt>ちいき</rt><rp>)</rp></ruby>の<ruby>特産品<rp>(</rp><rt>とくさんひん</rt><rp>)</rp></ruby>を<strong>ブランド化</strong>して<ruby>付加価値<rp>(</rp><rt>ふかかち</rt><rp>)</rp></ruby>を高めているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '夕張メロン、おいしいですよね！観光も人気ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<ruby>知床<rp>(</rp><rt>しれとこ</rt><rp>)</rp></ruby>は<strong>世界<ruby>自然遺産<rp>(</rp><rt>しぜんいさん</rt><rp>)</rp></ruby></strong>に登録されていて、<strong><span class="keyword">エコツーリズム</span></strong>（自然を守りながら観光を楽しむ）が推進されているんだ。自然と観光の<ruby>両立<rp>(</rp><rt>りょうりつ</rt><rp>)</rp></ruby>を目指しているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '<ruby>知床<rp>(</rp><rt>しれとこ</rt><rp>)</rp></ruby>には<ruby>流氷<rp>(</rp><rt>りゅうひょう</rt><rp>)</rp></ruby>も来るんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: 'そうだよ。オホーツク海から冬に<strong><span class="keyword"><ruby>流氷<rp>(</rp><rt>りゅうひょう</rt><rp>)</rp></ruby></span></strong>が<ruby>押<rp>(</rp><rt>お</rt><rp>)</rp></ruby>し<ruby>寄<rp>(</rp><rt>よ</rt><rp>)</rp></ruby>せるんだ。流氷が<ruby>溶<rp>(</rp><rt>と</rt><rp>)</rp></ruby>けるときに<ruby>栄養分<rp>(</rp><rt>えいようぶん</rt><rp>)</rp></ruby>を海に<ruby>放出<rp>(</rp><rt>ほうしゅつ</rt><rp>)</rp></ruby>して、プランクトンが大量発生するんだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '流氷が<ruby>生態系<rp>(</rp><rt>せいたいけい</rt><rp>)</rp></ruby>を<ruby>支<rp>(</rp><rt>ささ</rt><rp>)</rp></ruby>えているんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'ただ、<ruby>地球温暖化<rp>(</rp><rt>ちきゅうおんだんか</rt><rp>)</rp></ruby>の<ruby>影響<rp>(</rp><rt>えいきょう</rt><rp>)</rp></ruby>で流氷が<ruby>減少<rp>(</rp><rt>げんしょう</rt><rp>)</rp></ruby>しているのが<ruby>心配<rp>(</rp><rt>しんぱい</rt><rp>)</rp></ruby>されているんだ。知床の<ruby>生態系<rp>(</rp><rt>せいたいけい</rt><rp>)</rp></ruby>や<ruby>観光<rp>(</rp><rt>かんこう</rt><rp>)</rp></ruby>への<ruby>影響<rp>(</rp><rt>えいきょう</rt><rp>)</rp></ruby>が<ruby>懸念<rp>(</rp><rt>けねん</rt><rp>)</rp></ruby>されているよ',
    },
    {
      type: 'image',
      src: '/images/geography/grade2/japan-regions/drift-ice.jpeg',
      alt: 'オホーツク海の流氷のイラスト',
      caption: 'オホーツク海の流氷 — 流氷の下にプランクトンが豊富',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '北海道は自然も文化も農業も魅力がいっぱいですね！',
    },
    {
      type: 'summary-point',
      text: '食の<span class="keyword">ブランド化</span>で付加価値向上。<span class="keyword">知床</span>の世界自然遺産と<span class="keyword">エコツーリズム</span>。<span class="keyword">流氷</span>の減少が課題',
    },
    {
      type: 'quiz',
      question:
        '北海道の石狩平野で、泥炭地を稲作に適した土壌に変えた土地改良は？',
      options: [
        { letter: 'A', text: '埋め立て', correct: false },
        { letter: 'B', text: '干拓', correct: false },
        { letter: 'C', text: '客土', correct: true },
        { letter: 'D', text: '開墾', correct: false },
      ],
      explanation:
        '<strong>正解はC「<ruby>客土<rp>(</rp><rt>きゃくど</rt><rp>)</rp></ruby>」</strong>です。よその土を運んでくる土地改良の方法で、<ruby>石狩平野<rp>(</rp><rt>いしかりへいや</rt><rp>)</rp></ruby>の<ruby>泥炭地<rp>(</rp><rt>でいたんち</rt><rp>)</rp></ruby>を稲作に適した土地に変えました。',
    },
    {
      type: 'end',
      points: [
        '<strong><ruby>亜寒帯<rp>(</rp><rt>あかんたい</rt><rp>)</rp></ruby>気候</strong>で冬は厳しい寒さ。<ruby>二重窓<rp>(</rp><rt>にじゅうまど</rt><rp>)</rp></ruby>・ロードヒーティングで対策',
        '<strong>アイヌ</strong>文化の<ruby>継承<rp>(</rp><rt>けいしょう</rt><rp>)</rp></ruby>（<strong>ウポポイ</strong>）。豊かな<ruby>水産資源<rp>(</rp><rt>すいさんしげん</rt><rp>)</rp></ruby>',
        '<strong><ruby>石狩平野<rp>(</rp><rt>いしかりへいや</rt><rp>)</rp></ruby></strong>の稲作（<ruby>客土<rp>(</rp><rt>きゃくど</rt><rp>)</rp></ruby>）、<strong><ruby>十勝平野<rp>(</rp><rt>とかちへいや</rt><rp>)</rp></ruby></strong>の<ruby>輪作<rp>(</rp><rt>りんさく</rt><rp>)</rp></ruby>、<strong><ruby>根釧台地<rp>(</rp><rt>こんせんだいち</rt><rp>)</rp></ruby></strong>の<ruby>酪農<rp>(</rp><rt>らくのう</rt><rp>)</rp></ruby>',
        '食の<strong>ブランド化</strong>と<strong><ruby>知床<rp>(</rp><rt>しれとこ</rt><rp>)</rp></ruby></strong>の<strong>エコツーリズム</strong>。<strong><ruby>流氷<rp>(</rp><rt>りゅうひょう</rt><rp>)</rp></ruby></strong>の<ruby>減少<rp>(</rp><rt>げんしょう</rt><rp>)</rp></ruby>が課題',
      ],
    },
  ],
};
