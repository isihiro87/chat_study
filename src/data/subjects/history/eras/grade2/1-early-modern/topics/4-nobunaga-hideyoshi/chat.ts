import type { HistoryChat } from '../../../../../../../history-chat/types';

export const nobunagaHideyoshiChat: HistoryChat = {
  id: 'nobunaga-hideyoshi',
  icon: '🏰',
  title: '信長・秀吉の天下統一',
  subtitle: '〜16世紀後半〜 戦国の終焉と全国統一',
  characters: [
    {
      id: 'strategist',
      name: '戦国研究家',
      emoji: '⚔️',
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
      text: '1560年〜1590年',
    },
    {
      type: 'narrator',
      text: '<ruby>戦国時代<rp>(</rp><rt>せんごくじだい</rt><rp>)</rp></ruby>の終わりに、<strong><span class="keyword"><ruby>織田信長<rp>(</rp><rt>おだのぶなが</rt><rp>)</rp></ruby></span></strong>と<strong><span class="keyword"><ruby>豊臣秀吉<rp>(</rp><rt>とよとみひでよし</rt><rp>)</rp></ruby></span></strong>が<ruby>天下統一<rp>(</rp><rt>てんかとういつ</rt><rp>)</rp></ruby>を目指して活躍しました。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'strategist',
      expression: 'excited',
      text: '<strong>織田信長</strong>は1560年の<strong><span class="keyword"><span data-tooltip="織田信長が少数の兵で今川義元の大軍を破った戦い"><ruby>桶狭間の戦い<rp>(</rp><rt>おけはざまのたたかい</rt><rp>)</rp></ruby></span></span></strong>で<ruby>今川義元<rp>(</rp><rt>いまがわよしもと</rt><rp>)</rp></ruby>を破り、天下統一への第一歩を踏み出したんだ！',
    },
    {
      type: 'image',
      src: '/images/history/grade2/1-early-modern/unification-map.png',
      alt: '天下統一の過程',
      caption: '桶狭間→長篠→本能寺→小田原攻めの流れ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '信長は鉄砲も活用したんですよね？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'strategist',
      expression: 'explaining',
      text: 'そう！1575年の<strong><span class="keyword"><span data-tooltip="織田信長が鉄砲を大量に使い、武田の騎馬軍団を破った戦い"><ruby>長篠の戦い<rp>(</rp><rt>ながしののたたかい</rt><rp>)</rp></ruby></span></span></strong>では鉄砲を大量に使って、<ruby>武田<rp>(</rp><rt>たけだ</rt><rp>)</rp></ruby><ruby>騎馬軍団<rp>(</rp><rt>きばぐんだん</rt><rp>)</rp></ruby>を打ち破ったんだ。戦い方の<ruby>革命<rp>(</rp><rt>かくめい</rt><rp>)</rp></ruby>だったんだよ',
    },
    {
      type: 'image',
      src: '/images/history/grade2/1-early-modern/nagashino-battle-formation.png',
      alt: '長篠の戦い',
      caption: '鉄砲三段撃ちの織田軍 vs 武田騎馬隊',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '信長は城や<ruby>経済<rp>(</rp><rt>けいざい</rt><rp>)</rp></ruby>の面でもいろいろやったんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'strategist',
      expression: 'explaining',
      text: '<ruby>琵琶湖<rp>(</rp><rt>びわこ</rt><rp>)</rp></ruby>のほとりに<ruby>壮大<rp>(</rp><rt>そうだい</rt><rp>)</rp></ruby>な<strong><span class="keyword"><span data-tooltip="織田信長が琵琶湖のほとりに築いた壮大な城"><ruby>安土城<rp>(</rp><rt>あづちじょう</rt><rp>)</rp></ruby></span></span></strong>を築き、<ruby>城下<rp>(</rp><rt>じょうか</rt><rp>)</rp></ruby>では<strong><span class="keyword"><span data-tooltip="座の特権を廃止し、誰でも自由に商売できるようにした政策"><ruby>楽市楽座<rp>(</rp><rt>らくいちらくざ</rt><rp>)</rp></ruby></span></span></strong>の<ruby>政策<rp>(</rp><rt>せいさく</rt><rp>)</rp></ruby>で自由な商売を認めたんだ。<ruby>座<rp>(</rp><rt>ざ</rt><rp>)</rp></ruby>の<ruby>特権<rp>(</rp><rt>とっけん</rt><rp>)</rp></ruby>を<ruby>廃止<rp>(</rp><rt>はいし</rt><rp>)</rp></ruby>して<ruby>商業<rp>(</rp><rt>しょうぎょう</rt><rp>)</rp></ruby>を<ruby>活発<rp>(</rp><rt>かっぱつ</rt><rp>)</rp></ruby>にしたんだよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '戦いだけでなく、経済の仕組みも変えたんですね！ でも信長は天下統一できなかったんですよね？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'strategist',
      expression: 'thinking',
      text: 'そうなんだ…。1582年、<strong><span class="keyword"><span data-tooltip="1582年、家臣の明智光秀が織田信長を討った事件"><ruby>本能寺の変<rp>(</rp><rt>ほんのうじのへん</rt><rp>)</rp></ruby></span></span></strong>で<ruby>家臣<rp>(</rp><rt>かしん</rt><rp>)</rp></ruby>の<ruby>明智光秀<rp>(</rp><rt>あけちみつひで</rt><rp>)</rp></ruby>に討たれてしまったんだ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">織田信長</span>：<span class="keyword">桶狭間の戦い</span> → <span class="keyword">長篠の戦い</span>（鉄砲活用）→ <span class="keyword">安土城</span>・<span class="keyword">楽市楽座</span> → <span class="keyword">本能寺の変</span>で倒れる',
    },
    {
      type: 'quiz',
      question: '織田信長が城下の商工業を活性化するために行った政策は何？',
      options: [
        { letter: 'A', text: '楽市・楽座', correct: true },
        { letter: 'B', text: '参勤交代', correct: false },
        { letter: 'C', text: '太閤検地', correct: false },
        { letter: 'D', text: '刀狩', correct: false },
      ],
      explanation:
        '織田信長は楽市・楽座で、座が独占していた商売の特権などをなくし、城下町に商人を呼び込みました。',
    },
    {
      type: 'narrator',
      text: '<strong>豊臣秀吉</strong>は信長の事業を引き継ぎ、<ruby>全国統一<rp>(</rp><rt>ぜんこくとういつ</rt><rp>)</rp></ruby>を<ruby>達成<rp>(</rp><rt>たっせい</rt><rp>)</rp></ruby>しました。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'strategist',
      expression: 'explaining',
      text: '秀吉は<strong><span class="keyword"><span data-tooltip="豊臣秀吉が築いた巨大な城。天下統一の拠点となった"><ruby>大阪城<rp>(</rp><rt>おおさかじょう</rt><rp>)</rp></ruby></span></span></strong>を築いて<ruby>拠点<rp>(</rp><rt>きょてん</rt><rp>)</rp></ruby>とし、<ruby>朝廷<rp>(</rp><rt>ちょうてい</rt><rp>)</rp></ruby>から<strong><span class="keyword"><span data-tooltip="天皇を補佐して政治を行う最高の地位"><ruby>関白<rp>(</rp><rt>かんぱく</rt><rp>)</rp></ruby></span></span></strong>の位を<ruby>授<rp>(</rp><rt>さず</rt><rp>)</rp></ruby>かったんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '秀吉はいつ全国統一を達成したんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'strategist',
      expression: 'excited',
      text: '<strong>1590年</strong>に<ruby>北条氏<rp>(</rp><rt>ほうじょうし</rt><rp>)</rp></ruby>を<ruby>滅<rp>(</rp><rt>ほろ</rt><rp>)</rp></ruby>ぼして<strong><span class="keyword">全国統一</span></strong>を成し<ruby>遂<rp>(</rp><rt>と</rt><rp>)</rp></ruby>げたんだ！ <ruby>農民<rp>(</rp><rt>のうみん</rt><rp>)</rp></ruby>の出身ながら関白にまで上り詰めた、まさに戦国時代の<ruby>下剋上<rp>(</rp><rt>げこくじょう</rt><rp>)</rp></ruby>の<ruby>象徴<rp>(</rp><rt>しょうちょう</rt><rp>)</rp></ruby>だよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '農民から天下人になるなんてすごいですね！ 信長と秀吉、二人の力で戦国時代が終わったんですね',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">豊臣秀吉</span>：<span class="keyword">大阪城</span>を築き<span class="keyword">関白</span>に就任 → <strong>1590年</strong>に<span class="keyword">全国統一</span>達成！',
    },
    {
      type: 'quiz',
      question: '豊臣秀吉が全国統一を達成したのは何年？',
      options: [
        { letter: 'A', text: '1582年', correct: false },
        { letter: 'B', text: '1600年', correct: false },
        { letter: 'C', text: '1585年', correct: false },
        { letter: 'D', text: '1590年', correct: true },
      ],
      explanation:
        '<strong>正解はD「1590年」</strong>です。<ruby>豊臣秀吉<rp>(</rp><rt>とよとみひでよし</rt><rp>)</rp></ruby>は1590年に<ruby>北条氏<rp>(</rp><rt>ほうじょうし</rt><rp>)</rp></ruby>を<ruby>滅<rp>(</rp><rt>ほろ</rt><rp>)</rp></ruby>ぼし、<strong>全国統一</strong>を達成しました。',
    },
    {
      type: 'end',
      points: [
        '<strong><ruby>織田信長<rp>(</rp><rt>おだのぶなが</rt><rp>)</rp></ruby></strong>：<strong><ruby>桶狭間<rp>(</rp><rt>おけはざま</rt><rp>)</rp></ruby></strong>・<strong><ruby>長篠<rp>(</rp><rt>ながしの</rt><rp>)</rp></ruby></strong>の戦い。<strong><ruby>安土城<rp>(</rp><rt>あづちじょう</rt><rp>)</rp></ruby></strong>と<strong><ruby>楽市楽座<rp>(</rp><rt>らくいちらくざ</rt><rp>)</rp></ruby></strong>',
        '<strong><ruby>本能寺の変<rp>(</rp><rt>ほんのうじのへん</rt><rp>)</rp></ruby></strong>（1582年）：<ruby>明智光秀<rp>(</rp><rt>あけちみつひで</rt><rp>)</rp></ruby>の<ruby>謀反<rp>(</rp><rt>むほん</rt><rp>)</rp></ruby>で信長が倒れる',
        '<strong><ruby>豊臣秀吉<rp>(</rp><rt>とよとみひでよし</rt><rp>)</rp></ruby></strong>：<strong><ruby>大阪城<rp>(</rp><rt>おおさかじょう</rt><rp>)</rp></ruby></strong>を築き、<strong><ruby>関白<rp>(</rp><rt>かんぱく</rt><rp>)</rp></ruby></strong>に<ruby>就任<rp>(</rp><rt>しゅうにん</rt><rp>)</rp></ruby>',
        '<strong>全国統一</strong>（<strong>1590</strong>年）：<ruby>北条氏<rp>(</rp><rt>ほうじょうし</rt><rp>)</rp></ruby>を<ruby>滅<rp>(</rp><rt>ほろ</rt><rp>)</rp></ruby>ぼして達成',
      ],
    },
  ],
};
