import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const invertebratesChat: HistoryChat = {
  id: 'sci1-invertebrates',
  icon: '🦀',
  title: '無脊椎動物と分類',
  subtitle: '〜中1生物〜 節足動物・軟体動物・動物の分類まとめ',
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
      text: '<ruby>無脊椎動物<rp>(</rp><rt>むせきついどうぶつ</rt><rp>)</rp></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>背骨<rp>(</rp><rt>せぼね</rt><rp>)</rp></ruby>をもたない<ruby>動物<rp>(</rp><rt>どうぶつ</rt><rp>)</rp></ruby>を<strong><span class="keyword"><ruby>無脊椎動物<rp>(</rp><rt>むせきついどうぶつ</rt><rp>)</rp></ruby></span></strong>といいます。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>無脊椎動物<rp>(</rp><rt>むせきついどうぶつ</rt><rp>)</rp></ruby>の中で大事なのは<strong><span class="keyword"><ruby>節足動物<rp>(</rp><rt>せっそくどうぶつ</rt><rp>)</rp></ruby></span></strong>と<strong><span class="keyword"><ruby>軟体動物<rp>(</rp><rt>なんたいどうぶつ</rt><rp>)</rp></ruby></span></strong>だよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '<ruby>節足動物<rp>(</rp><rt>せっそくどうぶつ</rt><rp>)</rp></ruby>ってどんな<ruby>特徴<rp>(</rp><rt>とくちょう</rt><rp>)</rp></ruby>がありますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<ruby>節足動物<rp>(</rp><rt>せっそくどうぶつ</rt><rp>)</rp></ruby>は体が<strong><span class="keyword"><ruby>外骨格<rp>(</rp><rt>がいこっかく</rt><rp>)</rp></ruby></span></strong>でおおわれていて、体やあしに<strong><ruby>節<rp>(</rp><rt>ふし</rt><rp>)</rp></ruby></strong>があるんだ。<br/><strong><span class="keyword"><ruby>昆虫類<rp>(</rp><rt>こんちゅうるい</rt><rp>)</rp></ruby></span></strong>：<ruby>頭<rp>(</rp><rt>あたま</rt><rp>)</rp></ruby>・<ruby>胸<rp>(</rp><rt>むね</rt><rp>)</rp></ruby>・<ruby>腹<rp>(</rp><rt>はら</rt><rp>)</rp></ruby>の3<ruby>部分<rp>(</rp><rt>ぶぶん</rt><rp>)</rp></ruby>、あしは<ruby>胸<rp>(</rp><rt>むね</rt><rp>)</rp></ruby>から<strong>3<ruby>対<rp>(</rp><rt>つい</rt><rp>)</rp></ruby>6本</strong><br/><strong><span class="keyword"><ruby>甲殻類<rp>(</rp><rt>こうかくるい</rt><rp>)</rp></ruby></span></strong>：エビ・カニなど',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '<ruby>軟体動物<rp>(</rp><rt>なんたいどうぶつ</rt><rp>)</rp></ruby>はどう<ruby>違<rp>(</rp><rt>ちが</rt><rp>)</rp></ruby>うんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<ruby>軟体動物<rp>(</rp><rt>なんたいどうぶつ</rt><rp>)</rp></ruby>は<ruby>外骨格<rp>(</rp><rt>がいこっかく</rt><rp>)</rp></ruby>がなく、<strong><span class="keyword"><ruby>外<rp>(</rp><rt>がい</rt><rp>)</rp></ruby>とう<ruby>膜<rp>(</rp><rt>まく</rt><rp>)</rp></ruby></span></strong>という<ruby>膜<rp>(</rp><rt>まく</rt><rp>)</rp></ruby>で<ruby>内臓<rp>(</rp><rt>ないぞう</rt><rp>)</rp></ruby>が<ruby>包<rp>(</rp><rt>つつ</rt><rp>)</rp></ruby>まれているんだ。イカ・タコ・アサリ・ハマグリなどがいるよ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">節足動物</span>＝外骨格、体やあしに節（昆虫類・甲殻類）。<span class="keyword">軟体動物</span>＝<span class="keyword">外とう膜</span>で内臓を包む（イカ・タコ・アサリ）',
    },
    {
      type: 'quiz',
      question: '軟体動物の内臓を包んでいるものは？',
      options: [
        { letter: 'A', text: '外骨格', correct: false },
        { letter: 'B', text: 'うろこ', correct: false },
        { letter: 'C', text: '外とう膜', correct: true },
        { letter: 'D', text: '殻', correct: false },
      ],
      explanation:
        '<strong>正解はC</strong>です。<ruby>軟体動物<rp>(</rp><rt>なんたいどうぶつ</rt><rp>)</rp></ruby>は<ruby>外<rp>(</rp><rt>がい</rt><rp>)</rp></ruby>とう<ruby>膜<rp>(</rp><rt>まく</rt><rp>)</rp></ruby>で<ruby>内臓<rp>(</rp><rt>ないぞう</rt><rp>)</rp></ruby>が<ruby>包<rp>(</rp><rt>つつ</rt><rp>)</rp></ruby>まれています。',
    },
    {
      type: 'date',
      text: '<ruby>節足動物<rp>(</rp><rt>せっそくどうぶつ</rt><rp>)</rp></ruby>のくわしいつくり',
    },
    {
      type: 'narrator',
      text: '<ruby>昆虫類<rp>(</rp><rt>こんちゅうるい</rt><rp>)</rp></ruby>と<ruby>甲殻類<rp>(</rp><rt>こうかくるい</rt><rp>)</rp></ruby>の体のつくりをくわしく<ruby>比較<rp>(</rp><rt>ひかく</rt><rp>)</rp></ruby>しましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>昆虫類<rp>(</rp><rt>こんちゅうるい</rt><rp>)</rp></ruby>の体のつくりをくわしく見てみよう！体は<strong><ruby>頭<rp>(</rp><rt>あたま</rt><rp>)</rp></ruby>・<ruby>胸<rp>(</rp><rt>むね</rt><rp>)</rp></ruby>・<ruby>腹<rp>(</rp><rt>はら</rt><rp>)</rp></ruby></strong>の3<ruby>部分<rp>(</rp><rt>ぶぶん</rt><rp>)</rp></ruby>で、あしは<ruby>胸<rp>(</rp><rt>むね</rt><rp>)</rp></ruby>から<strong>3<ruby>対<rp>(</rp><rt>つい</rt><rp>)</rp></ruby>6本</strong>。<ruby>呼吸<rp>(</rp><rt>こきゅう</rt><rp>)</rp></ruby>は<strong><span class="keyword"><ruby>気門<rp>(</rp><rt>きもん</rt><rp>)</rp></ruby></span></strong>から<ruby>空気<rp>(</rp><rt>くうき</rt><rp>)</rp></ruby>をとり入れるんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '<ruby>気門<rp>(</rp><rt>きもん</rt><rp>)</rp></ruby>ってどこにあるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<ruby>気門<rp>(</rp><rt>きもん</rt><rp>)</rp></ruby>は体の<ruby>横<rp>(</rp><rt>よこ</rt><rp>)</rp></ruby>にある小さな<ruby>穴<rp>(</rp><rt>あな</rt><rp>)</rp></ruby>で、ここから<ruby>空気<rp>(</rp><rt>くうき</rt><rp>)</rp></ruby>をとり入れているよ。バッタやカブトムシも同じしくみだね',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '一方、<strong><span class="keyword"><ruby>甲殻類<rp>(</rp><rt>こうかくるい</rt><rp>)</rp></ruby></span></strong>のエビやカニは<strong>えら</strong>で<ruby>呼吸<rp>(</rp><rt>こきゅう</rt><rp>)</rp></ruby>するんだ。同じ<ruby>節足動物<rp>(</rp><rt>せっそくどうぶつ</rt><rp>)</rp></ruby>でも生活する場所が<ruby>違<rp>(</rp><rt>ちが</rt><rp>)</rp></ruby>うから<ruby>呼吸法<rp>(</rp><rt>こきゅうほう</rt><rp>)</rp></ruby>も<ruby>違<rp>(</rp><rt>ちが</rt><rp>)</rp></ruby>うんだね',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'クモは<ruby>昆虫<rp>(</rp><rt>こんちゅう</rt><rp>)</rp></ruby>ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: 'いい<ruby>質問<rp>(</rp><rt>しつもん</rt><rp>)</rp></ruby>！クモは<ruby>節足動物<rp>(</rp><rt>せっそくどうぶつ</rt><rp>)</rp></ruby>だけど<strong><ruby>昆虫類<rp>(</rp><rt>こんちゅうるい</rt><rp>)</rp></ruby>ではない</strong>よ。クモはあしが<strong>4<ruby>対<rp>(</rp><rt>つい</rt><rp>)</rp></ruby>8本</strong>で、体は<ruby>頭胸部<rp>(</rp><rt>とうきょうぶ</rt><rp>)</rp></ruby>と<ruby>腹部<rp>(</rp><rt>ふくぶ</rt><rp>)</rp></ruby>の2<ruby>部分<rp>(</rp><rt>ぶぶん</rt><rp>)</rp></ruby>。<ruby>昆虫類<rp>(</rp><rt>こんちゅうるい</rt><rp>)</rp></ruby>は3<ruby>対<rp>(</rp><rt>つい</rt><rp>)</rp></ruby>6本だったよね',
    },
    {
      type: 'quiz',
      question: '昆虫類の呼吸で、空気をとり入れる器官は何？',
      options: [
        { letter: 'A', text: 'えら', correct: false },
        { letter: 'B', text: '気門', correct: true },
        { letter: 'C', text: '肺', correct: false },
        { letter: 'D', text: '皮膚', correct: false },
      ],
      explanation:
        '<strong>正解はB「気門」</strong>です。<ruby>昆虫類<rp>(</rp><rt>こんちゅうるい</rt><rp>)</rp></ruby>は体の<ruby>横<rp>(</rp><rt>よこ</rt><rp>)</rp></ruby>にある<ruby>気門<rp>(</rp><rt>きもん</rt><rp>)</rp></ruby>から<ruby>空気<rp>(</rp><rt>くうき</rt><rp>)</rp></ruby>をとり入れて<ruby>呼吸<rp>(</rp><rt>こきゅう</rt><rp>)</rp></ruby>します。',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">昆虫類</span>：頭・胸・腹、あし3対6本、<span class="keyword">気門</span>で呼吸。<span class="keyword">甲殻類</span>：えらで呼吸。クモは4対8本で昆虫類ではない',
    },
    {
      type: 'quiz',
      question: 'クモのあしは何本？',
      options: [
        { letter: 'A', text: '8本', correct: true },
        { letter: 'B', text: '6本', correct: false },
        { letter: 'C', text: '10本', correct: false },
        { letter: 'D', text: '12本', correct: false },
      ],
      explanation:
        '<strong>正解はA</strong>です。クモはあしが4<ruby>対<rp>(</rp><rt>つい</rt><rp>)</rp></ruby>8本で、3<ruby>対<rp>(</rp><rt>つい</rt><rp>)</rp></ruby>6本の<ruby>昆虫類<rp>(</rp><rt>こんちゅうるい</rt><rp>)</rp></ruby>ではありません。',
    },
    {
      type: 'date',
      text: '<ruby>軟体動物<rp>(</rp><rt>なんたいどうぶつ</rt><rp>)</rp></ruby>のくわしいつくり',
    },
    {
      type: 'narrator',
      text: 'イカの体のつくりを<ruby>中心<rp>(</rp><rt>ちゅうしん</rt><rp>)</rp></ruby>に、<ruby>軟体動物<rp>(</rp><rt>なんたいどうぶつ</rt><rp>)</rp></ruby>をくわしく見てみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'イカの体のつくりを見てみよう！<ruby>内臓<rp>(</rp><rt>ないぞう</rt><rp>)</rp></ruby>は<strong><span class="keyword"><ruby>外<rp>(</rp><rt>がい</rt><rp>)</rp></ruby>とう<ruby>膜<rp>(</rp><rt>まく</rt><rp>)</rp></ruby></span></strong>で<ruby>包<rp>(</rp><rt>つつ</rt><rp>)</rp></ruby>まれていて、あし（<ruby>腕<rp>(</rp><rt>うで</rt><rp>)</rp></ruby>）は<strong>10本</strong>あるよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'イカはどうやって<ruby>泳<rp>(</rp><rt>およ</rt><rp>)</rp></ruby>ぐんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: 'イカは<strong><ruby>水<rp>(</rp><rt>みず</rt><rp>)</rp></ruby>を<ruby>噴<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>き<ruby>出<rp>(</rp><rt>だ</rt><rp>)</rp></ruby>して</strong><ruby>移動<rp>(</rp><rt>いどう</rt><rp>)</rp></ruby>するんだ！<ruby>外<rp>(</rp><rt>がい</rt><rp>)</rp></ruby>とう<ruby>膜<rp>(</rp><rt>まく</rt><rp>)</rp></ruby>の中に水をため込んで、<ruby>勢<rp>(</rp><rt>いきお</rt><rp>)</rp></ruby>いよく<ruby>噴射<rp>(</rp><rt>ふんしゃ</rt><rp>)</rp></ruby>することで進むんだよ。ロケットみたいだね',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'アサリも<ruby>軟体動物<rp>(</rp><rt>なんたいどうぶつ</rt><rp>)</rp></ruby>ですよね？同じ<ruby>外<rp>(</rp><rt>がい</rt><rp>)</rp></ruby>とう<ruby>膜<rp>(</rp><rt>まく</rt><rp>)</rp></ruby>があるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'そうだよ！アサリも<ruby>外<rp>(</rp><rt>がい</rt><rp>)</rp></ruby>とう<ruby>膜<rp>(</rp><rt>まく</rt><rp>)</rp></ruby>があって、<ruby>貝殻<rp>(</rp><rt>かいがら</rt><rp>)</rp></ruby>の内側にあるんだ。アサリは<strong>えら</strong>で<ruby>呼吸<rp>(</rp><rt>こきゅう</rt><rp>)</rp></ruby>しているよ。<ruby>軟体動物<rp>(</rp><rt>なんたいどうぶつ</rt><rp>)</rp></ruby>のあしは<ruby>筋肉<rp>(</rp><rt>きんにく</rt><rp>)</rp></ruby>でできているのも<ruby>特徴<rp>(</rp><rt>とくちょう</rt><rp>)</rp></ruby>だね',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'ちなみに、ウニ・ヒトデは<strong><ruby>棘皮動物<rp>(</rp><rt>きょくひどうぶつ</rt><rp>)</rp></ruby></strong>、ミミズは<ruby>環形動物<rp>(</rp><rt>かんけいどうぶつ</rt><rp>)</rp></ruby>といって、<ruby>節足動物<rp>(</rp><rt>せっそくどうぶつ</rt><rp>)</rp></ruby>にも<ruby>軟体動物<rp>(</rp><rt>なんたいどうぶつ</rt><rp>)</rp></ruby>にも入らない<ruby>無脊椎動物<rp>(</rp><rt>むせきついどうぶつ</rt><rp>)</rp></ruby>もいるよ',
    },
    {
      type: 'image',
      src: '/images/science/grade1/biology/invertebrate-diversity.png',
      alt: '無脊椎動物の多様性',
      caption:
        '節足動物（甲虫）、軟体動物（イカ）、棘皮動物（ウニ）、環形動物（ミミズ）',
    },
    {
      type: 'summary-point',
      text: 'イカ：<span class="keyword">外とう膜</span>で内臓を包む、あし10本、水を噴き出して移動。アサリもえら呼吸。軟体動物のあしは<span class="keyword">筋肉</span>でできている',
    },
    {
      type: 'quiz',
      question: 'イカが敵からすばやく逃げるとき、ろうとを使ってどう移動する？',
      options: [
        { letter: 'A', text: 'あしで歩く', correct: false },
        { letter: 'B', text: 'ひれで泳ぐ', correct: false },
        { letter: 'C', text: '体をくねらせて進む', correct: false },
        { letter: 'D', text: '水を噴き出して移動する', correct: true },
      ],
      explanation:
        '<strong>正解はD</strong>です。イカは<ruby>外<rp>(</rp><rt>がい</rt><rp>)</rp></ruby>とう<ruby>膜<rp>(</rp><rt>まく</rt><rp>)</rp></ruby>の中に水をため込み、<ruby>噴射<rp>(</rp><rt>ふんしゃ</rt><rp>)</rp></ruby>して<ruby>移動<rp>(</rp><rt>いどう</rt><rp>)</rp></ruby>します。',
    },
    {
      type: 'date',
      text: '<ruby>動物<rp>(</rp><rt>どうぶつ</rt><rp>)</rp></ruby>の<ruby>分類<rp>(</rp><rt>ぶんるい</rt><rp>)</rp></ruby>まとめ',
    },
    {
      type: 'narrator',
      text: '<ruby>動物<rp>(</rp><rt>どうぶつ</rt><rp>)</rp></ruby>の<ruby>分類<rp>(</rp><rt>ぶんるい</rt><rp>)</rp></ruby>の<ruby>全体像<rp>(</rp><rt>ぜんたいぞう</rt><rp>)</rp></ruby>を整理しましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>動物<rp>(</rp><rt>どうぶつ</rt><rp>)</rp></ruby>の<ruby>分類<rp>(</rp><rt>ぶんるい</rt><rp>)</rp></ruby>フローを整理しよう！<br/>まず<strong><ruby>背骨<rp>(</rp><rt>せぼね</rt><rp>)</rp></ruby>の有無</strong>→<br/>あり＝<span class="keyword"><ruby>脊椎動物<rp>(</rp><rt>せきついどうぶつ</rt><rp>)</rp></ruby></span>（約7万種）<br/>なし＝<span class="keyword"><ruby>無脊椎動物<rp>(</rp><rt>むせきついどうぶつ</rt><rp>)</rp></ruby></span>（約146万種）',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<ruby>脊椎動物<rp>(</rp><rt>せきついどうぶつ</rt><rp>)</rp></ruby>は<strong>5グループ</strong>：<br/><ruby>変温<rp>(</rp><rt>へんおん</rt><rp>)</rp></ruby>：<ruby>魚類<rp>(</rp><rt>ぎょるい</rt><rp>)</rp></ruby>・<ruby>両生類<rp>(</rp><rt>りょうせいるい</rt><rp>)</rp></ruby>・ハチュウ<ruby>類<rp>(</rp><rt>るい</rt><rp>)</rp></ruby><br/><ruby>恒温<rp>(</rp><rt>こうおん</rt><rp>)</rp></ruby>：<ruby>鳥類<rp>(</rp><rt>ちょうるい</rt><rp>)</rp></ruby>・<ruby>哺乳類<rp>(</rp><rt>ほにゅうるい</rt><rp>)</rp></ruby><br/><ruby>無脊椎動物<rp>(</rp><rt>むせきついどうぶつ</rt><rp>)</rp></ruby>は<ruby>節足動物<rp>(</rp><rt>せっそくどうぶつ</rt><rp>)</rp></ruby>（<ruby>昆虫類<rp>(</rp><rt>こんちゅうるい</rt><rp>)</rp></ruby>・<ruby>甲殻類<rp>(</rp><rt>こうかくるい</rt><rp>)</rp></ruby>）・<ruby>軟体動物<rp>(</rp><rt>なんたいどうぶつ</rt><rp>)</rp></ruby>・その他',
    },
    {
      type: 'image',
      src: '/images/science/grade1/biology/invertebrate-groups.svg',
      alt: '無脊椎動物の分類',
      caption: '節足動物（昆虫類・甲殻類）と軟体動物',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'クジラやコウモリはどう<ruby>分類<rp>(</rp><rt>ぶんるい</rt><rp>)</rp></ruby>されるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'クジラは水中にいるけど<strong><ruby>哺乳類<rp>(</rp><rt>ほにゅうるい</rt><rp>)</rp></ruby></strong>だよ。<ruby>肺<rp>(</rp><rt>はい</rt><rp>)</rp></ruby><ruby>呼吸<rp>(</rp><rt>こきゅう</rt><rp>)</rp></ruby>で、<ruby>胎生<rp>(</rp><rt>たいせい</rt><rp>)</rp></ruby>で、<ruby>母乳<rp>(</rp><rt>ぼにゅう</rt><rp>)</rp></ruby>で子を育てるからね。コウモリも<ruby>空<rp>(</rp><rt>そら</rt><rp>)</rp></ruby>を<ruby>飛<rp>(</rp><rt>と</rt><rp>)</rp></ruby>ぶけど<strong><ruby>哺乳類<rp>(</rp><rt>ほにゅうるい</rt><rp>)</rp></ruby></strong>。<ruby>見<rp>(</rp><rt>み</rt><rp>)</rp></ruby>た<ruby>目<rp>(</rp><rt>め</rt><rp>)</rp></ruby>だけで判断しないで、<ruby>体<rp>(</rp><rt>からだ</rt><rp>)</rp></ruby>のつくりで分類するのが大事だよ！',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '<ruby>動物<rp>(</rp><rt>どうぶつ</rt><rp>)</rp></ruby>の<ruby>分類<rp>(</rp><rt>ぶんるい</rt><rp>)</rp></ruby>、よくわかりました！<ruby>背骨<rp>(</rp><rt>せぼね</rt><rp>)</rp></ruby>の有無で大きく分けて、<ruby>体表<rp>(</rp><rt>たいひょう</rt><rp>)</rp></ruby>・<ruby>呼吸法<rp>(</rp><rt>こきゅうほう</rt><rp>)</rp></ruby>・<ruby>体温<rp>(</rp><rt>たいおん</rt><rp>)</rp></ruby>・<ruby>生<rp>(</rp><rt>う</rt><rp>)</rp></ruby>まれ方で<ruby>細<rp>(</rp><rt>こま</rt><rp>)</rp></ruby>かく分けるんですね！',
    },
    {
      type: 'summary-point',
      text: '分類フロー：背骨の有無→<span class="keyword">脊椎動物</span>（5グループ）／<span class="keyword">無脊椎動物</span>（節足動物・軟体動物・その他）。見た目でなく体のつくりで分類する！',
    },
    {
      type: 'quiz',
      question: 'クジラはどのグループに分類される？',
      options: [
        { letter: 'A', text: '魚類', correct: false },
        { letter: 'B', text: 'ハチュウ類', correct: false },
        { letter: 'C', text: '哺乳類', correct: true },
        { letter: 'D', text: '軟体動物', correct: false },
      ],
      explanation:
        '<strong>正解はC</strong>です。クジラは水中にいますが、<ruby>肺<rp>(</rp><rt>はい</rt><rp>)</rp></ruby><ruby>呼吸<rp>(</rp><rt>こきゅう</rt><rp>)</rp></ruby>・<ruby>胎生<rp>(</rp><rt>たいせい</rt><rp>)</rp></ruby>・<ruby>母乳<rp>(</rp><rt>ぼにゅう</rt><rp>)</rp></ruby>で育てるため<ruby>哺乳類<rp>(</rp><rt>ほにゅうるい</rt><rp>)</rp></ruby>です。',
    },
    {
      type: 'end',
      points: [
        '<strong><ruby>節足動物<rp>(</rp><rt>せっそくどうぶつ</rt><rp>)</rp></ruby></strong>：<ruby>外骨格<rp>(</rp><rt>がいこっかく</rt><rp>)</rp></ruby>・<ruby>節<rp>(</rp><rt>ふし</rt><rp>)</rp></ruby>あり（<ruby>昆虫類<rp>(</rp><rt>こんちゅうるい</rt><rp>)</rp></ruby>：<ruby>頭<rp>(</rp><rt>あたま</rt><rp>)</rp></ruby>・<ruby>胸<rp>(</rp><rt>むね</rt><rp>)</rp></ruby>・<ruby>腹<rp>(</rp><rt>はら</rt><rp>)</rp></ruby>、あし3<ruby>対<rp>(</rp><rt>つい</rt><rp>)</rp></ruby>6本 ／ <ruby>甲殻類<rp>(</rp><rt>こうかくるい</rt><rp>)</rp></ruby>：エビ・カニ）',
        '<strong><ruby>昆虫類<rp>(</rp><rt>こんちゅうるい</rt><rp>)</rp></ruby></strong>は<ruby>気門<rp>(</rp><rt>きもん</rt><rp>)</rp></ruby>で<ruby>呼吸<rp>(</rp><rt>こきゅう</rt><rp>)</rp></ruby>、<strong><ruby>甲殻類<rp>(</rp><rt>こうかくるい</rt><rp>)</rp></ruby></strong>はえらで<ruby>呼吸<rp>(</rp><rt>こきゅう</rt><rp>)</rp></ruby>。クモは4<ruby>対<rp>(</rp><rt>つい</rt><rp>)</rp></ruby>8本で<ruby>昆虫類<rp>(</rp><rt>こんちゅうるい</rt><rp>)</rp></ruby>ではない',
        '<strong><ruby>軟体動物<rp>(</rp><rt>なんたいどうぶつ</rt><rp>)</rp></ruby></strong>：<ruby>外<rp>(</rp><rt>がい</rt><rp>)</rp></ruby>とう<ruby>膜<rp>(</rp><rt>まく</rt><rp>)</rp></ruby>で<ruby>内臓<rp>(</rp><rt>ないぞう</rt><rp>)</rp></ruby>を<ruby>包<rp>(</rp><rt>つつ</rt><rp>)</rp></ruby>む（イカ・タコ・アサリ）',
        '<ruby>動物<rp>(</rp><rt>どうぶつ</rt><rp>)</rp></ruby>の<ruby>分類<rp>(</rp><rt>ぶんるい</rt><rp>)</rp></ruby>：<ruby>背骨<rp>(</rp><rt>せぼね</rt><rp>)</rp></ruby>の有無→<ruby>脊椎動物<rp>(</rp><rt>せきついどうぶつ</rt><rp>)</rp></ruby>（5グループ）／<ruby>無脊椎動物<rp>(</rp><rt>むせきついどうぶつ</rt><rp>)</rp></ruby>（<ruby>節足動物<rp>(</rp><rt>せっそくどうぶつ</rt><rp>)</rp></ruby>・<ruby>軟体動物<rp>(</rp><rt>なんたいどうぶつ</rt><rp>)</rp></ruby>・その他）',
      ],
    },
  ],
};
