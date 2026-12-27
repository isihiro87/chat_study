import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const landformsChat: HistoryChat = {
  id: 'geo2-landforms',
  icon: '⛰️',
  title: '地形から見た日本の特色',
  subtitle: '〜中2地理〜 山地・河川・海岸・海流の特徴',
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
      text: '環太平洋造山帯と日本の山地',
    },
    {
      type: 'narrator',
      text: '<strong>資料を読むポイント</strong><br/>山地から海までの距離に注目し、日本の川の傾きについて考えよう。',
    },
    {
      type: 'narrator',
      text: '日本列島は地球上でも特にダイナミックな場所に位置しています。なぜ日本には<ruby>火山<rp>(</rp><rt>かざん</rt><rp>)</rp></ruby>や<ruby>地震<rp>(</rp><rt>じしん</rt><rp>)</rp></ruby>が多いのか、地形の特色を見ていきましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '日本列島は<strong><span class="keyword"><ruby>環太平洋造山帯<rp>(</rp><rt>かんたいへいようぞうざんたい</rt><rp>)</rp></ruby></span></strong>に位置しているんだ。太平洋を取り囲むように<ruby>火山<rp>(</rp><rt>かざん</rt><rp>)</rp></ruby>や<ruby>地震<rp>(</rp><rt>じしん</rt><rp>)</rp></ruby>の多い地域が連なっていて、日本はまさにその上にあるんだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'だから日本は火山や地震が多いんですね！日本の地形はどんな感じなんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '日本の<ruby>国土<rp>(</rp><rt>こくど</rt><rp>)</rp></ruby>の<strong>約4分の3は<span class="keyword">山地</span>や<span class="keyword"><ruby>丘陵地<rp>(</rp><rt>きゅうりょうち</rt><rp>)</rp></ruby></span></strong>なんだ。<strong><span class="keyword">日本アルプス</span></strong>とよばれる<ruby>飛騨山脈<rp>(</rp><rt>ひださんみゃく</rt><rp>)</rp></ruby>・<ruby>木曽山脈<rp>(</rp><rt>きそさんみゃく</rt><rp>)</rp></ruby>・<ruby>赤石山脈<rp>(</rp><rt>あかいしさんみゃく</rt><rp>)</rp></ruby>など<ruby>険<rp>(</rp><rt>けわ</rt><rp>)</rp></ruby>しい山々がそびえているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '4分の3が山地！平地が少ないんですね',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'さらに、本州の中央部には<strong><span class="keyword">フォッサマグナ</span></strong>とよばれる大きな<ruby>地溝帯<rp>(</rp><rt>ちこうたい</rt><rp>)</rp></ruby>があるんだ。これは東日本と西日本の<ruby>地質<rp>(</rp><rt>ちしつ</rt><rp>)</rp></ruby>の境目になっているんだよ',
    },
    {
      type: 'image',
      src: '/images/geography/grade2/japan-features/landforms.png',
      alt: '日本の山地と地形の図',
      caption: '日本は国土の約4分の3が山地・丘陵地',
    },
    {
      type: 'summary-point',
      text: '日本は<span class="keyword">環太平洋造山帯</span>に位置し、火山・地震が多い',
    },
    {
      type: 'quiz',
      question: '日本列島が位置する、火山や地震が多い地帯を何というか？',
      options: [
        { letter: 'A', text: 'アルプス・ヒマラヤ造山帯', correct: false },
        { letter: 'B', text: '環太平洋造山帯', correct: true },
        { letter: 'C', text: 'フォッサマグナ', correct: false },
        { letter: 'D', text: '日本海溝', correct: false },
      ],
      explanation:
        '<strong>正解はB</strong>です。太平洋を取り囲むように<ruby>火山<rp>(</rp><rt>かざん</rt><rp>)</rp></ruby>や<ruby>地震<rp>(</rp><rt>じしん</rt><rp>)</rp></ruby>の多い地域が連なる帯です。',
    },
    {
      type: 'summary-point',
      text: '国土の<span class="keyword">約4分の3が山地</span>。<span class="keyword">フォッサマグナ</span>が東西の境目',
    },
    {
      type: 'quiz',
      question:
        '本州中央部に広がり、糸魚川静岡構造線を西の縁とする大きな溝状の地帯は？',
      options: [
        { letter: 'A', text: 'フォッサマグナ', correct: true },
        { letter: 'B', text: '中央構造線', correct: false },
        { letter: 'C', text: '糸魚川静岡構造線', correct: false },
        { letter: 'D', text: '日本海溝', correct: false },
      ],
      explanation:
        '<strong>正解はA</strong>です。フォッサマグナは本州中央部の大きな<ruby>地溝帯<rp>(</rp><rt>ちこうたい</rt><rp>)</rp></ruby>で、東西の<ruby>地質<rp>(</rp><rt>ちしつ</rt><rp>)</rp></ruby>の境目です。',
    },
    {
      type: 'date',
      text: '日本の河川と地形',
    },
    {
      type: 'narrator',
      text: '日本の<ruby>河川<rp>(</rp><rt>かせん</rt><rp>)</rp></ruby>には大陸の河川とは異なる特徴があります。その特徴と、河川がつくる地形を見ていきましょう。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '日本の川って、外国の川と何が違うんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '日本の河川は大陸の河川と比べて<strong><span class="keyword">距離が短く</span></strong>、<strong><span class="keyword">流れが急</span></strong>で、<strong><span class="keyword"><ruby>流域面積<rp>(</rp><rt>りゅういきめんせき</rt><rp>)</rp></ruby>が狭い</span></strong>のが特徴だよ。国土が細長くて、山地が海の近くまで迫っているからなんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '川が短くて急だと、どんな地形ができるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '河川が山地から<ruby>平地<rp>(</rp><rt>へいち</rt><rp>)</rp></ruby>に出るところには<strong><span class="keyword"><ruby>扇状地<rp>(</rp><rt>せんじょうち</rt><rp>)</rp></ruby></span></strong>が、<ruby>河口<rp>(</rp><rt>かこう</rt><rp>)</rp></ruby>付近には<strong><span class="keyword"><ruby>三角州<rp>(</rp><rt>さんかくす</rt><rp>)</rp></ruby></span></strong>ができるよ。扇状地は扇形に広がる地形で果樹園に利用されることが多く、三角州は低い平地で水田に使われてきたんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '川が平野や盆地もつくっているんですね！',
    },
    {
      type: 'summary-point',
      text: '日本の河川：<span class="keyword">短い・急流・流域面積が狭い</span>',
    },
    {
      type: 'quiz',
      question: '日本の河川の特徴として正しいものはどれ？',
      options: [
        { letter: 'A', text: '距離が長く流れがゆるやか', correct: false },
        { letter: 'B', text: '流域面積が広い', correct: false },
        { letter: 'C', text: '水量が一年中安定している', correct: false },
        { letter: 'D', text: '距離が短く流れが急', correct: true },
      ],
      explanation:
        '<strong>正解はD</strong>です。日本の<ruby>河川<rp>(</rp><rt>かせん</rt><rp>)</rp></ruby>は大陸と比べて距離が短く、流れが急で、<ruby>流域<rp>(</rp><rt>りゅういき</rt><rp>)</rp></ruby>面積が狭いのが特徴です。',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">扇状地</span>（山→平地）・<span class="keyword">三角州</span>（河口付近）など多様な地形',
    },
    {
      type: 'quiz',
      question: '河口付近にできる低い平地を何というか？',
      options: [
        { letter: 'A', text: '扇状地', correct: false },
        { letter: 'B', text: '台地', correct: false },
        { letter: 'C', text: '三角州', correct: true },
        { letter: 'D', text: '盆地', correct: false },
      ],
      explanation:
        '<strong>正解はC</strong>です。<ruby>河口<rp>(</rp><rt>かこう</rt><rp>)</rp></ruby>付近に<ruby>土砂<rp>(</rp><rt>どしゃ</rt><rp>)</rp></ruby>が<ruby>堆積<rp>(</rp><rt>たいせき</rt><rp>)</rp></ruby>してできる低い平地が<ruby>三角州<rp>(</rp><rt>さんかくす</rt><rp>)</rp></ruby>です。',
    },
    {
      type: 'comparison',
      title: '日本アルプスを西から東へ',
      rows: [
        ['西', '飛驒山脈（北アルプス）'],
        ['中央', '木曽山脈（中央アルプス）'],
        ['東', '赤石山脈（南アルプス）'],
      ],
    },
    {
      type: 'date',
      text: '日本の海岸と海流',
    },
    {
      type: 'narrator',
      text: '日本は海に囲まれた<ruby>島国<rp>(</rp><rt>しまぐに</rt><rp>)</rp></ruby>です。海岸や海流の特徴を見てみましょう。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '日本の海岸にはどんな種類があるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '代表的なのは<strong><span class="keyword">リアス海岸</span></strong>だね。山地が海に<ruby>沈<rp>(</rp><rt>しず</rt><rp>)</rp></ruby>んでできた入り組んだ海岸で、<ruby>三陸海岸<rp>(</rp><rt>さんりくかいがん</rt><rp>)</rp></ruby>や<ruby>志摩半島<rp>(</rp><rt>しまはんとう</rt><rp>)</rp></ruby>に見られるよ。ほかにも<strong><span class="keyword"><ruby>砂丘<rp>(</rp><rt>さきゅう</rt><rp>)</rp></ruby></span></strong>は<ruby>鳥取砂丘<rp>(</rp><rt>とっとりさきゅう</rt><rp>)</rp></ruby>が有名だね',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '日本の周りの海には、どんな海流が流れているんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<ruby>暖流<rp>(</rp><rt>だんりゅう</rt><rp>)</rp></ruby>の<strong><span class="keyword"><ruby>黒潮<rp>(</rp><rt>くろしお</rt><rp>)</rp></ruby></span></strong>（日本海流）と<strong><span class="keyword"><ruby>対馬海流<rp>(</rp><rt>つしまかいりゅう</rt><rp>)</rp></ruby></span></strong>、<ruby>寒流<rp>(</rp><rt>かんりゅう</rt><rp>)</rp></ruby>の<strong><span class="keyword"><ruby>親潮<rp>(</rp><rt>おやしお</rt><rp>)</rp></ruby></span></strong>（千島海流）とリマン海流が流れているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '暖流と寒流がぶつかるとどうなるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '暖流と寒流がぶつかる場所を<strong><span class="keyword"><ruby>潮目<rp>(</rp><rt>しおめ</rt><rp>)</rp></ruby></span></strong>というんだ。プランクトンが豊富に集まるから、それを食べる魚も集まって<strong>好漁場</strong>になるんだよ！',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'だから日本は昔から漁業が盛んなんですね！',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">リアス海岸</span>（三陸海岸など）・<span class="keyword">砂丘</span>（鳥取砂丘）など多様な海岸',
    },
    {
      type: 'quiz',
      question: '山地が海に沈んでできた、入り組んだ海岸地形を何というか？',
      options: [
        { letter: 'A', text: '砂丘', correct: false },
        { letter: 'B', text: 'リアス海岸', correct: true },
        { letter: 'C', text: '干潟', correct: false },
        { letter: 'D', text: '砂浜海岸', correct: false },
      ],
      explanation:
        '<strong>正解はB</strong>です。リアス海岸は<ruby>三陸海岸<rp>(</rp><rt>さんりくかいがん</rt><rp>)</rp></ruby>や<ruby>志摩半島<rp>(</rp><rt>しまはんとう</rt><rp>)</rp></ruby>に見られる、入り組んだ海岸地形です。',
    },
    {
      type: 'summary-point',
      text: '暖流（<span class="keyword">黒潮</span>・対馬海流）と寒流（<span class="keyword">親潮</span>）がぶつかる<span class="keyword">潮目</span>＝好漁場',
    },
    {
      type: 'quiz',
      question:
        '河川が山地から平地に出るところにできる扇形の地形を何というか？',
      options: [
        { letter: 'A', text: '扇状地', correct: true },
        { letter: 'B', text: '三角州', correct: false },
        { letter: 'C', text: '台地', correct: false },
        { letter: 'D', text: '盆地', correct: false },
      ],
      explanation:
        '<strong>正解はA「<ruby>扇状地<rp>(</rp><rt>せんじょうち</rt><rp>)</rp></ruby>」</strong>です。河川が山地から平地に出る所に<ruby>砂礫<rp>(</rp><rt>されき</rt><rp>)</rp></ruby>が扇形に<ruby>堆積<rp>(</rp><rt>たいせき</rt><rp>)</rp></ruby>してできます。河口付近にできるのは<ruby>三角州<rp>(</rp><rt>さんかくす</rt><rp>)</rp></ruby>です。',
    },
    {
      type: 'end',
      points: [
        '日本は<strong><ruby>環太平洋造山帯<rp>(</rp><rt>かんたいへいようぞうざんたい</rt><rp>)</rp></ruby></strong>に位置し、<ruby>火山<rp>(</rp><rt>かざん</rt><rp>)</rp></ruby>・<ruby>地震<rp>(</rp><rt>じしん</rt><rp>)</rp></ruby>が活発。国土の<strong>約4分の3が山地</strong>',
        '<strong>フォッサマグナ</strong>：本州中央部の大<ruby>地溝帯<rp>(</rp><rt>ちこうたい</rt><rp>)</rp></ruby>。東日本と西日本の地質の境目',
        '日本の河川：<strong>距離が短い・流れが急・<ruby>流域面積<rp>(</rp><rt>りゅういきめんせき</rt><rp>)</rp></ruby>が狭い</strong>。<ruby>扇状地<rp>(</rp><rt>せんじょうち</rt><rp>)</rp></ruby>・<ruby>三角州<rp>(</rp><rt>さんかくす</rt><rp>)</rp></ruby>などの地形をつくる',
        '<ruby>暖流<rp>(</rp><rt>だんりゅう</rt><rp>)</rp></ruby>（<strong><ruby>黒潮<rp>(</rp><rt>くろしお</rt><rp>)</rp></ruby></strong>・<ruby>対馬海流<rp>(</rp><rt>つしまかいりゅう</rt><rp>)</rp></ruby>）と<ruby>寒流<rp>(</rp><rt>かんりゅう</rt><rp>)</rp></ruby>（<strong><ruby>親潮<rp>(</rp><rt>おやしお</rt><rp>)</rp></ruby></strong>）がぶつかる<strong><ruby>潮目<rp>(</rp><rt>しおめ</rt><rp>)</rp></ruby></strong>は好漁場',
      ],
    },
  ],
};
