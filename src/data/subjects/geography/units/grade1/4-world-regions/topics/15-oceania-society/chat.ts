import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const oceaniaSocietyChat: HistoryChat = {
  id: 'geo1-oceania-society',
  icon: '🤝',
  title: 'オセアニア州(2) 多文化社会・環境',
  subtitle: '〜中1地理〜 白豪主義・多文化社会・地球温暖化',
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
      text: '移民と多文化社会',
    },
    {
      type: 'narrator',
      text: '<strong>資料を読むポイント</strong><br/>オセアニアとアジアの結びつきは、貿易や移民にどう表れているかな？',
    },
    {
      type: 'narrator',
      text: 'オーストラリアの社会は、<ruby>移民<rp>(</rp><rt>いみん</rt><rp>)</rp></ruby><ruby>政策<rp>(</rp><rt>せいさく</rt><rp>)</rp></ruby>の<ruby>転換<rp>(</rp><rt>てんかん</rt><rp>)</rp></ruby>によって大きく変わりました。かつての<ruby>差別的<rp>(</rp><rt>さべつてき</rt><rp>)</rp></ruby>な政策から、<ruby>多文化<rp>(</rp><rt>たぶんか</rt><rp>)</rp></ruby>社会へと変化した歴史を見てみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: 'オーストラリアはかつて<strong><span class="keyword">「<ruby>白豪主義<rp>(</rp><rt>はくごうしゅぎ</rt><rp>)</rp></ruby>」</span></strong>とよばれる政策をとっていたんだ。ヨーロッパ<ruby>系<rp>(</rp><rt>けい</rt><rp>)</rp></ruby>以外の<ruby>移民<rp>(</rp><rt>いみん</rt><rp>)</rp></ruby>を<ruby>制限<rp>(</rp><rt>せいげん</rt><rp>)</rp></ruby>する差別的な政策だったんだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'えっ、ヨーロッパ系以外はダメだったんですか？それはひどいですね...',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'そうだね。でも1970年代以降、この政策は<ruby>廃止<rp>(</rp><rt>はいし</rt><rp>)</rp></ruby>されたんだ。<strong><span class="keyword">アジア系<ruby>移民<rp>(</rp><rt>いみん</rt><rp>)</rp></ruby></span></strong>をはじめ、さまざまな国からの移民を受け入れるようになったよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '今はどんな社会になっているんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '現在のオーストラリアは、多様な文化や言語が<ruby>共存<rp>(</rp><rt>きょうぞん</rt><rp>)</rp></ruby>する<strong><span class="keyword"><ruby>多文化社会<rp>(</rp><rt>たぶんかしゃかい</rt><rp>)</rp></ruby></span></strong>になっているよ。<ruby>先住民<rp>(</rp><rt>せんじゅうみん</rt><rp>)</rp></ruby>アボリジニの<ruby>権利<rp>(</rp><rt>けんり</rt><rp>)</rp></ruby>を<ruby>尊重<rp>(</rp><rt>そんちょう</rt><rp>)</rp></ruby>する取り組みも進んでいるんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'アボリジニの権利というと、具体的にはどんなことですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '土地の<ruby>権利<rp>(</rp><rt>けんり</rt><rp>)</rp></ruby>の<ruby>回復<rp>(</rp><rt>かいふく</rt><rp>)</rp></ruby>や文化の<ruby>保護<rp>(</rp><rt>ほご</rt><rp>)</rp></ruby>が行われているよ。かつて<ruby>奪<rp>(</rp><rt>うば</rt><rp>)</rp></ruby>われた土地を返したり、アボリジニの言語や伝統を守る活動が進められているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '差別的な政策から、みんなの文化を大切にする社会へと変わったんですね！',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">白豪主義</span>（ヨーロッパ系以外の移民制限）→ 1970年代以降に廃止',
    },
    {
      type: 'comparison',
      title: 'オーストラリアの移民政策',
      rows: [
        ['白豪主義', 'ヨーロッパ系以外の移民を制限'],
        ['多文化社会', '異なる文化や言語を尊重'],
      ],
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">アジア系移民</span>の受け入れ → <span class="keyword">多文化社会</span>へ。<span class="keyword">先住民の権利尊重</span>も推進',
    },
    {
      type: 'quiz',
      question: 'オーストラリアの白豪主義が廃止されたのはいつ頃？',
      options: [
        { letter: 'A', text: '1970年代以降', correct: true },
        { letter: 'B', text: '1940年代', correct: false },
        { letter: 'C', text: '1990年代', correct: false },
        { letter: 'D', text: '2000年代', correct: false },
      ],
      explanation:
        '<strong>正解はA</strong>です。<ruby>白豪主義<rp>(</rp><rt>はくごうしゅぎ</rt><rp>)</rp></ruby>は1970年代以降に<ruby>廃止<rp>(</rp><rt>はいし</rt><rp>)</rp></ruby>され、<ruby>多文化社会<rp>(</rp><rt>たぶんかしゃかい</rt><rp>)</rp></ruby>へと転換しました。',
    },
    {
      type: 'date',
      text: 'ウルルとアボリジニ文化',
    },
    {
      type: 'narrator',
      text: 'オーストラリアの<ruby>内陸部<rp>(</rp><rt>ないりくぶ</rt><rp>)</rp></ruby>には、アボリジニにとって<ruby>神聖<rp>(</rp><rt>しんせい</rt><rp>)</rp></ruby>な場所があります。<ruby>先住民<rp>(</rp><rt>せんじゅうみん</rt><rp>)</rp></ruby>文化の<ruby>尊重<rp>(</rp><rt>そんちょう</rt><rp>)</rp></ruby>について見てみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'オーストラリアの<ruby>内陸<rp>(</rp><rt>ないりく</rt><rp>)</rp></ruby>にある<strong><span class="keyword">ウルル（エアーズロック）</span></strong>を知っているかな？<ruby>巨大<rp>(</rp><rt>きょだい</rt><rp>)</rp></ruby>な一枚<ruby>岩<rp>(</rp><rt>いわ</rt><rp>)</rp></ruby>で、アボリジニにとっての<ruby>聖地<rp>(</rp><rt>せいち</rt><rp>)</rp></ruby>なんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'あの大きな赤い岩ですね！観光地として有名ですよね？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: 'そうだけど、2019年からは<ruby>登山<rp>(</rp><rt>とざん</rt><rp>)</rp></ruby>が<ruby>禁止<rp>(</rp><rt>きんし</rt><rp>)</rp></ruby>されたんだよ。アボリジニの<ruby>信仰<rp>(</rp><rt>しんこう</rt><rp>)</rp></ruby>を<ruby>尊重<rp>(</rp><rt>そんちょう</rt><rp>)</rp></ruby>して、聖地に登らないようにしたんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '先住民の文化を大切にしているんですね。マオリの文化はどうですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: 'ニュージーランドのマオリは<strong><span class="keyword">ハカ</span></strong>という<ruby>伝統的<rp>(</rp><rt>でんとうてき</rt><rp>)</rp></ruby>な<ruby>踊<rp>(</rp><rt>おど</rt><rp>)</rp></ruby>りで有名だよ。ラグビーの<ruby>代表<rp>(</rp><rt>だいひょう</rt><rp>)</rp></ruby>チームが<ruby>試合前<rp>(</rp><rt>しあいまえ</rt><rp>)</rp></ruby>に踊ることでも知られているよね',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">ウルル</span>（エアーズロック）＝アボリジニの聖地。2019年から登山禁止',
    },
    {
      type: 'summary-point',
      text: 'マオリの<span class="keyword">ハカ</span>＝伝統的な踊り。先住民文化の尊重が進む',
    },
    {
      type: 'quiz',
      question: 'アボリジニの聖地で2019年から登山が禁止された巨大な一枚岩は？',
      options: [
        { letter: 'A', text: 'グレートバリアリーフ', correct: false },
        { letter: 'B', text: 'キリマンジャロ', correct: false },
        { letter: 'C', text: 'エベレスト', correct: false },
        { letter: 'D', text: 'ウルル（エアーズロック）', correct: true },
      ],
      explanation:
        '<strong>正解はD</strong>です。ウルル（エアーズロック）はアボリジニの<ruby>聖地<rp>(</rp><rt>せいち</rt><rp>)</rp></ruby>で、2019年から<ruby>登山<rp>(</rp><rt>とざん</rt><rp>)</rp></ruby>が<ruby>禁止<rp>(</rp><rt>きんし</rt><rp>)</rp></ruby>されています。',
    },
    {
      type: 'date',
      text: '多文化社会の具体例',
    },
    {
      type: 'narrator',
      text: 'オーストラリアの<ruby>多文化社会<rp>(</rp><rt>たぶんかしゃかい</rt><rp>)</rp></ruby>は、<ruby>都市<rp>(</rp><rt>とし</rt><rp>)</rp></ruby>の中にもはっきりと見ることができます。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'シドニーやメルボルンには<strong><span class="keyword">チャイナタウン</span></strong>があるんだ。中国系の<ruby>移民<rp>(</rp><rt>いみん</rt><rp>)</rp></ruby>が作った街で、中国<ruby>料理<rp>(</rp><rt>りょうり</rt><rp>)</rp></ruby>店や中国語の<ruby>看板<rp>(</rp><rt>かんばん</rt><rp>)</rp></ruby>が並んでいるよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'オーストラリアにもチャイナタウンがあるんですね！他にはどんな文化がありますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'ベトナム<ruby>料理<rp>(</rp><rt>りょうり</rt><rp>)</rp></ruby>やインド<ruby>料理<rp>(</rp><rt>りょうり</rt><rp>)</rp></ruby>のレストランも多いし、さまざまな国の<ruby>文化<rp>(</rp><rt>ぶんか</rt><rp>)</rp></ruby>を<ruby>祝<rp>(</rp><rt>いわ</rt><rp>)</rp></ruby>う<ruby>祭<rp>(</rp><rt>まつ</rt><rp>)</rp></ruby>りも開かれているよ。まさに<strong><span class="keyword"><ruby>多文化<rp>(</rp><rt>たぶんか</rt><rp>)</rp></ruby>共生</span></strong>の社会なんだ',
    },
    {
      type: 'summary-point',
      text: 'シドニーの<span class="keyword">チャイナタウン</span>や多国籍の文化が共存する<span class="keyword">多文化共生</span>社会',
    },
    {
      type: 'quiz',
      question:
        'オーストラリアがかつてとっていた、ヨーロッパ系以外の移民を制限する政策は何？',
      options: [
        { letter: 'A', text: '鎖国政策', correct: false },
        { letter: 'B', text: '移民禁止法', correct: false },
        { letter: 'C', text: '白豪主義', correct: true },
        { letter: 'D', text: '保護貿易政策', correct: false },
      ],
      explanation:
        '<strong>正解はC「<ruby>白豪主義<rp>(</rp><rt>はくごうしゅぎ</rt><rp>)</rp></ruby>」</strong>です。1970年代以降に<ruby>廃止<rp>(</rp><rt>はいし</rt><rp>)</rp></ruby>され、多文化社会へと<ruby>転換<rp>(</rp><rt>てんかん</rt><rp>)</rp></ruby>しました。',
    },
    {
      type: 'date',
      text: '地球温暖化とツバルの危機',
    },
    {
      type: 'narrator',
      text: 'オセアニアの島国は、<ruby>地球<rp>(</rp><rt>ちきゅう</rt><rp>)</rp></ruby><ruby>温暖化<rp>(</rp><rt>おんだんか</rt><rp>)</rp></ruby>による<ruby>海面<rp>(</rp><rt>かいめん</rt><rp>)</rp></ruby><ruby>上昇<rp>(</rp><rt>じょうしょう</rt><rp>)</rp></ruby>の<ruby>影響<rp>(</rp><rt>えいきょう</rt><rp>)</rp></ruby>を深刻に受けています。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: '<ruby>地球温暖化<rp>(</rp><rt>ちきゅうおんだんか</rt><rp>)</rp></ruby>による<strong><span class="keyword"><ruby>海面上昇<rp>(</rp><rt>かいめんじょうしょう</rt><rp>)</rp></ruby></span></strong>は、太平洋の島国にとって<ruby>存亡<rp>(</rp><rt>そんぼう</rt><rp>)</rp></ruby>にかかわる問題なんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '具体的にはどんな国が影響を受けているんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword">ツバル</span></strong>というサンゴ礁の国は、国土の<ruby>最高地点<rp>(</rp><rt>さいこうちてん</rt><rp>)</rp></ruby>がわずか数メートルしかないんだ。海面が上がると国土が<ruby>水没<rp>(</rp><rt>すいぼつ</rt><rp>)</rp></ruby>する<ruby>危険<rp>(</rp><rt>きけん</rt><rp>)</rp></ruby>があるんだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '国がなくなるかもしれないなんて…。他にも影響はありますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: 'さっき話した<strong><span class="keyword">グレートバリアリーフ</span></strong>でも、<ruby>海水温<rp>(</rp><rt>かいすいおん</rt><rp>)</rp></ruby>の<ruby>上昇<rp>(</rp><rt>じょうしょう</rt><rp>)</rp></ruby>でサンゴが<strong><span class="keyword"><ruby>白化<rp>(</rp><rt>はっか</rt><rp>)</rp></ruby></span></strong>する現象が起きているんだ。サンゴが死んでしまうと、そこに暮らす<ruby>海洋生物<rp>(</rp><rt>かいようせいぶつ</rt><rp>)</rp></ruby>にも大きな影響が出るよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '温暖化の影響がオセアニアにとってとても深刻なんですね。国際的な協力が必要ですね',
    },
    {
      type: 'image',
      src: '/images/geography/grade1/world-regions/oceania-multiculture-climate.png',
      alt: '多文化社会と気候変動',
      caption: '白豪主義から多文化社会へ。海面上昇による太平洋島嶼国の危機',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">ツバル</span>：海面上昇で国土水没の危機。サンゴ礁の島国が深刻な影響',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">グレートバリアリーフ</span>のサンゴ<span class="keyword">白化</span>も地球温暖化の影響',
    },
    {
      type: 'quiz',
      question: '海面上昇で国土水没の危機にあるサンゴ礁の国は？',
      options: [
        { letter: 'A', text: 'フィジー', correct: false },
        { letter: 'B', text: 'ツバル', correct: true },
        { letter: 'C', text: 'パプアニューギニア', correct: false },
        { letter: 'D', text: 'ニュージーランド', correct: false },
      ],
      explanation:
        '<strong>正解はB</strong>です。ツバルはサンゴ<ruby>礁<rp>(</rp><rt>しょう</rt><rp>)</rp></ruby>の国で、<ruby>海面上昇<rp>(</rp><rt>かいめんじょうしょう</rt><rp>)</rp></ruby>により国土<ruby>水没<rp>(</rp><rt>すいぼつ</rt><rp>)</rp></ruby>の<ruby>危機<rp>(</rp><rt>きき</rt><rp>)</rp></ruby>に直面しています。',
    },
    {
      type: 'end',
      points: [
        '<strong><ruby>白豪主義<rp>(</rp><rt>はくごうしゅぎ</rt><rp>)</rp></ruby></strong>を廃止し<strong><ruby>多文化社会<rp>(</rp><rt>たぶんかしゃかい</rt><rp>)</rp></ruby></strong>へ。シドニーの<strong>チャイナタウン</strong>など多文化共生',
        '<strong>ウルル</strong>（エアーズロック）はアボリジニの聖地。マオリの<strong>ハカ</strong>は伝統の踊り',
        '<strong><ruby>地球温暖化<rp>(</rp><rt>ちきゅうおんだんか</rt><rp>)</rp></ruby></strong>で<strong>ツバル</strong>の国土水没の危機。<strong>グレートバリアリーフ</strong>のサンゴ<strong><ruby>白化<rp>(</rp><rt>はっか</rt><rp>)</rp></ruby></strong>',
      ],
    },
  ],
};
