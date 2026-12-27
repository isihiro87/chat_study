import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const waterPressureChat: HistoryChat = {
  id: 'sci3-water-pressure',
  icon: '🌊',
  title: '水圧と浮力',
  subtitle: '水中ではたらく力',
  characters: [
    {
      id: 'teacher',
      name: '理科の先生',
      emoji: '👩‍🏫',
      colorFrom: '#059669',
      colorTo: '#34d399',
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
    // === 水圧と浮力 ===
    {
      type: 'date',
      text: '水圧と浮力',
    },
    {
      type: 'narrator',
      text: '水中では<strong><span class="keyword"><ruby>水圧<rp>(</rp><rt>すいあつ</rt><rp>)</rp></ruby></span></strong>があらゆる方向からはたらきます。水圧の単位は<strong><span class="keyword">パスカル（Pa）</span></strong>です。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'ゴム<ruby>膜<rp>(</rp><rt>まく</rt><rp>)</rp></ruby>を張った容器を水中に沈める実験をしてみよう。深く沈めるほど、ゴム膜のへこみはどうなると思う？',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '深いほど水圧が大きいから…へこみも大きくなりますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '正解！じゃあ同じ深さで、ゴム膜を上向き・横向き・下向きに変えたらどうなる？',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'え、下向きが一番大きい…わけじゃなくて、全部同じですか？水圧はあらゆる方向からはたらくから！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: 'すばらしい！水圧は<strong>深いほど大きく</strong>、<strong>あらゆる方向から</strong>等しくはたらくんだ。深くなるほど上にある水の<ruby>重力<rp>(</rp><rt>じゅうりょく</rt><rp>)</rp></ruby>が大きくなるからだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '水圧と<ruby>浮力<rp>(</rp><rt>ふりょく</rt><rp>)</rp></ruby>はどう関係しているんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '水中の直方体を考えよう。水平な下面と上面は面積が同じで、深い下面の方が水圧が大きい。下面を押し上げる力と上面を押し下げる力の<strong>差</strong>が<strong><span class="keyword"><ruby>浮力<rp>(</rp><rt>ふりょく</rt><rp>)</rp></ruby></span></strong>なんだ！',
    },
    {
      type: 'image',
      src: '/images/chat/buoyancy.webp',
      alt: '水平な上面を押す下向きの力より、下面を押す上向きの力が大きい',
      caption: '水から受ける力だけを示した模式図。上下の力の差が浮力。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '左右の水圧はどうなるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '左右の面では、同じ深さで水が押す力がつり合うよ。上下の力の差は、水圧の差（Pa）に面積（m²）をかけた値（N）だよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '浮力の大きさはどうやって計算するんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'ばねばかりを使う実験では、<strong>浮力 = 空気中の値 − 水中の値</strong> で求められるよ。例えば空気中で3Nの物体が、水中で2.2Nを示したら、浮力は0.8Nだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '浮力は深く沈めるほど大きくなるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: 'いい質問！完全に水中に沈んでいれば、<strong>深さは関係ない</strong>んだ。浮力の大きさは<strong>水中にある物体の体積</strong>で決まるよ。<ruby>質量<rp>(</rp><rt>しつりょう</rt><rp>)</rp></ruby>にも関係しない！',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'じゃあ同じ体積なら、鉄でも木でも浮力は同じなんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: 'その通り！そして水面に<ruby>浮<rp>(</rp><rt>う</rt><rp>)</rp></ruby>いている物体は、<strong>浮力 = 重力</strong> でつり合っているんだ。浮力が重力より大きければ浮き上がるし、小さければ<ruby>沈<rp>(</rp><rt>しず</rt><rp>)</rp></ruby>むよ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">水圧</span>は深いほど大きく、あらゆる方向から。<span class="keyword">浮力</span>（N）= ばねばかりの空気中での値 − 水中での値。同じ水なら、水に沈んだ部分の体積に比例！',
    },
    {
      type: 'quiz',
      question:
        '同じ水の中に、形が変わらない物体を完全に沈めた。浮力の大きさを決めるのはどれ？',
      options: [
        { letter: 'A', text: '物体の質量', correct: false },
        { letter: 'B', text: '物体を沈める深さ', correct: false },
        { letter: 'C', text: '水中にある物体の体積', correct: true },
        { letter: 'D', text: '物体の表面積', correct: false },
      ],
      explanation:
        '浮力は押しのけた水の重さと等しくなります。全部沈んだ後は、さらに深くしても押しのける水の体積は変わりません。',
    },
    {
      type: 'end',
      points: [
        '<strong><ruby>水圧<rp>(</rp><rt>すいあつ</rt><rp>)</rp></ruby></strong>は深いほど大きく、あらゆる方向からはたらく。単位はパスカル（Pa）',
        '<strong><ruby>浮力<rp>(</rp><rt>ふりょく</rt><rp>)</rp></ruby></strong>（N）= ばねばかりの空気中での値 − 水中での値',
        '浮力は<strong>水中にある物体の体積</strong>に比例。質量・深さには無関係',
        '水面に浮いている物体は<strong>浮力 = 重力</strong>でつり合っている',
      ],
    },
  ],
};
