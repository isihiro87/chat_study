import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const topographicMapsChat: HistoryChat = {
  id: 'geo2-topographic-maps',
  icon: '🗺️',
  title: '地形図の活用',
  subtitle: '〜中2地理〜 縮尺と距離の計算・等高線・地形図の比較',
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
      text: '縮尺の理解と距離の計算',
    },
    {
      type: 'narrator',
      text: '<ruby>地形図<rp>(</rp><rt>ちけいず</rt><rp>)</rp></ruby>は地域の地形や土地利用を正確に表した地図です。まずは<strong><ruby>縮尺<rp>(</rp><rt>しゅくしゃく</rt><rp>)</rp></ruby></strong>の読み方から学びましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '今日は<strong><span class="keyword"><ruby>地形図<rp>(</rp><rt>ちけいず</rt><rp>)</rp></ruby></span></strong>の読み方を学ぶよ。まず大事なのが<strong><span class="keyword"><ruby>縮尺<rp>(</rp><rt>しゅくしゃく</rt><rp>)</rp></ruby></span></strong>だね',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '縮尺って何ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '実際の距離を地図上でどれだけ<ruby>縮<rp>(</rp><rt>ちぢ</rt><rp>)</rp></ruby>めているかを表すものだよ。よく使う地形図は<strong><span class="keyword">2万5千分の1</span></strong>と<strong><span class="keyword">5万分の1</span></strong>の2種類だね',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '2万5千分の1地形図だと、地図上の1cmは実際にはどのくらいですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '計算してみよう！1cm × 25,000 = 25,000cm。これをメートルに直すと<strong>250m</strong>だね。5万分の1なら1cm × 50,000 = 50,000cm = <strong>500m</strong>になるよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'なるほど！地図上の長さに縮尺の分母をかければいいんですね',
    },
    {
      type: 'image',
      src: '/images/geography/grade2/regional-research/scale-calculation.png',
      alt: '縮尺と距離の計算方法の図解',
      caption: '2万5千分の1地形図と5万分の1地形図の距離の違い',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">2万5千分の1</span>地形図：1cm＝250m　<span class="keyword">5万分の1</span>地形図：1cm＝500m',
    },
    {
      type: 'quiz',
      question: '5万分の1地形図で地図上の3cmは実際の距離で何mか？',
      options: [
        { letter: 'A', text: '750m', correct: false },
        { letter: 'B', text: '3,000m', correct: false },
        { letter: 'C', text: '1,500m', correct: true },
        { letter: 'D', text: '150m', correct: false },
      ],
      explanation:
        '<strong>正解はC</strong>です。3cm × 50,000 = 150,000cm = 1,500m（1.5km）です。',
    },
    {
      type: 'date',
      text: '等高線の読み取り',
    },
    {
      type: 'narrator',
      text: '<strong><ruby>等高線<rp>(</rp><rt>とうこうせん</rt><rp>)</rp></ruby></strong>は、同じ高さの地点を結んだ線です。等高線の<ruby>間隔<rp>(</rp><rt>かんかく</rt><rp>)</rp></ruby>から<ruby>傾斜<rp>(</rp><rt>けいしゃ</rt><rp>)</rp></ruby>の様子がわかります。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '次に<strong><span class="keyword"><ruby>等高線<rp>(</rp><rt>とうこうせん</rt><rp>)</rp></ruby></span></strong>の読み方だよ。同じ高さの地点を結んだ線のことで、<ruby>間隔<rp>(</rp><rt>かんかく</rt><rp>)</rp></ruby>から<ruby>傾斜<rp>(</rp><rt>けいしゃ</rt><rp>)</rp></ruby>がわかるんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '間隔で傾斜がわかるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '等高線の<strong>間隔がせまい</strong>ところは<strong><span class="keyword">傾斜がきつい</span></strong>、<strong>間隔が広い</strong>ところは<strong><span class="keyword">傾斜がゆるやか</span></strong>ということを表しているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'なるほど！短い距離で高さが変わるから線が詰まるんですね',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'その通り！2万5千分の1地形図では<strong>10m</strong>ごとに<ruby>等高線<rp>(</rp><rt>とうこうせん</rt><rp>)</rp></ruby>が引かれて、<strong>50m</strong>ごとに太い線の<strong><span class="keyword"><ruby>計曲線<rp>(</rp><rt>けいきょくせん</rt><rp>)</rp></ruby></span></strong>が引かれるよ',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'それから<strong><span class="keyword"><ruby>尾根<rp>(</rp><rt>おね</rt><rp>)</rp></ruby></span></strong>と<strong><span class="keyword"><ruby>谷<rp>(</rp><rt>たに</rt><rp>)</rp></ruby></span></strong>の見分け方も大事だよ。等高線が低い方に突き出しているのが<strong>尾根</strong>、高い方に入り込んでいるのが<strong>谷</strong>だ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '尾根は山の背中で、谷は水が流れるところですね。等高線で読み取れるのはすごい！',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">等高線</span>の間隔がせまい＝急傾斜、広い＝ゆるやか。<span class="keyword">尾根</span>と<span class="keyword">谷</span>も読み取れる',
    },
    {
      type: 'quiz',
      question: '等高線の間隔がせまい場所の地形はどれか？',
      options: [
        { letter: 'A', text: 'ゆるやかな傾斜', correct: false },
        { letter: 'B', text: '急な傾斜', correct: true },
        { letter: 'C', text: '平坦な土地', correct: false },
        { letter: 'D', text: '窪地', correct: false },
      ],
      explanation:
        '<strong>正解はB</strong>です。<ruby>等高線<rp>(</rp><rt>とうこうせん</rt><rp>)</rp></ruby>の間隔がせまいほど<ruby>傾斜<rp>(</rp><rt>けいしゃ</rt><rp>)</rp></ruby>がきつく、広いほどゆるやかです。',
    },
    {
      type: 'date',
      text: '新旧の地形図の比較',
    },
    {
      type: 'narrator',
      text: '<ruby>国土<rp>(</rp><rt>こくど</rt><rp>)</rp></ruby><ruby>地理院<rp>(</rp><rt>ちりいん</rt><rp>)</rp></ruby>の「<strong>地理院地図</strong>」を使うと、昔と今の地形図や<ruby>空中<rp>(</rp><rt>くうちゅう</rt><rp>)</rp></ruby>写真を比べることができます。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '昔の地形図と今の地形図を比べると何がわかるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<strong><span class="keyword"><ruby>土地利用<rp>(</rp><rt>とちりよう</rt><rp>)</rp></ruby>の変化</span></strong>がわかるんだ！たとえば、昔は田畑だったところが<ruby>住宅地<rp>(</rp><rt>じゅうたくち</rt><rp>)</rp></ruby>に変わっていたり、新しい道路ができていたりするよ',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword">地理院地図</span></strong>は<ruby>国土<rp>(</rp><rt>こくど</rt><rp>)</rp></ruby><ruby>地理院<rp>(</rp><rt>ちりいん</rt><rp>)</rp></ruby>が提供しているサービスで、過去の地形図や<ruby>空中<rp>(</rp><rt>くうちゅう</rt><rp>)</rp></ruby>写真も見られるんだ。地域調査にとても役立つよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '地形図を比べることで、地域がどう変わったかがわかるんですね。おもしろい！',
    },
    {
      type: 'quiz',
      question: '2万5千分の1地形図で地図上の4cmは実際の距離で何mか？',
      options: [
        { letter: 'A', text: '1,000m', correct: true },
        { letter: 'B', text: '500m', correct: false },
        { letter: 'C', text: '100m', correct: false },
        { letter: 'D', text: '2,000m', correct: false },
      ],
      explanation:
        '<strong>正解はA「1,000m」</strong>です。4cm × 25,000 = 100,000cm = 1,000m（1km）です。',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">地理院地図</span>で新旧の地形図を比較し、<span class="keyword">土地利用の変化</span>を読み取れる',
    },
    {
      type: 'quiz',
      question:
        '国の機関が公開し、年代の違う空中写真や地形図を重ねて見られるウェブ地図は？',
      options: [
        { letter: 'A', text: 'Google マップ', correct: false },
        { letter: 'B', text: 'Yahoo!マップ', correct: false },
        { letter: 'C', text: 'OpenStreetMap', correct: false },
        { letter: 'D', text: '地理院地図', correct: true },
      ],
      explanation:
        '国土地理院の「地理院地図」では、昔と今の空中写真を比べて、住宅地や田畑の広がりがどう変わったか調べられます。',
    },
    {
      type: 'end',
      points: [
        '<strong>2万5千分の1</strong>地形図：地図上<strong>1cm = 実際250m</strong>',
        '<strong><ruby>等高線<rp>(</rp><rt>とうこうせん</rt><rp>)</rp></ruby></strong>の間隔がせまい＝<strong><ruby>傾斜<rp>(</rp><rt>けいしゃ</rt><rp>)</rp></ruby>がきつい</strong>、広い＝<strong>ゆるやか</strong>',
        '<strong><ruby>計曲線<rp>(</rp><rt>けいきょくせん</rt><rp>)</rp></ruby></strong>は50mごとの太い<ruby>等高線<rp>(</rp><rt>とうこうせん</rt><rp>)</rp></ruby>。<strong><ruby>尾根<rp>(</rp><rt>おね</rt><rp>)</rp></ruby></strong>と<strong><ruby>谷<rp>(</rp><rt>たに</rt><rp>)</rp></ruby></strong>を読み取る',
        '<strong>地理院地図</strong>で新旧の地形図・<ruby>空中<rp>(</rp><rt>くうちゅう</rt><rp>)</rp></ruby>写真を比較し<strong><ruby>土地利用<rp>(</rp><rt>とちりよう</rt><rp>)</rp></ruby>の変化</strong>を読み取る',
      ],
    },
  ],
};
