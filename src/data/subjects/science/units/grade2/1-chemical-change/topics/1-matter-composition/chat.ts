import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const matterCompositionChat: HistoryChat = {
  id: 'sci2-matter-composition',
  icon: '🔬',
  title: '物質のなり立ち',
  subtitle: '〜中2化学〜 分解・原子・元素記号・分子・化学式',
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
      text: '<ruby>分解<rp>(</rp><rt>ぶんかい</rt><rp>)</rp></ruby>（<ruby>化学変化<rp>(</rp><rt>かがくへんか</rt><rp>)</rp></ruby>）',
    },
    {
      type: 'narrator',
      text: '1種類の<ruby>物質<rp>(</rp><rt>ぶっしつ</rt><rp>)</rp></ruby>が2種類以上の<ruby>物質<rp>(</rp><rt>ぶっしつ</rt><rp>)</rp></ruby>に分かれる<ruby>化学変化<rp>(</rp><rt>かがくへんか</rt><rp>)</rp></ruby>を<strong><span class="keyword"><ruby>分解<rp>(</rp><rt>ぶんかい</rt><rp>)</rp></ruby></span></strong>といいます。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>炭酸水素<rp>(</rp><rt>たんさんすいそ</rt><rp>)</rp></ruby>ナトリウムを<ruby>試験管<rp>(</rp><rt>しけんかん</rt><rp>)</rp></ruby>に入れて加熱すると、どうなると思う？',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '<ruby>溶<rp>(</rp><rt>と</rt><rp>)</rp></ruby>けるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '実は<strong>3つの<ruby>物質<rp>(</rp><rt>ぶっしつ</rt><rp>)</rp></ruby>に分かれる</strong>んだ！<strong><ruby>二酸化炭素<rp>(</rp><rt>にさんかたんそ</rt><rp>)</rp></ruby></strong>（気体）、<strong>水</strong>（液体）、<strong><ruby>炭酸<rp>(</rp><rt>たんさん</rt><rp>)</rp></ruby>ナトリウム</strong>（固体）の3つ。こうやって加熱で分解することを<strong><span class="keyword"><ruby>熱分解<rp>(</rp><rt>ねつぶんかい</rt><rp>)</rp></ruby></span></strong>というよ',
    },
    {
      type: 'image',
      src: '/images/science/grade2/chemical-change/thermal-decomposition.svg',
      alt: '炭酸水素ナトリウムの熱分解',
      caption: '加熱すると3つの物質に分解される',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'どうやって<ruby>確認<rp>(</rp><rt>かくにん</rt><rp>)</rp></ruby>するんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'いい<ruby>質問<rp>(</rp><rt>しつもん</rt><rp>)</rp></ruby>！<ruby>二酸化炭素<rp>(</rp><rt>にさんかたんそ</rt><rp>)</rp></ruby>は<strong><ruby>石灰水<rp>(</rp><rt>せっかいすい</rt><rp>)</rp></ruby>が白くにごる</strong>ことで、水は<strong><ruby>塩化<rp>(</rp><rt>えんか</rt><rp>)</rp></ruby>コバルト<ruby>紙<rp>(</rp><rt>し</rt><rp>)</rp></ruby>が青→赤に変わる</strong>ことで確認できるよ',
    },
    {
      type: 'image',
      src: '/images/science/grade2/chemical-change/cobalt-paper-test.png',
      alt: '塩化コバルト紙の色変化',
      caption: '乾燥時は青色（左）、水を検出すると桃色に変化（右）',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">熱分解</span>: 炭酸水素ナトリウム → 炭酸ナトリウム + 水 + 二酸化炭素。<span class="keyword">酸化銀</span>の加熱 → 銀 + 酸素',
    },
    {
      type: 'quiz',
      question: '炭酸水素ナトリウムを加熱（熱分解）したとき、発生する気体は？',
      options: [
        { letter: 'A', text: '酸素', correct: false },
        { letter: 'B', text: '水素', correct: false },
        { letter: 'C', text: '窒素', correct: false },
        { letter: 'D', text: '二酸化炭素', correct: true },
      ],
      explanation:
        '<strong>正解はD「<ruby>二酸化炭素<rp>(</rp><rt>にさんかたんそ</rt><rp>)</rp></ruby>」</strong>です。<ruby>炭酸水素<rp>(</rp><rt>たんさんすいそ</rt><rp>)</rp></ruby>ナトリウムの<ruby>熱分解<rp>(</rp><rt>ねつぶんかい</rt><rp>)</rp></ruby>では、<ruby>炭酸<rp>(</rp><rt>たんさん</rt><rp>)</rp></ruby>ナトリウム・水・<ruby>二酸化炭素<rp>(</rp><rt>にさんかたんそ</rt><rp>)</rp></ruby>の3つができます。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '次は<strong><span class="keyword"><ruby>電気分解<rp>(</rp><rt>でんきぶんかい</rt><rp>)</rp></ruby></span></strong>だよ。水に<ruby>電流<rp>(</rp><rt>でんりゅう</rt><rp>)</rp></ruby>を流すと、<ruby>陰極<rp>(</rp><rt>いんきょく</rt><rp>)</rp></ruby>に<strong><ruby>水素<rp>(</rp><rt>すいそ</rt><rp>)</rp></ruby></strong>、<ruby>陽極<rp>(</rp><rt>ようきょく</rt><rp>)</rp></ruby>に<strong><ruby>酸素<rp>(</rp><rt>さんそ</rt><rp>)</rp></ruby></strong>が発生するんだ',
    },
    {
      type: 'image',
      src: '/images/science/grade2/chemical-change/water-electrolysis.svg',
      alt: '水の電気分解',
      caption: '陰極に水素、陽極に酸素が発生（体積比2:1）',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '水素のほうが2<ruby>倍<rp>(</rp><rt>ばい</rt><rp>)</rp></ruby>多いんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: 'そう！<ruby>体積比<rp>(</rp><rt>たいせきひ</rt><rp>)</rp></ruby>は<strong>水素 : 酸素 = 2 : 1</strong>だよ。水の<ruby>化学式<rp>(</rp><rt>かがくしき</rt><rp>)</rp></ruby>H<sub>2</sub>Oを見ると、Hが2つあるから<ruby>納得<rp>(</rp><rt>なっとく</rt><rp>)</rp></ruby>だね',
    },
    {
      type: 'quiz',
      question: '水を電気分解したとき、陰極に発生する気体は？',
      options: [
        { letter: 'A', text: '酸素', correct: false },
        { letter: 'B', text: '二酸化炭素', correct: false },
        { letter: 'C', text: '水素', correct: true },
        { letter: 'D', text: '塩素', correct: false },
      ],
      explanation:
        '<strong>正解はC「<ruby>水素<rp>(</rp><rt>すいそ</rt><rp>)</rp></ruby>」</strong>です。水の<ruby>電気分解<rp>(</rp><rt>でんきぶんかい</rt><rp>)</rp></ruby>では、<ruby>陰極<rp>(</rp><rt>いんきょく</rt><rp>)</rp></ruby>に水素、<ruby>陽極<rp>(</rp><rt>ようきょく</rt><rp>)</rp></ruby>に酸素が発生します。',
    },
    {
      type: 'date',
      text: '<ruby>原子<rp>(</rp><rt>げんし</rt><rp>)</rp></ruby>と<ruby>元素<rp>(</rp><rt>げんそ</rt><rp>)</rp></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>物質<rp>(</rp><rt>ぶっしつ</rt><rp>)</rp></ruby>をつくっている最小の<ruby>単位<rp>(</rp><rt>たんい</rt><rp>)</rp></ruby>、<strong><span class="keyword"><ruby>原子<rp>(</rp><rt>げんし</rt><rp>)</rp></ruby></span></strong>について学びましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword"><ruby>原子<rp>(</rp><rt>げんし</rt><rp>)</rp></ruby></span></strong>は<ruby>物質<rp>(</rp><rt>ぶっしつ</rt><rp>)</rp></ruby>をつくる最小の<ruby>単位<rp>(</rp><rt>たんい</rt><rp>)</rp></ruby>で、3つの大事な<ruby>性質<rp>(</rp><rt>せいしつ</rt><rp>)</rp></ruby>があるよ。<br/>1. それ以上<strong>分割できない</strong><br/>2. 他の<ruby>種類<rp>(</rp><rt>しゅるい</rt><rp>)</rp></ruby>の<ruby>原子<rp>(</rp><rt>げんし</rt><rp>)</rp></ruby>に<strong>変わらない</strong><br/>3. <strong>なくならない</strong>し新しくできない',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '<ruby>原子<rp>(</rp><rt>げんし</rt><rp>)</rp></ruby>の<ruby>種類<rp>(</rp><rt>しゅるい</rt><rp>)</rp></ruby>はどうやって<ruby>区別<rp>(</rp><rt>くべつ</rt><rp>)</rp></ruby>するんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<ruby>原子<rp>(</rp><rt>げんし</rt><rp>)</rp></ruby>の<ruby>種類<rp>(</rp><rt>しゅるい</rt><rp>)</rp></ruby>のことを<strong><span class="keyword"><ruby>元素<rp>(</rp><rt>げんそ</rt><rp>)</rp></ruby></span></strong>といって、世界共通の<strong><span class="keyword"><ruby>元素記号<rp>(</rp><rt>げんそきごう</rt><rp>)</rp></ruby></span></strong>で表すよ。1文字目は<strong>大文字</strong>、2文字目は<strong>小文字</strong>がルールだ。例えば<ruby>銅<rp>(</rp><rt>どう</rt><rp>)</rp></ruby>はCu、<ruby>鉄<rp>(</rp><rt>てつ</rt><rp>)</rp></ruby>はFeだよ',
    },
    {
      type: 'image',
      src: '/images/science/grade2/chemical-change/periodic-table-basic.svg',
      alt: 'おもな元素と元素記号',
      caption: '中学で覚えておきたい元素記号',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'CuやFeって英語じゃないですよね？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: 'よく気づいたね！<ruby>銅<rp>(</rp><rt>どう</rt><rp>)</rp></ruby>のCuはラテン語のCuprum、<ruby>鉄<rp>(</rp><rt>てつ</rt><rp>)</rp></ruby>のFeはFerrumから来ているんだ。<ruby>性質<rp>(</rp><rt>せいしつ</rt><rp>)</rp></ruby>の<ruby>似<rp>(</rp><rt>に</rt><rp>)</rp></ruby>た<ruby>元素<rp>(</rp><rt>げんそ</rt><rp>)</rp></ruby>を<ruby>整理<rp>(</rp><rt>せいり</rt><rp>)</rp></ruby>した表を<strong><span class="keyword"><ruby>周期表<rp>(</rp><rt>しゅうきひょう</rt><rp>)</rp></ruby></span></strong>というよ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">原子</span>＝物質の最小単位（分割不可・変化しない・なくならない）。<span class="keyword">元素記号</span>で種類を表す（1文字目大文字、2文字目小文字）',
    },
    {
      type: 'quiz',
      question: '化学変化の前後で、原子はどうなる？',
      options: [
        {
          letter: 'A',
          text: '化学変化で別の原子に変わることがある',
          correct: false,
        },
        {
          letter: 'B',
          text: '一つの原子がさらに小さな粒に分かれることはない',
          correct: true,
        },
        {
          letter: 'C',
          text: '化学変化で新しくできることがある',
          correct: false,
        },
        { letter: 'D', text: '化学変化でなくなることがある', correct: false },
      ],
      explanation:
        '化学変化では原子の組み合わせが変わります。原子そのものが分かれたり消えたりしないので、種類ごとの数は反応の前後で同じです。',
    },
    {
      type: 'date',
      text: '<ruby>分子<rp>(</rp><rt>ぶんし</rt><rp>)</rp></ruby>と<ruby>化学式<rp>(</rp><rt>かがくしき</rt><rp>)</rp></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>原子<rp>(</rp><rt>げんし</rt><rp>)</rp></ruby>が<ruby>結<rp>(</rp><rt>むす</rt><rp>)</rp></ruby>びついてできた<ruby>粒子<rp>(</rp><rt>りゅうし</rt><rp>)</rp></ruby>を<strong><span class="keyword"><ruby>分子<rp>(</rp><rt>ぶんし</rt><rp>)</rp></ruby></span></strong>といい、<ruby>物質<rp>(</rp><rt>ぶっしつ</rt><rp>)</rp></ruby>の<ruby>性質<rp>(</rp><rt>せいしつ</rt><rp>)</rp></ruby>を示す最小<ruby>単位<rp>(</rp><rt>たんい</rt><rp>)</rp></ruby>です。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '水の<strong><span class="keyword"><ruby>化学式<rp>(</rp><rt>かがくしき</rt><rp>)</rp></ruby></span></strong>はH<sub>2</sub>O。これは<ruby>水素<rp>(</rp><rt>すいそ</rt><rp>)</rp></ruby><ruby>原子<rp>(</rp><rt>げんし</rt><rp>)</rp></ruby>2個と<ruby>酸素<rp>(</rp><rt>さんそ</rt><rp>)</rp></ruby><ruby>原子<rp>(</rp><rt>げんし</rt><rp>)</rp></ruby>1個が<ruby>結<rp>(</rp><rt>むす</rt><rp>)</rp></ruby>びついた<strong><ruby>分子<rp>(</rp><rt>ぶんし</rt><rp>)</rp></ruby></strong>を表しているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'すべての<ruby>物質<rp>(</rp><rt>ぶっしつ</rt><rp>)</rp></ruby>が<ruby>分子<rp>(</rp><rt>ぶんし</rt><rp>)</rp></ruby>でできているんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: 'いい<ruby>質問<rp>(</rp><rt>しつもん</rt><rp>)</rp></ruby>だね。実は<strong><ruby>分子<rp>(</rp><rt>ぶんし</rt><rp>)</rp></ruby>をつくらない<ruby>物質<rp>(</rp><rt>ぶっしつ</rt><rp>)</rp></ruby></strong>もあるんだ。<ruby>金属<rp>(</rp><rt>きんぞく</rt><rp>)</rp></ruby>の<ruby>銅<rp>(</rp><rt>どう</rt><rp>)</rp></ruby>（Cu）や<ruby>塩化<rp>(</rp><rt>えんか</rt><rp>)</rp></ruby>ナトリウム（NaCl）は<ruby>原子<rp>(</rp><rt>げんし</rt><rp>)</rp></ruby>やイオンがたくさん<ruby>規則正<rp>(</rp><rt>きそくただ</rt><rp>)</rp></ruby>しく<ruby>並<rp>(</rp><rt>なら</rt><rp>)</rp></ruby>んでいるから、「<ruby>分子<rp>(</rp><rt>ぶんし</rt><rp>)</rp></ruby>」とは<ruby>呼<rp>(</rp><rt>よ</rt><rp>)</rp></ruby>ばないんだよ',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>物質<rp>(</rp><rt>ぶっしつ</rt><rp>)</rp></ruby>の分類も<ruby>覚<rp>(</rp><rt>おぼ</rt><rp>)</rp></ruby>えておこう！<br/>・<strong><span class="keyword"><ruby>純粋<rp>(</rp><rt>じゅんすい</rt><rp>)</rp></ruby>な<ruby>物質<rp>(</rp><rt>ぶっしつ</rt><rp>)</rp></ruby></span></strong>：1種類の<ruby>物質<rp>(</rp><rt>ぶっしつ</rt><rp>)</rp></ruby>だけでできている<br/>　- <strong><span class="keyword"><ruby>単体<rp>(</rp><rt>たんたい</rt><rp>)</rp></ruby></span></strong>：1種類の<ruby>元素<rp>(</rp><rt>げんそ</rt><rp>)</rp></ruby>（例：Cu、O<sub>2</sub>）<br/>　- <strong><span class="keyword"><ruby>化合物<rp>(</rp><rt>かごうぶつ</rt><rp>)</rp></ruby></span></strong>：2種類以上の<ruby>元素<rp>(</rp><rt>げんそ</rt><rp>)</rp></ruby>（例：H<sub>2</sub>O、CO<sub>2</sub>）<br/>・<strong><span class="keyword"><ruby>混合物<rp>(</rp><rt>こんごうぶつ</rt><rp>)</rp></ruby></span></strong>：2種類以上が<ruby>混<rp>(</rp><rt>ま</rt><rp>)</rp></ruby>ざったもの（例：<ruby>食塩水<rp>(</rp><rt>しょくえんすい</rt><rp>)</rp></ruby>、空気）',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '<ruby>純粋<rp>(</rp><rt>じゅんすい</rt><rp>)</rp></ruby>な<ruby>物質<rp>(</rp><rt>ぶっしつ</rt><rp>)</rp></ruby>が<ruby>単体<rp>(</rp><rt>たんたい</rt><rp>)</rp></ruby>と<ruby>化合物<rp>(</rp><rt>かごうぶつ</rt><rp>)</rp></ruby>に分かれるんですね！<ruby>整理<rp>(</rp><rt>せいり</rt><rp>)</rp></ruby>できました！',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">分子</span>＝原子が結びついた粒子（物質の性質を示す最小単位）。<span class="keyword">化学式</span>で物質の構成を表す。物質は<span class="keyword">純粋な物質</span>（単体・化合物）と<span class="keyword">混合物</span>に分類',
    },
    {
      type: 'quiz',
      question: '次のうち、化合物はどれ？',
      options: [
        { letter: 'A', text: '水（H₂O）', correct: true },
        { letter: 'B', text: '銅（Cu）', correct: false },
        { letter: 'C', text: '酸素（O₂）', correct: false },
        { letter: 'D', text: '鉄（Fe）', correct: false },
      ],
      explanation:
        '<strong>正解はA「水（H<sub>2</sub>O）」</strong>です。<ruby>化合物<rp>(</rp><rt>かごうぶつ</rt><rp>)</rp></ruby>は2種類以上の<ruby>元素<rp>(</rp><rt>げんそ</rt><rp>)</rp></ruby>からできた<ruby>純粋<rp>(</rp><rt>じゅんすい</rt><rp>)</rp></ruby>な<ruby>物質<rp>(</rp><rt>ぶっしつ</rt><rp>)</rp></ruby>です。水は<ruby>水素<rp>(</rp><rt>すいそ</rt><rp>)</rp></ruby>と<ruby>酸素<rp>(</rp><rt>さんそ</rt><rp>)</rp></ruby>の2種類の<ruby>元素<rp>(</rp><rt>げんそ</rt><rp>)</rp></ruby>からできています。',
    },
    {
      type: 'end',
      points: [
        '<strong><ruby>熱分解<rp>(</rp><rt>ねつぶんかい</rt><rp>)</rp></ruby></strong>：<ruby>炭酸水素<rp>(</rp><rt>たんさんすいそ</rt><rp>)</rp></ruby>ナトリウム → <ruby>炭酸<rp>(</rp><rt>たんさん</rt><rp>)</rp></ruby>ナトリウム＋水＋<ruby>二酸化炭素<rp>(</rp><rt>にさんかたんそ</rt><rp>)</rp></ruby>。<ruby>酸化銀<rp>(</rp><rt>さんかぎん</rt><rp>)</rp></ruby> → <ruby>銀<rp>(</rp><rt>ぎん</rt><rp>)</rp></ruby>＋<ruby>酸素<rp>(</rp><rt>さんそ</rt><rp>)</rp></ruby>',
        '<strong><ruby>電気分解<rp>(</rp><rt>でんきぶんかい</rt><rp>)</rp></ruby></strong>：水 → <ruby>陰極<rp>(</rp><rt>いんきょく</rt><rp>)</rp></ruby>に<ruby>水素<rp>(</rp><rt>すいそ</rt><rp>)</rp></ruby>・<ruby>陽極<rp>(</rp><rt>ようきょく</rt><rp>)</rp></ruby>に<ruby>酸素<rp>(</rp><rt>さんそ</rt><rp>)</rp></ruby>（<ruby>体積比<rp>(</rp><rt>たいせきひ</rt><rp>)</rp></ruby>2:1）',
        '<strong><ruby>原子<rp>(</rp><rt>げんし</rt><rp>)</rp></ruby></strong>＝<ruby>物質<rp>(</rp><rt>ぶっしつ</rt><rp>)</rp></ruby>の最小<ruby>単位<rp>(</rp><rt>たんい</rt><rp>)</rp></ruby>。<ruby>分割<rp>(</rp><rt>ぶんかつ</rt><rp>)</rp></ruby>不可・<ruby>変化<rp>(</rp><rt>へんか</rt><rp>)</rp></ruby>しない・なくならない。<strong><ruby>元素記号<rp>(</rp><rt>げんそきごう</rt><rp>)</rp></ruby></strong>で<ruby>種類<rp>(</rp><rt>しゅるい</rt><rp>)</rp></ruby>を表す',
        '<strong><ruby>単体<rp>(</rp><rt>たんたい</rt><rp>)</rp></ruby></strong>＝1種類の<ruby>元素<rp>(</rp><rt>げんそ</rt><rp>)</rp></ruby>（Cu、O<sub>2</sub>）。<strong><ruby>化合物<rp>(</rp><rt>かごうぶつ</rt><rp>)</rp></ruby></strong>＝2種類以上（H<sub>2</sub>O、CO<sub>2</sub>）。<strong><ruby>混合物<rp>(</rp><rt>こんごうぶつ</rt><rp>)</rp></ruby></strong>＝2種類以上が<ruby>混<rp>(</rp><rt>ま</rt><rp>)</rp></ruby>ざる',
      ],
    },
  ],
};
