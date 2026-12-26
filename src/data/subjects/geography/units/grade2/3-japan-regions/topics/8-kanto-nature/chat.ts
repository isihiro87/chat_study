import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const kantoNatureChat: HistoryChat = {
  id: 'geo2-kt-nature',
  icon: '🏔️',
  title: '関東の自然と東京',
  subtitle:
    '〜中2地理〜 関東平野・関東ローム層・ヒートアイランド・世界都市東京',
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
      text: '関東平野と自然環境',
    },
    {
      type: 'image',
      src: '/images/geography/grade2/japan-regions/kanto-overview.jpeg',
      alt: '関東地方の地図',
      caption: '関東地方の全体図',
    },
    {
      type: 'narrator',
      text: '日本最大の<ruby>関東平野<rp>(</rp><rt>かんとうへいや</rt><rp>)</rp></ruby>と、<ruby>都市<rp>(</rp><rt>とし</rt><rp>)</rp></ruby>ならではの<ruby>環境問題<rp>(</rp><rt>かんきょうもんだい</rt><rp>)</rp></ruby>について見てみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '関東地方には日本最大の<strong><span class="keyword">関東平野</span></strong>が広がっているよ。台地は<strong><span class="keyword"><ruby>関東<rp>(</rp><rt>かんとう</rt><rp>)</rp></ruby>ローム<ruby>層<rp>(</rp><rt>そう</rt><rp>)</rp></ruby></span></strong>という<ruby>火山灰<rp>(</rp><rt>かざんばい</rt><rp>)</rp></ruby>が<ruby>堆積<rp>(</rp><rt>たいせき</rt><rp>)</rp></ruby>した赤土に<ruby>覆<rp>(</rp><rt>おお</rt><rp>)</rp></ruby>われているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '九州のシラス台地と同じように<ruby>火山灰<rp>(</rp><rt>かざんばい</rt><rp>)</rp></ruby>でできているんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'いい比較だね！関東ローム層は水はけがよいから<ruby>畑作<rp>(</rp><rt>はたさく</rt><rp>)</rp></ruby>に利用されているよ。都市部では<strong><span class="keyword">ヒートアイランド<ruby>現象<rp>(</rp><rt>げんしょう</rt><rp>)</rp></ruby></span></strong>も問題になっているんだ',
    },
    {
      type: 'image',
      src: '/images/geography/grade2/japan-regions/kanto-plain-loam.jpeg',
      alt: '関東平野とローム層の断面図',
      caption: '関東平野の地形断面図 — 火山灰が堆積した関東ローム層',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'ヒートアイランド現象って、都市部の気温が高くなることですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'その通り！アスファルトやコンクリートが<ruby>太陽<rp>(</rp><rt>たいよう</rt><rp>)</rp></ruby>の熱を<ruby>吸収<rp>(</rp><rt>きゅうしゅう</rt><rp>)</rp></ruby>し、エアコンの<ruby>排熱<rp>(</rp><rt>はいねつ</rt><rp>)</rp></ruby>も加わって、<ruby>郊外<rp>(</rp><rt>こうがい</rt><rp>)</rp></ruby>より気温が高くなるんだ。<ruby>猛暑日<rp>(</rp><rt>もうしょび</rt><rp>)</rp></ruby>やゲリラ<ruby>豪雨<rp>(</rp><rt>ごうう</rt><rp>)</rp></ruby>の原因にもなっているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '関東地方にはどんな川が流れていますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword"><ruby>利根川<rp>(</rp><rt>とねがわ</rt><rp>)</rp></ruby></span></strong>は<ruby>流域<rp>(</rp><rt>りゅういき</rt><rp>)</rp></ruby>面積が日本最大の川だよ。関東平野を流れて太平洋にそそいでいるんだ。南部は<strong><span class="keyword"><ruby>黒潮<rp>(</rp><rt>くろしお</rt><rp>)</rp></ruby></span></strong>（暖流）の影響で冬でも比較的温暖だよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '冬の関東地方には何か特徴的な風がありますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '冬には<strong><span class="keyword">からっ風</span></strong>という冷たい北西の<ruby>季節風<rp>(</rp><rt>きせつふう</rt><rp>)</rp></ruby>が吹くんだ。<ruby>乾燥<rp>(</rp><rt>かんそう</rt><rp>)</rp></ruby>した冷たい風で、関東地方の冬の特徴だよ',
    },
    {
      type: 'image',
      src: '/images/geography/grade2/japan-regions/kanto-plain.png',
      alt: '関東地方の地形と世界都市・東京の図',
      caption: '関東平野とヒートアイランド現象・世界都市東京',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">関東平野</span>は日本最大。<span class="keyword">関東ローム層</span>（火山灰の赤土）で畑作。<span class="keyword">利根川</span>は流域面積日本最大。<span class="keyword">ヒートアイランド現象</span>で都市部の気温上昇が問題',
    },
    {
      type: 'quiz',
      question: '関東平野の台地を覆う火山灰が堆積した赤土の層を何というか？',
      options: [
        { letter: 'A', text: '関東ローム層', correct: true },
        { letter: 'B', text: 'シラス台地', correct: false },
        { letter: 'C', text: '洪積台地', correct: false },
        { letter: 'D', text: 'ローム台地', correct: false },
      ],
      explanation:
        '<strong>正解はA「<ruby>関東<rp>(</rp><rt>かんとう</rt><rp>)</rp></ruby>ローム<ruby>層<rp>(</rp><rt>そう</rt><rp>)</rp></ruby>」</strong>です。<ruby>火山灰<rp>(</rp><rt>かざんばい</rt><rp>)</rp></ruby>が<ruby>堆積<rp>(</rp><rt>たいせき</rt><rp>)</rp></ruby>してできた赤土の層で、水はけがよく<ruby>畑作<rp>(</rp><rt>はたさく</rt><rp>)</rp></ruby>に利用されています。',
    },
    {
      type: 'date',
      text: '世界都市・東京',
    },
    {
      type: 'narrator',
      text: '<ruby>東京<rp>(</rp><rt>とうきょう</rt><rp>)</rp></ruby>は日本の<ruby>首都<rp>(</rp><rt>しゅと</rt><rp>)</rp></ruby>であり、世界的にも重要な<ruby>機能<rp>(</rp><rt>きのう</rt><rp>)</rp></ruby>が集まる<ruby>世界都市<rp>(</rp><rt>せかいとし</rt><rp>)</rp></ruby>です。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '東京は<ruby>政治<rp>(</rp><rt>せいじ</rt><rp>)</rp></ruby>（<ruby>国会<rp>(</rp><rt>こっかい</rt><rp>)</rp></ruby>・<ruby>官庁<rp>(</rp><rt>かんちょう</rt><rp>)</rp></ruby>）、<ruby>経済<rp>(</rp><rt>けいざい</rt><rp>)</rp></ruby>（大企業の本社）、<ruby>情報<rp>(</rp><rt>じょうほう</rt><rp>)</rp></ruby>（テレビ局・<ruby>出版社<rp>(</rp><rt>しゅっぱんしゃ</rt><rp>)</rp></ruby>）の中心が集まる<strong><span class="keyword">世界都市</span></strong>だよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '何でも東京に集まっているんですね！でも問題はないんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: '<strong><span class="keyword"><ruby>一極集中<rp>(</rp><rt>いっきょくしゅうちゅう</rt><rp>)</rp></ruby></span></strong>の問題があるよ。東京に人が集まりすぎて地方の<ruby>過疎化<rp>(</rp><rt>かそか</rt><rp>)</rp></ruby>が進んだり、<ruby>首都直下型<rp>(</rp><rt>しゅとちょっかがた</rt><rp>)</rp></ruby>地震のリスクが心配されているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '東京は昼と夜で人口が違うって聞きましたが本当ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '本当だよ！<ruby>神奈川<rp>(</rp><rt>かながわ</rt><rp>)</rp></ruby>・<ruby>埼玉<rp>(</rp><rt>さいたま</rt><rp>)</rp></ruby>・<ruby>千葉<rp>(</rp><rt>ちば</rt><rp>)</rp></ruby>から都心に通勤・通学する人が多いから、<strong><ruby>昼間人口<rp>(</rp><rt>ちゅうかんじんこう</rt><rp>)</rp></ruby></strong>が<strong><ruby>夜間人口<rp>(</rp><rt>やかんじんこう</rt><rp>)</rp></ruby></strong>を大幅に上回るんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '東京には国際的な施設も多いですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '東京には<strong><ruby>羽田<rp>(</rp><rt>はねだ</rt><rp>)</rp></ruby>空港</strong>と<strong><ruby>成田<rp>(</rp><rt>なりた</rt><rp>)</rp></ruby>空港</strong>の2つの国際空港があるし、外国の<ruby>大使館<rp>(</rp><rt>たいしかん</rt><rp>)</rp></ruby>や外国企業の本社も集まっているよ。<ruby>金融<rp>(</rp><rt>きんゆう</rt><rp>)</rp></ruby>・情報通信・マスメディアの中心でもあるんだ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">世界都市・東京</span>に政治・経済・情報が集中。<span class="keyword">一極集中</span>と<span class="keyword">昼夜間人口の差</span>が特徴。大都市圏は約3700万人（日本の人口の約<span class="keyword">3分の1</span>）',
    },
    {
      type: 'comparison',
      title: '東京大都市圏の人口移動',
      rows: [
        ['都心部', '会社が集まり、昼間人口が多い'],
        ['郊外の住宅地', '都心に通勤・通学する人が多く、夜間人口が多い傾向'],
      ],
    },
    {
      type: 'quiz',
      question: '東京都心で昼間人口が夜間人口を大幅に上回る理由は？',
      options: [
        { letter: 'A', text: '外国人観光客が多いため', correct: false },
        { letter: 'B', text: '都心に工場が集中しているため', correct: false },
        { letter: 'C', text: '夜間に人口が流出するため', correct: false },
        {
          letter: 'D',
          text: '郊外から通勤・通学する人が多いため',
          correct: true,
        },
      ],
      explanation:
        '<strong>正解はD「<ruby>郊外<rp>(</rp><rt>こうがい</rt><rp>)</rp></ruby>から通勤・通学する人が多いため」</strong>です。<ruby>神奈川<rp>(</rp><rt>かながわ</rt><rp>)</rp></ruby>・<ruby>埼玉<rp>(</rp><rt>さいたま</rt><rp>)</rp></ruby>・<ruby>千葉<rp>(</rp><rt>ちば</rt><rp>)</rp></ruby>から多くの人が都心に通うため、<span class="keyword"><ruby>昼間人口<rp>(</rp><rt>ちゅうかんじんこう</rt><rp>)</rp></ruby></span>が<ruby>夜間人口<rp>(</rp><rt>やかんじんこう</rt><rp>)</rp></ruby>を大幅に上回ります。',
    },
    {
      type: 'end',
      points: [
        '<strong><ruby>関東平野<rp>(</rp><rt>かんとうへいや</rt><rp>)</rp></ruby></strong>：日本最大の平野。<strong>関東ローム層</strong>（火山灰の赤土）。<strong><ruby>利根川<rp>(</rp><rt>とねがわ</rt><rp>)</rp></ruby></strong>は流域面積日本最大',
        '<strong>世界都市・東京</strong>：国会・<ruby>中央省庁<rp>(</rp><rt>ちゅうおうしょうちょう</rt><rp>)</rp></ruby>・<ruby>最高裁判所<rp>(</rp><rt>さいこうさいばんしょ</rt><rp>)</rp></ruby>。<strong><ruby>一極集中<rp>(</rp><rt>いっきょくしゅうちゅう</rt><rp>)</rp></ruby></strong>が課題。<ruby>羽田<rp>(</rp><rt>はねだ</rt><rp>)</rp></ruby>・<ruby>成田<rp>(</rp><rt>なりた</rt><rp>)</rp></ruby>空港',
        '<strong>東京大都市圏</strong>：約3700万人（日本の約1/3）。<strong><ruby>昼間人口<rp>(</rp><rt>ちゅうかんじんこう</rt><rp>)</rp></ruby></strong>が夜間人口を上回る',
      ],
    },
  ],
};
