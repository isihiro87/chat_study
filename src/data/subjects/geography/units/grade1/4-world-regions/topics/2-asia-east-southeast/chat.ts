import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const asiaEastSoutheastChat: HistoryChat = {
  id: 'geo1-asia-east-southeast',
  icon: '🏭',
  title: 'アジア州(2) 中国・韓国・東南アジア',
  subtitle: '〜中1地理〜 経済特区・一人っ子政策・ASEAN・プランテーション',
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
      text: '中国と韓国',
    },
    {
      type: 'narrator',
      text: '東アジアの大国・<ruby>中国<rp>(</rp><rt>ちゅうごく</rt><rp>)</rp></ruby>と<ruby>韓国<rp>(</rp><rt>かんこく</rt><rp>)</rp></ruby>の特徴を見ていきましょう。',
    },
    {
      type: 'narrator',
      text: '<strong>資料を読むポイント</strong><br/>東南アジアで、工場が集まる地域と農業が盛んな地域を比べよう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '中国は世界最大級の人口を持つ国だよ。<ruby>沿岸<rp>(</rp><rt>えんがん</rt><rp>)</rp></ruby>部に<strong><span class="keyword"><ruby>経済特区<rp>(</rp><rt>けいざいとっく</rt><rp>)</rp></ruby></span></strong>を設けて外国の企業を受け入れ、<strong>「世界の工場」</strong>とよばれるまでに<ruby>発展<rp>(</rp><rt>はってん</rt><rp>)</rp></ruby>したんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '世界の工場！すごいですね。でも何か問題はないんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: '急速な工業化で<strong><ruby>大気汚染<rp>(</rp><rt>たいきおせん</rt><rp>)</rp></ruby></strong>が深刻になっているんだ。それに沿岸部と<ruby>内陸<rp>(</rp><rt>ないりく</rt><rp>)</rp></ruby>部で<strong><ruby>経済格差<rp>(</rp><rt>けいざいかくさ</rt><rp>)</rp></ruby></strong>が広がっているのも大きな課題だよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '韓国はどんな特徴がありますか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '韓国は<ruby>輸出<rp>(</rp><rt>ゆしゅつ</rt><rp>)</rp></ruby>中心の<strong><span class="keyword">ハイテク工業</span></strong>が発展していて、<ruby>半導体<rp>(</rp><rt>はんどうたい</rt><rp>)</rp></ruby>やスマートフォンで世界をリードしているよ。<strong>K-POP</strong>や韓国ドラマも世界中で大人気だよね！',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'K-POP知ってます！でも韓国にも課題があるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>首都<rp>(</rp><rt>しゅと</rt><rp>)</rp></ruby>ソウルへの人口<ruby>集中<rp>(</rp><rt>しゅうちゅう</rt><rp>)</rp></ruby>（<ruby>過密<rp>(</rp><rt>かみつ</rt><rp>)</rp></ruby>）と<strong><ruby>少子高齢化<rp>(</rp><rt>しょうしこうれいか</rt><rp>)</rp></ruby></strong>が社会問題になっているんだ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">中国</span>：経済特区で「世界の工場」に。課題は大気汚染・経済格差',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">韓国</span>：ハイテク工業・K-POP。課題はソウル過密・少子高齢化',
    },
    {
      type: 'quiz',
      question: '中国の沿岸部と内陸部の間で広がっている問題は？',
      options: [
        { letter: 'A', text: '経済格差', correct: true },
        { letter: 'B', text: '人口減少', correct: false },
        { letter: 'C', text: '言語の違い', correct: false },
        { letter: 'D', text: '宗教対立', correct: false },
      ],
      explanation:
        '<strong>正解はA</strong>です。中国では<ruby>経済特区<rp>(</rp><rt>けいざいとっく</rt><rp>)</rp></ruby>のある<ruby>沿岸<rp>(</rp><rt>えんがん</rt><rp>)</rp></ruby>部と<ruby>内陸<rp>(</rp><rt>ないりく</rt><rp>)</rp></ruby>部の間に大きな<ruby>経済格差<rp>(</rp><rt>けいざいかくさ</rt><rp>)</rp></ruby>が広がっています。',
    },
    {
      type: 'date',
      text: '中国の人口政策と西部大開発',
    },
    {
      type: 'narrator',
      text: '<ruby>中国<rp>(</rp><rt>ちゅうごく</rt><rp>)</rp></ruby>の人口問題と、<ruby>内陸<rp>(</rp><rt>ないりく</rt><rp>)</rp></ruby>部の<ruby>開発<rp>(</rp><rt>かいはつ</rt><rp>)</rp></ruby>について見てみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '中国の人口は約<strong>14<ruby>億<rp>(</rp><rt>おく</rt><rp>)</rp></ruby>3000万人</strong>で、<strong><ruby>漢族<rp>(</rp><rt>かんぞく</rt><rp>)</rp></ruby></strong>が全体の約90%を<ruby>占<rp>(</rp><rt>し</rt><rp>)</rp></ruby>めているよ。他にも<strong><ruby>少数民族<rp>(</rp><rt>しょうすうみんぞく</rt><rp>)</rp></ruby></strong>が55もあるんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '14億人！人口が<ruby>増<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby>えすぎて問題にならなかったんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: 'そこで中国は<strong><span class="keyword"><ruby>一人<rp>(</rp><rt>ひとり</rt><rp>)</rp></ruby>っ子<ruby>政策<rp>(</rp><rt>せいさく</rt><rp>)</rp></ruby></span></strong>を実施したんだ。1<ruby>組<rp>(</rp><rt>くみ</rt><rp>)</rp></ruby>の<ruby>夫婦<rp>(</rp><rt>ふうふ</rt><rp>)</rp></ruby>に子どもを1人だけにする政策だよ。でも<ruby>少子高齢化<rp>(</rp><rt>しょうしこうれいか</rt><rp>)</rp></ruby>や<ruby>労働力<rp>(</rp><rt>ろうどうりょく</rt><rp>)</rp></ruby>不足が深刻になって、<strong>2015年に<ruby>廃止<rp>(</rp><rt>はいし</rt><rp>)</rp></ruby></strong>されたんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '<ruby>沿岸<rp>(</rp><rt>えんがん</rt><rp>)</rp></ruby>部と内陸部の<ruby>格差<rp>(</rp><rt>かくさ</rt><rp>)</rp></ruby>の話も聞きましたが、それを解決する政策はあるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<strong><span class="keyword"><ruby>西部大開発<rp>(</rp><rt>せいぶだいかいはつ</rt><rp>)</rp></ruby></span></strong>という政策だよ。<ruby>経済特区<rp>(</rp><rt>けいざいとっく</rt><rp>)</rp></ruby>のある沿岸部（<strong><span class="keyword">シェンチェン</span></strong>など）は急速に発展したけど、内陸部は取り残されたんだ。そこで内陸部のインフラ<ruby>整備<rp>(</rp><rt>せいび</rt><rp>)</rp></ruby>や産業<ruby>振興<rp>(</rp><rt>しんこう</rt><rp>)</rp></ruby>を進めているんだよ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">一人っ子政策</span>：2015年廃止。<span class="keyword">西部大開発</span>：沿岸部と内陸部の経済格差を縮小する政策',
    },
    {
      type: 'quiz',
      question:
        '中国で沿岸部と内陸部の経済格差を縮小するために進められている政策は？',
      options: [
        { letter: 'A', text: '一人っ子政策', correct: false },
        { letter: 'B', text: '経済特区', correct: false },
        { letter: 'C', text: '改革開放', correct: false },
        { letter: 'D', text: '西部大開発', correct: true },
      ],
      explanation:
        '<strong>正解はD</strong>です。<ruby>西部大開発<rp>(</rp><rt>せいぶだいかいはつ</rt><rp>)</rp></ruby>は<ruby>内陸<rp>(</rp><rt>ないりく</rt><rp>)</rp></ruby>部のインフラ<ruby>整備<rp>(</rp><rt>せいび</rt><rp>)</rp></ruby>や産業<ruby>振興<rp>(</rp><rt>しんこう</rt><rp>)</rp></ruby>を進める政策です。',
    },
    {
      type: 'date',
      text: '東南アジア',
    },
    {
      type: 'narrator',
      text: '<ruby>東南<rp>(</rp><rt>とうなん</rt><rp>)</rp></ruby>アジアは、<ruby>熱帯<rp>(</rp><rt>ねったい</rt><rp>)</rp></ruby>の気候を生かした農業と、近年の急速な<ruby>経済成長<rp>(</rp><rt>けいざいせいちょう</rt><rp>)</rp></ruby>が注目される地域です。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '東南アジアでは<ruby>稲作<rp>(</rp><rt>いなさく</rt><rp>)</rp></ruby>が盛んで、タイやベトナムは世界有数の米の<ruby>輸出国<rp>(</rp><rt>ゆしゅつこく</rt><rp>)</rp></ruby>だよ。また、<strong><span class="keyword">プランテーション</span></strong>で天然ゴムやパーム<ruby>油<rp>(</rp><rt>ゆ</rt><rp>)</rp></ruby>を大規模に<ruby>栽培<rp>(</rp><rt>さいばい</rt><rp>)</rp></ruby>しているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'ASEANってニュースで聞きますが、どんな組織ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<strong><span class="keyword">ASEAN（東南アジア<ruby>諸国連合<rp>(</rp><rt>しょこくれんごう</rt><rp>)</rp></ruby>）</span></strong>は、東南アジアの10か国が加盟する組織だよ。<ruby>経済協力<rp>(</rp><rt>けいざいきょうりょく</rt><rp>)</rp></ruby>や政治的な<ruby>安定<rp>(</rp><rt>あんてい</rt><rp>)</rp></ruby>を目指しているんだ',
    },
    {
      type: 'image',
      src: '/images/geography/grade1/world-regions/asean-map.png',
      alt: 'ASEAN加盟10か国を色分けした東南アジアの地図',
      caption: 'ASEAN（東南アジア諸国連合）加盟国',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '外国の工場もたくさん進出しているんですよね？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: 'そうだね。<ruby>賃金<rp>(</rp><rt>ちんぎん</rt><rp>)</rp></ruby>が安い<ruby>労働力<rp>(</rp><rt>ろうどうりょく</rt><rp>)</rp></ruby>を求めて外国企業が進出しているけど、都市部では<strong>スラム</strong>や<strong><ruby>交通渋滞<rp>(</rp><rt>こうつうじゅうたい</rt><rp>)</rp></ruby></strong>が深刻な問題になっているんだ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">東南アジア</span>：稲作・プランテーション。<span class="keyword">ASEAN</span>で経済協力。課題はスラム・交通渋滞',
    },
    {
      type: 'quiz',
      question: '東南アジアの10か国が加盟する経済協力組織は？',
      options: [
        { letter: 'A', text: 'EU', correct: false },
        { letter: 'B', text: 'APEC', correct: false },
        { letter: 'C', text: 'ASEAN', correct: true },
        { letter: 'D', text: 'OPEC', correct: false },
      ],
      explanation:
        '<strong>正解はC</strong>です。ASEAN（<ruby>東南<rp>(</rp><rt>とうなん</rt><rp>)</rp></ruby>アジア<ruby>諸国連合<rp>(</rp><rt>しょこくれんごう</rt><rp>)</rp></ruby>）は東南アジアの10か国が加盟する組織です。',
    },
    {
      type: 'date',
      text: '東南アジアの農業と環境',
    },
    {
      type: 'narrator',
      text: '東南アジアの農業と<ruby>環境問題<rp>(</rp><rt>かんきょうもんだい</rt><rp>)</rp></ruby>についてくわしく見てみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '東南アジアでは季節風を利用して、同じ田で年に2回米を<ruby>収穫<rp>(</rp><rt>しゅうかく</rt><rp>)</rp></ruby>する<strong><span class="keyword"><ruby>二期作<rp>(</rp><rt>にきさく</rt><rp>)</rp></ruby></span></strong>が行われているよ。温暖な気候と豊富な雨のおかげだね',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '年に2回も！日本だと1回ですよね。すごい<ruby>効率<rp>(</rp><rt>こうりつ</rt><rp>)</rp></ruby>ですね',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: 'ただ、問題もあるんだ。<ruby>海岸<rp>(</rp><rt>かいがん</rt><rp>)</rp></ruby>部に広がる<strong><span class="keyword">マングローブ</span></strong>の<ruby>森林<rp>(</rp><rt>しんりん</rt><rp>)</rp></ruby>が、えびの<ruby>養殖場<rp>(</rp><rt>ようしょくじょう</rt><rp>)</rp></ruby>への<ruby>転用<rp>(</rp><rt>てんよう</rt><rp>)</rp></ruby>などで減少しているんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'マングローブがなくなると、どんな問題が起きるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'マングローブは<ruby>魚介類<rp>(</rp><rt>ぎょかいるい</rt><rp>)</rp></ruby>の<ruby>繁殖地<rp>(</rp><rt>はんしょくち</rt><rp>)</rp></ruby>であり、海岸の<ruby>浸食<rp>(</rp><rt>しんしょく</rt><rp>)</rp></ruby>を防ぐ役割もあるんだ。減少すると<ruby>生態系<rp>(</rp><rt>せいたいけい</rt><rp>)</rp></ruby>に大きな影響が出てしまうんだよ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">二期作</span>：年に2回米を収穫。<span class="keyword">マングローブ</span>の減少が環境問題に',
    },
    {
      type: 'comparison',
      title: '東南アジアの産業',
      rows: [
        ['農園', '天然ゴムや油やしを栽培'],
        ['工業団地', '海外企業が進出し、機械などを生産'],
      ],
    },
    {
      type: 'quiz',
      question: '中国が沿岸部に設けて工業化を進めた地域を何というか？',
      options: [
        { letter: 'A', text: '自由貿易港', correct: false },
        { letter: 'B', text: '経済特区', correct: true },
        { letter: 'C', text: '工業団地', correct: false },
        { letter: 'D', text: '開発特区', correct: false },
      ],
      explanation:
        '<strong>正解はB「<ruby>経済特区<rp>(</rp><rt>けいざいとっく</rt><rp>)</rp></ruby>」</strong>です。中国は沿岸部に経済特区を設けて外国企業を受け入れ、「世界の工場」とよばれるまでに発展しました。',
    },
    {
      type: 'end',
      points: [
        '<strong>中国</strong>：<ruby>経済特区<rp>(</rp><rt>けいざいとっく</rt><rp>)</rp></ruby>で「世界の工場」に。<strong>一人っ子政策</strong>（2015年廃止）・<strong>西部大開発</strong>',
        '<strong>韓国</strong>：ハイテク工業・K-POP。ソウル<ruby>過密<rp>(</rp><rt>かみつ</rt><rp>)</rp></ruby>・<ruby>少子高齢化<rp>(</rp><rt>しょうしこうれいか</rt><rp>)</rp></ruby>が課題',
        '<strong>東南アジア</strong>：<ruby>二期作<rp>(</rp><rt>にきさく</rt><rp>)</rp></ruby>・プランテーション・マングローブ。<strong>ASEAN</strong>で経済協力',
      ],
    },
  ],
};
