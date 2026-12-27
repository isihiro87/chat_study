import type { HistoryChat } from '../../../../../../../history-chat/types';

export const chineseCivilizationChat: HistoryChat = {
  id: 'chinese-civilization',
  icon: '🐉',
  title: '中国文明の発展',
  subtitle: '〜紀元前〜 殷・周から秦・漢の統一帝国へ',
  characters: [
    {
      id: 'teacher',
      name: '先生',
      emoji: '👴',
      colorFrom: '#dc2626',
      colorTo: '#f87171',
      expressions: {
        explaining: '🧐',
        happy: '😊',
        excited: '🤩',
        thinking: '🤔',
      },
    },
    {
      id: 'student',
      name: '生徒',
      emoji: '👧',
      colorFrom: '#059669',
      colorTo: '#34d399',
      expressions: {
        curious: '🙋‍♀️',
        surprised: '😲',
        thinking: '🤔',
        happy: '😄',
      },
    },
  ],
  content: [
    {
      type: 'date',
      text: '紀元前1600年頃〜',
    },
    {
      type: 'narrator',
      text: '<strong><ruby>黄河<rp>(</rp><rt>こうが</rt><rp>)</rp></ruby></strong>・<strong><ruby>長江<rp>(</rp><rt>ちょうこう</rt><rp>)</rp></ruby></strong>の<ruby>流域<rp>(</rp><rt>りゅういき</rt><rp>)</rp></ruby>で<strong><span class="keyword"><ruby>中国文明<rp>(</rp><rt>ちゅうごくぶんめい</rt><rp>)</rp></ruby></span></strong>が発生しました。<strong><span class="keyword"><ruby>殷<rp>(</rp><rt>いん</rt><rp>)</rp></ruby></span></strong>では<strong><span class="keyword"><ruby>甲骨文字<rp>(</rp><rt>こうこつもじ</rt><rp>)</rp></ruby></span></strong>が使われていました。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<span data-tooltip="亀の甲羅や牛の骨に刻まれた中国最古の文字。占いの結果を記録した"><strong>甲骨文字</strong></span>は<ruby>亀<rp>(</rp><rt>かめ</rt><rp>)</rp></ruby>の<ruby>甲羅<rp>(</rp><rt>こうら</rt><rp>)</rp></ruby>や牛の骨に<ruby>刻<rp>(</rp><rt>きざ</rt><rp>)</rp></ruby>まれた文字だよ。<ruby>占<rp>(</rp><rt>うらな</rt><rp>)</rp></ruby>いの結果を記録するために使われたんだ',
    },
    {
      type: 'image',
      src: '/images/history/grade1/1-ancient-world/chinese-dynasties-timeline.png',
      alt: '中国の王朝変遷',
      caption: '殷→周→春秋戦国→秦→漢の流れ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '孔子はどんなことを教えていたんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '孔子は人を思いやる心「<strong><span class="keyword"><ruby>仁<rp>(</rp><rt>じん</rt><rp>)</rp></ruby></span></strong>」と社会の<ruby>秩序<rp>(</rp><rt>ちつじょ</rt><rp>)</rp></ruby>を守る「<strong><span class="keyword"><ruby>礼<rp>(</rp><rt>れい</rt><rp>)</rp></ruby></span></strong>」が大切だと説いたんだ。これが<ruby>儒教<rp>(</rp><rt>じゅきょう</rt><rp>)</rp></ruby>の<ruby>基礎<rp>(</rp><rt>きそ</rt><rp>)</rp></ruby>になったんだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '孔子の教えは<strong><span class="keyword"><ruby>論語<rp>(</rp><rt>ろんご</rt><rp>)</rp></ruby></span></strong>としてまとめられたんですよね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: 'よく知ってるね！<ruby>弟子<rp>(</rp><rt>でし</rt><rp>)</rp></ruby>たちが孔子の教えをまとめたんだ。<strong>論語</strong>は今でも多くの人に読まれているよ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">殷</span>で<span class="keyword">甲骨文字</span>が使われ、<span class="keyword">孔子</span>が「<span class="keyword">仁</span>」と「<span class="keyword">礼</span>」を説き、<span class="keyword">論語</span>にまとめられた！',
    },
    {
      type: 'quiz',
      question: '殷で、亀の甲や獣の骨に占いの結果を刻んだ文字は？',
      options: [
        { letter: 'A', text: 'くさび形文字', correct: false },
        { letter: 'B', text: '甲骨文字', correct: true },
        { letter: 'C', text: 'インダス文字', correct: false },
        { letter: 'D', text: 'ハングル', correct: false },
      ],
      explanation:
        '亀の甲や獣の骨に刻まれたので甲骨文字と呼びます。現在の漢字につながる文字です。',
    },
    {
      type: 'narrator',
      text: '<ruby>紀元前<rp>(</rp><rt>きげんぜん</rt><rp>)</rp></ruby>3<ruby>世紀<rp>(</rp><rt>せいき</rt><rp>)</rp></ruby>、<strong><span class="keyword"><ruby>始皇帝<rp>(</rp><rt>しこうてい</rt><rp>)</rp></ruby></span></strong>が初めて中国を<ruby>統一<rp>(</rp><rt>とういつ</rt><rp>)</rp></ruby>。<ruby>北方<rp>(</rp><rt>ほっぽう</rt><rp>)</rp></ruby><ruby>民族<rp>(</rp><rt>みんぞく</rt><rp>)</rp></ruby>の<ruby>侵入<rp>(</rp><rt>しんにゅう</rt><rp>)</rp></ruby>を防ぐため<strong><span class="keyword"><ruby>万里<rp>(</rp><rt>ばんり</rt><rp>)</rp></ruby>の<ruby>長城<rp>(</rp><rt>ちょうじょう</rt><rp>)</rp></ruby></span></strong>を<ruby>築<rp>(</rp><rt>きず</rt><rp>)</rp></ruby>きました。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<span data-tooltip="秦の王で、紀元前221年に初めて中国を統一した人物。文字や度量衡を統一した"><strong>始皇帝</strong></span>は<ruby>秦<rp>(</rp><rt>しん</rt><rp>)</rp></ruby>の王で、文字や<ruby>度量衡<rp>(</rp><rt>どりょうこう</rt><rp>)</rp></ruby>を統一したんだ。ただし<ruby>厳<rp>(</rp><rt>きび</rt><rp>)</rp></ruby>しい政治で民を<ruby>苦<rp>(</rp><rt>くる</rt><rp>)</rp></ruby>しめた面もあるよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '始皇帝は書物を燃やしたって本当ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: '<strong><span class="keyword"><ruby>焚書坑儒<rp>(</rp><rt>ふんしょこうじゅ</rt><rp>)</rp></ruby></span></strong>だね…。書物を<ruby>焼<rp>(</rp><rt>や</rt><rp>)</rp></ruby>き、<ruby>儒学者<rp>(</rp><rt>じゅがくしゃ</rt><rp>)</rp></ruby>を<ruby>弾圧<rp>(</rp><rt>だんあつ</rt><rp>)</rp></ruby>したんだ。<ruby>厳<rp>(</rp><rt>きび</rt><rp>)</rp></ruby>しい政治で民を苦しめ、秦はわずか15年で<ruby>滅<rp>(</rp><rt>ほろ</rt><rp>)</rp></ruby>んでしまったよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '秦の後はどうなったんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<strong><span class="keyword"><ruby>漢<rp>(</rp><rt>かん</rt><rp>)</rp></ruby></span></strong>という国が<ruby>建国<rp>(</rp><rt>けんこく</rt><rp>)</rp></ruby>されたんだ。漢では孔子の教え＝<strong><ruby>儒教<rp>(</rp><rt>じゅきょう</rt><rp>)</rp></ruby></strong>が国の学問として<ruby>採用<rp>(</rp><rt>さいよう</rt><rp>)</rp></ruby>されたんだよ',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '漢は<strong><span class="keyword">シルクロード</span></strong>を通じて西方と<ruby>交易<rp>(</rp><rt>こうえき</rt><rp>)</rp></ruby>したんだ。中国の<ruby>絹<rp>(</rp><rt>きぬ</rt><rp>)</rp></ruby>がヨーロッパまで運ばれたんだよ',
    },
    {
      type: 'image',
      src: '/images/history/grade1/1-ancient-world/silk-road-map.png',
      alt: 'シルクロード',
      caption: '漢とローマを結ぶ東西交易路',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'そんな昔から東と西がつながっていたんですね！',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">始皇帝</span>が中国統一・<span class="keyword">万里の長城</span>を築く → <span class="keyword">漢</span>が<span class="keyword">シルクロード</span>で東西交易！',
    },
    {
      type: 'quiz',
      question: '紀元前3世紀に初めて中国を統一した人物は？',
      options: [
        { letter: 'A', text: '始皇帝', correct: true },
        { letter: 'B', text: 'アレクサンドロス大王', correct: false },
        { letter: 'C', text: '劉邦', correct: false },
        { letter: 'D', text: '孔子', correct: false },
      ],
      explanation:
        '<strong>正解はA「<ruby>始皇帝<rp>(</rp><rt>しこうてい</rt><rp>)</rp></ruby>」</strong>です。<ruby>秦<rp>(</rp><rt>しん</rt><rp>)</rp></ruby>の王で、<ruby>紀元前<rp>(</rp><rt>きげんぜん</rt><rp>)</rp></ruby>221年に初めて中国を<ruby>統一<rp>(</rp><rt>とういつ</rt><rp>)</rp></ruby>しました。',
    },
    {
      type: 'end',
      points: [
        '<strong><ruby>殷<rp>(</rp><rt>いん</rt><rp>)</rp></ruby></strong>：<strong><ruby>甲骨文字<rp>(</rp><rt>こうこつもじ</rt><rp>)</rp></ruby></strong>の使用',
        '<strong><ruby>孔子<rp>(</rp><rt>こうし</rt><rp>)</rp></ruby></strong>：「<ruby>仁<rp>(</rp><rt>じん</rt><rp>)</rp></ruby>」と「<ruby>礼<rp>(</rp><rt>れい</rt><rp>)</rp></ruby>」を説く → <strong><ruby>論語<rp>(</rp><rt>ろんご</rt><rp>)</rp></ruby></strong>',
        '<strong><ruby>始皇帝<rp>(</rp><rt>しこうてい</rt><rp>)</rp></ruby></strong>：中国<ruby>統一<rp>(</rp><rt>とういつ</rt><rp>)</rp></ruby>・<strong><ruby>万里<rp>(</rp><rt>ばんり</rt><rp>)</rp></ruby>の<ruby>長城<rp>(</rp><rt>ちょうじょう</rt><rp>)</rp></ruby></strong>',
        '<strong><ruby>漢<rp>(</rp><rt>かん</rt><rp>)</rp></ruby></strong>：<strong>シルクロード</strong>で東西<ruby>交易<rp>(</rp><rt>こうえき</rt><rp>)</rp></ruby>',
      ],
    },
  ],
};
