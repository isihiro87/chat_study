import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const regionalDivisionChat: HistoryChat = {
  id: 'geo2-regional-division',
  icon: '🗺️',
  title: '地域区分の視点',
  subtitle: '〜中2地理〜 多様な視点で地域を分ける',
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
      text: '地域区分とは何か',
    },
    {
      type: 'narrator',
      text: '<strong>資料を読むポイント</strong><br/>地形で区切った地域と、人の移動で区切った地域は一致するかな？',
    },
    {
      type: 'narrator',
      text: '日本をさまざまな<ruby>視点<rp>(</rp><rt>してん</rt><rp>)</rp></ruby>で分けてみると、それぞれの地域の特色が見えてきます。<ruby>地域区分<rp>(</rp><rt>ちいきくぶん</rt><rp>)</rp></ruby>の考え方を学びましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword"><ruby>地域区分<rp>(</rp><rt>ちいきくぶん</rt><rp>)</rp></ruby></span></strong>とは、日本をさまざまな<ruby>基準<rp>(</rp><rt>きじゅん</rt><rp>)</rp></ruby>（<ruby>視点<rp>(</rp><rt>してん</rt><rp>)</rp></ruby>）でいくつかの地域に分けることだよ。こうすることで各地域の特色や<ruby>違<rp>(</rp><rt>ちが</rt><rp>)</rp></ruby>いが明確にわかるんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'どんな基準で分けるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<strong><span class="keyword"><ruby>自然的<rp>(</rp><rt>しぜんてき</rt><rp>)</rp></ruby>特徴</span></strong>（地形・気候など）で分けることもあれば、<strong><span class="keyword"><ruby>人文的<rp>(</rp><rt>じんぶんてき</rt><rp>)</rp></ruby>特徴</span></strong>（人口・産業・文化など）で分けることもあるよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'じゃあ、同じ場所でも分け方によって別の地域に入ることがあるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: 'その通り！それが大事なポイントだね。<strong>使う基準によって同じ地域でも異なる区分になる</strong>んだ。だからテーマや<ruby>目的<rp>(</rp><rt>もくてき</rt><rp>)</rp></ruby>に応じて適切な視点を選ぶことが大切だよ',
    },
    {
      type: 'image',
      src: '/images/geography/grade2/japan-features/regional-division.png',
      alt: 'さまざまな視点による地域区分の図',
      caption: '標高・人口・産業・移動時間など、視点で見え方が変わる',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">地域区分</span>：さまざまな基準で地域を分けること',
    },
    {
      type: 'quiz',
      question: '地域区分の基準として使われないものはどれ？',
      options: [
        { letter: 'A', text: '地形や気候', correct: false },
        { letter: 'B', text: '人口や産業', correct: false },
        { letter: 'C', text: '言語や方言', correct: false },
        { letter: 'D', text: '地域区分に使えない基準はない', correct: true },
      ],
      explanation:
        '<strong>正解はD</strong>です。地形・気候・人口・産業・文化などさまざまな<ruby>基準<rp>(</rp><rt>きじゅん</rt><rp>)</rp></ruby>で地域を区分できます。',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">自然的特徴</span>（地形・気候）と<span class="keyword">人文的特徴</span>（人口・産業）で区分',
    },
    {
      type: 'quiz',
      question: '人口や産業などの特徴による地域区分の基準を何というか？',
      options: [
        { letter: 'A', text: '自然的特徴', correct: false },
        { letter: 'B', text: '歴史的特徴', correct: false },
        { letter: 'C', text: '人文的特徴', correct: true },
        { letter: 'D', text: '経済的特徴', correct: false },
      ],
      explanation:
        '<strong>正解はC</strong>です。人口・産業・文化などの特徴を<ruby>人文的<rp>(</rp><rt>じんぶんてき</rt><rp>)</rp></ruby>特徴といい、地形・気候は<ruby>自然的<rp>(</rp><rt>しぜんてき</rt><rp>)</rp></ruby>特徴です。',
    },
    {
      type: 'date',
      text: '多様な視点による地域区分',
    },
    {
      type: 'narrator',
      text: '具体的にどのような視点で地域を分けることができるのか、いくつかの例を見てみましょう。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '具体的にはどんな視点がありますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'たくさんあるよ！<strong><span class="keyword"><ruby>標高<rp>(</rp><rt>ひょうこう</rt><rp>)</rp></ruby></span></strong>の<ruby>違<rp>(</rp><rt>ちが</rt><rp>)</rp></ruby>いで山地が多い地域と<ruby>平野<rp>(</rp><rt>へいや</rt><rp>)</rp></ruby>が広がる地域に分けたり、<strong><span class="keyword"><ruby>人口密度<rp>(</rp><rt>じんこうみつど</rt><rp>)</rp></ruby></span></strong>の違いで都市部と農村部に分けたりできるよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '産業で分けることもできますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'もちろん！<strong><span class="keyword"><ruby>産業別就業者数<rp>(</rp><rt>さんぎょうべつしゅうぎょうしゃすう</rt><rp>)</rp></ruby></span></strong>の違いで、<ruby>第一次産業<rp>(</rp><rt>だいいちじさんぎょう</rt><rp>)</rp></ruby>が多い地域と<ruby>第三次産業<rp>(</rp><rt>だいさんじさんぎょう</rt><rp>)</rp></ruby>が多い地域に分けられるよ。<strong><span class="keyword"><ruby>移動時間<rp>(</rp><rt>いどうじかん</rt><rp>)</rp></ruby></span></strong>で分けると、大都市からの<ruby>交通<rp>(</rp><rt>こうつう</rt><rp>)</rp></ruby>の便利さの違いもわかるんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'いろんな視点で見ると、同じ日本でも全然違う顔が見えるんですね！',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">標高</span>・<span class="keyword">人口密度</span>・<span class="keyword">産業別就業者数</span>・<span class="keyword">移動時間</span>など多様な視点',
    },
    {
      type: 'quiz',
      question: '都市部と農村部に分ける地域区分で使う視点はどれ？',
      options: [
        { letter: 'A', text: '標高', correct: false },
        { letter: 'B', text: '人口密度', correct: true },
        { letter: 'C', text: '移動時間', correct: false },
        { letter: 'D', text: '気温', correct: false },
      ],
      explanation:
        '<strong>正解はB</strong>です。<ruby>人口密度<rp>(</rp><rt>じんこうみつど</rt><rp>)</rp></ruby>の<ruby>違<rp>(</rp><rt>ちが</rt><rp>)</rp></ruby>いで都市部と農村部を区分できます。',
    },
    {
      type: 'comparison',
      title: '地域を分ける基準',
      rows: [
        ['地方区分', '北海道から九州までの七地方など'],
        ['生活圏', '通勤・通学や買い物による結びつき'],
      ],
    },
    {
      type: 'date',
      text: '7つの地方区分',
    },
    {
      type: 'narrator',
      text: '日本には<ruby>伝統的<rp>(</rp><rt>でんとうてき</rt><rp>)</rp></ruby>な地方区分があります。その特徴と<ruby>限界<rp>(</rp><rt>げんかい</rt><rp>)</rp></ruby>を考えてみましょう。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '一番よく使われる地域区分は何ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword">7つの地方区分</span></strong>だね。<ruby>北海道<rp>(</rp><rt>ほっかいどう</rt><rp>)</rp></ruby>・<ruby>東北<rp>(</rp><rt>とうほく</rt><rp>)</rp></ruby>・<ruby>関東<rp>(</rp><rt>かんとう</rt><rp>)</rp></ruby>・<ruby>中部<rp>(</rp><rt>ちゅうぶ</rt><rp>)</rp></ruby>・<ruby>近畿<rp>(</rp><rt>きんき</rt><rp>)</rp></ruby>・<ruby>中国四国<rp>(</rp><rt>ちゅうごくしこく</rt><rp>)</rp></ruby>・<ruby>九州<rp>(</rp><rt>きゅうしゅう</rt><rp>)</rp></ruby>の7つに分ける、最も一般的な区分だよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'この7つの区分だけで日本のことが全部わかりますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: 'いい質問だね。実は7地方区分だけでは<ruby>捉<rp>(</rp><rt>とら</rt><rp>)</rp></ruby>えきれない特色もあるんだ。たとえば同じ<ruby>中部地方<rp>(</rp><rt>ちゅうぶちほう</rt><rp>)</rp></ruby>でも、日本海側と太平洋側では気候が<strong>大きく異なる</strong>よね',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'だから、テーマに合わせていろんな視点で地域を見ることが大切なんですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'その通り！さまざまな視点で地域を見ることで、日本の<strong><span class="keyword"><ruby>多様性<rp>(</rp><rt>たようせい</rt><rp>)</rp></ruby></span></strong>をより深く理解できるんだよ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">7つの地方区分</span>：北海道・東北・関東・中部・近畿・中国四国・九州',
    },
    {
      type: 'quiz',
      question: '7地方区分だけでは捉えきれない特色の例として正しいものはどれ？',
      options: [
        {
          letter: 'A',
          text: '同じ中部地方でも日本海側と太平洋側で気候が異なる',
          correct: true,
        },
        { letter: 'B', text: '北海道は面積が広い', correct: false },
        { letter: 'C', text: '九州は南に位置する', correct: false },
        { letter: 'D', text: '関東は人口が多い', correct: false },
      ],
      explanation:
        '<strong>正解はA</strong>です。同じ<ruby>中部地方<rp>(</rp><rt>ちゅうぶちほう</rt><rp>)</rp></ruby>でも日本海側と太平洋側では気候が大きく異なるため、7地方区分だけでは<ruby>捉<rp>(</rp><rt>とら</rt><rp>)</rp></ruby>えきれません。',
    },
    {
      type: 'summary-point',
      text: 'テーマに応じた<span class="keyword">多様な視点</span>で地域を見ることが大切',
    },
    {
      type: 'quiz',
      question: '日本の伝統的な地方区分の数として正しいものはどれ？',
      options: [
        { letter: 'A', text: '5つ', correct: false },
        { letter: 'B', text: '6つ', correct: false },
        { letter: 'C', text: '8つ', correct: false },
        { letter: 'D', text: '7つ', correct: true },
      ],
      explanation:
        '<strong>正解はD「7つ」</strong>です。<ruby>北海道<rp>(</rp><rt>ほっかいどう</rt><rp>)</rp></ruby>・<ruby>東北<rp>(</rp><rt>とうほく</rt><rp>)</rp></ruby>・<ruby>関東<rp>(</rp><rt>かんとう</rt><rp>)</rp></ruby>・<ruby>中部<rp>(</rp><rt>ちゅうぶ</rt><rp>)</rp></ruby>・<ruby>近畿<rp>(</rp><rt>きんき</rt><rp>)</rp></ruby>・<ruby>中国四国<rp>(</rp><rt>ちゅうごくしこく</rt><rp>)</rp></ruby>・<ruby>九州<rp>(</rp><rt>きゅうしゅう</rt><rp>)</rp></ruby>の7つです。',
    },
    {
      type: 'end',
      points: [
        '<strong><ruby>地域区分<rp>(</rp><rt>ちいきくぶん</rt><rp>)</rp></ruby></strong>：さまざまな<ruby>基準<rp>(</rp><rt>きじゅん</rt><rp>)</rp></ruby>で地域を分け、特色や違いを明確にする',
        '<strong><ruby>自然的<rp>(</rp><rt>しぜんてき</rt><rp>)</rp></ruby>特徴</strong>（地形・気候）と<strong><ruby>人文的<rp>(</rp><rt>じんぶんてき</rt><rp>)</rp></ruby>特徴</strong>（人口・産業）の両方で区分できる',
        '<ruby>標高<rp>(</rp><rt>ひょうこう</rt><rp>)</rp></ruby>・<ruby>人口密度<rp>(</rp><rt>じんこうみつど</rt><rp>)</rp></ruby>・<ruby>産業別就業者数<rp>(</rp><rt>さんぎょうべつしゅうぎょうしゃすう</rt><rp>)</rp></ruby>・<ruby>移動時間<rp>(</rp><rt>いどうじかん</rt><rp>)</rp></ruby>など<strong>多様な視点</strong>がある',
        '<strong>7つの地方区分</strong>（<ruby>北海道<rp>(</rp><rt>ほっかいどう</rt><rp>)</rp></ruby>・<ruby>東北<rp>(</rp><rt>とうほく</rt><rp>)</rp></ruby>・<ruby>関東<rp>(</rp><rt>かんとう</rt><rp>)</rp></ruby>・<ruby>中部<rp>(</rp><rt>ちゅうぶ</rt><rp>)</rp></ruby>・<ruby>近畿<rp>(</rp><rt>きんき</rt><rp>)</rp></ruby>・<ruby>中国四国<rp>(</rp><rt>ちゅうごくしこく</rt><rp>)</rp></ruby>・<ruby>九州<rp>(</rp><rt>きゅうしゅう</rt><rp>)</rp></ruby>）が基本だが、テーマに応じた視点も大切',
      ],
    },
  ],
};
