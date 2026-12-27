import type { HistoryChat } from '../../../../../../../history-chat/types';

export const kamakuraCultureChat: HistoryChat = {
  id: 'kamakura-culture',
  icon: '🙏',
  title: '鎌倉文化と新しい仏教',
  subtitle: '〜鎌倉時代〜 力強い文化と鎌倉新仏教',
  characters: [
    {
      id: 'monk',
      name: '僧侶',
      emoji: '🙏',
      colorFrom: '#7c3aed',
      colorTo: '#a78bfa',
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
      text: '鎌倉時代',
    },
    {
      type: 'narrator',
      text: '<ruby>鎌倉時代<rp>(</rp><rt>かまくらじだい</rt><rp>)</rp></ruby>には武士の<ruby>気風<rp>(</rp><rt>きふう</rt><rp>)</rp></ruby>を<ruby>反映<rp>(</rp><rt>はんえい</rt><rp>)</rp></ruby>した力強い文化が生まれ、わかりやすい教えの<strong><span class="keyword"><ruby>鎌倉新仏教<rp>(</rp><rt>かまくらしんぶっきょう</rt><rp>)</rp></ruby></span></strong>が<ruby>民衆<rp>(</rp><rt>みんしゅう</rt><rp>)</rp></ruby>に広まりました。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'monk',
      expression: 'explaining',
      text: '<ruby>東大寺<rp>(</rp><rt>とうだいじ</rt><rp>)</rp></ruby><ruby>南大門<rp>(</rp><rt>なんだいもん</rt><rp>)</rp></ruby>の<strong><span class="keyword"><ruby>金剛力士像<rp>(</rp><rt>こんごうりきしぞう</rt><rp>)</rp></ruby></span></strong>は<strong><span class="keyword"><ruby>運慶<rp>(</rp><rt>うんけい</rt><rp>)</rp></ruby></span></strong>らが作った力強い<ruby>彫刻<rp>(</rp><rt>ちょうこく</rt><rp>)</rp></ruby>だよ。<span data-tooltip="写実的で力強い作風が特徴の鎌倉時代の仏師">運慶</span>の作品はまさに武士の時代にふさわしい<ruby>迫力<rp>(</rp><rt>はくりょく</rt><rp>)</rp></ruby>があるんだ',
    },
    {
      type: 'image',
      src: '/images/history/grade1/4-warrior-kamakura/kongo-rikishi.png',
      alt: '金剛力士像',
      caption: '運慶・快慶による東大寺南大門の金剛力士像',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '鎌倉時代の文学はどんなものがありましたか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'monk',
      expression: 'excited',
      text: '<strong><span class="keyword"><ruby>平家物語<rp>(</rp><rt>へいけものがたり</rt><rp>)</rp></ruby></span></strong>は平氏の<ruby>栄華<rp>(</rp><rt>えいが</rt><rp>)</rp></ruby>と<ruby>滅亡<rp>(</rp><rt>めつぼう</rt><rp>)</rp></ruby>を<ruby>描<rp>(</rp><rt>えが</rt><rp>)</rp></ruby>いた<ruby>軍記物<rp>(</rp><rt>ぐんきもの</rt><rp>)</rp></ruby>だよ！<strong><span class="keyword"><ruby>琵琶法師<rp>(</rp><rt>びわほうし</rt><rp>)</rp></ruby></span></strong>が<ruby>琵琶<rp>(</rp><rt>びわ</rt><rp>)</rp></ruby>を<ruby>弾<rp>(</rp><rt>ひ</rt><rp>)</rp></ruby>きながら語り広めたんだ。「<ruby>祇園精舎<rp>(</rp><rt>ぎおんしょうじゃ</rt><rp>)</rp></ruby>の<ruby>鐘<rp>(</rp><rt>かね</rt><rp>)</rp></ruby>の声…」',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '琵琶を弾きながら語るなんて、すごい伝え方ですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'monk',
      expression: 'thinking',
      text: '<ruby>随筆<rp>(</rp><rt>ずいひつ</rt><rp>)</rp></ruby>文学も盛んだったよ。<ruby>鴨長明<rp>(</rp><rt>かものちょうめい</rt><rp>)</rp></ruby>の<strong><span class="keyword"><ruby>方丈記<rp>(</rp><rt>ほうじょうき</rt><rp>)</rp></ruby></span></strong>や<ruby>兼好法師<rp>(</rp><rt>けんこうほうし</rt><rp>)</rp></ruby>の<strong><span class="keyword"><ruby>徒然草<rp>(</rp><rt>つれづれぐさ</rt><rp>)</rp></ruby></span></strong>は、<ruby>無常観<rp>(</rp><rt>むじょうかん</rt><rp>)</rp></ruby>を表した名作だね',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">金剛力士像</span>（<span class="keyword">運慶</span>ら）、<span class="keyword">平家物語</span>（<span class="keyword">琵琶法師</span>が語る）、<span class="keyword">方丈記</span>・<span class="keyword">徒然草</span>（随筆文学）',
    },
    {
      type: 'quiz',
      question: '快慶らとともに東大寺南大門の金剛力士像を制作した仏師は？',
      options: [
        { letter: 'A', text: '運慶', correct: true },
        { letter: 'B', text: '鞍作鳥', correct: false },
        { letter: 'C', text: '定朝', correct: false },
        { letter: 'D', text: '行基', correct: false },
      ],
      explanation:
        '<strong>正解はA「<ruby>運慶<rp>(</rp><rt>うんけい</rt><rp>)</rp></ruby>」</strong>です。<strong>運慶</strong>は<ruby>快慶<rp>(</rp><rt>かいけい</rt><rp>)</rp></ruby>らとともに<ruby>東大寺<rp>(</rp><rt>とうだいじ</rt><rp>)</rp></ruby><ruby>南大門<rp>(</rp><rt>なんだいもん</rt><rp>)</rp></ruby>の<ruby>金剛力士像<rp>(</rp><rt>こんごうりきしぞう</rt><rp>)</rp></ruby>を<ruby>制作<rp>(</rp><rt>せいさく</rt><rp>)</rp></ruby>しました。力強く<ruby>写実的<rp>(</rp><rt>しゃじつてき</rt><rp>)</rp></ruby>な作風が特徴です。',
    },
    {
      type: 'narrator',
      text: '鎌倉時代には、<ruby>念仏<rp>(</rp><rt>ねんぶつ</rt><rp>)</rp></ruby>や<ruby>題目<rp>(</rp><rt>だいもく</rt><rp>)</rp></ruby>を<ruby>唱<rp>(</rp><rt>とな</rt><rp>)</rp></ruby>えるだけで救われるという<strong>鎌倉新仏教</strong>が広まりました。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'monk',
      expression: 'explaining',
      text: '<strong><span class="keyword"><ruby>法然<rp>(</rp><rt>ほうねん</rt><rp>)</rp></ruby></span></strong>は「<ruby>南無阿弥陀仏<rp>(</rp><rt>なむあみだぶつ</rt><rp>)</rp></ruby>」と念仏を唱えれば救われると<strong><span class="keyword"><ruby>浄土宗<rp>(</rp><rt>じょうどしゅう</rt><rp>)</rp></ruby></span></strong>を開いたんだ。<ruby>弟子<rp>(</rp><rt>でし</rt><rp>)</rp></ruby>の<strong><span class="keyword"><ruby>親鸞<rp>(</rp><rt>しんらん</rt><rp>)</rp></ruby></span></strong>はさらに信仰を深め<strong><span class="keyword"><ruby>浄土真宗<rp>(</rp><rt>じょうどしんしゅう</rt><rp>)</rp></ruby></span></strong>を広めたよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '他にはどんな<ruby>宗派<rp>(</rp><rt>しゅうは</rt><rp>)</rp></ruby>がありましたか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'monk',
      expression: 'excited',
      text: '<strong><span class="keyword"><ruby>日蓮<rp>(</rp><rt>にちれん</rt><rp>)</rp></ruby></span></strong>は「<ruby>南無妙法蓮華経<rp>(</rp><rt>なむみょうほうれんげきょう</rt><rp>)</rp></ruby>」と唱える<strong><span class="keyword"><ruby>日蓮宗<rp>(</rp><rt>にちれんしゅう</rt><rp>)</rp></ruby></span></strong>（<ruby>法華宗<rp>(</rp><rt>ほっけしゅう</rt><rp>)</rp></ruby>）を開き、<strong><span class="keyword"><ruby>一遍<rp>(</rp><rt>いっぺん</rt><rp>)</rp></ruby></span></strong>は<ruby>踊<rp>(</rp><rt>おど</rt><rp>)</rp></ruby>り念仏で全国を<ruby>巡<rp>(</rp><rt>めぐ</rt><rp>)</rp></ruby>り<strong><span class="keyword"><ruby>時宗<rp>(</rp><rt>じしゅう</rt><rp>)</rp></ruby></span></strong>を広めたんだ！',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '武士に人気の<ruby>仏教<rp>(</rp><rt>ぶっきょう</rt><rp>)</rp></ruby>もあったんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'monk',
      expression: 'happy',
      text: '武士には<strong><span class="keyword"><ruby>禅宗<rp>(</rp><rt>ぜんしゅう</rt><rp>)</rp></ruby></span></strong>が人気だったよ。<strong><span class="keyword"><ruby>栄西<rp>(</rp><rt>えいさい</rt><rp>)</rp></ruby></span></strong>が伝えた<strong><span class="keyword"><ruby>臨済宗<rp>(</rp><rt>りんざいしゅう</rt><rp>)</rp></ruby></span></strong>は<ruby>座禅<rp>(</rp><rt>ざぜん</rt><rp>)</rp></ruby>と<ruby>問答<rp>(</rp><rt>もんどう</rt><rp>)</rp></ruby>を重視し、<strong><span class="keyword"><ruby>道元<rp>(</rp><rt>どうげん</rt><rp>)</rp></ruby></span></strong>が伝えた<strong><span class="keyword"><ruby>曹洞宗<rp>(</rp><rt>そうとうしゅう</rt><rp>)</rp></ruby></span></strong>はひたすら座禅を行うことを重視したんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '<strong>臨済宗</strong>と<strong>曹洞宗</strong>の違いはどこですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'monk',
      expression: 'explaining',
      text: '<strong>臨済宗</strong>は<ruby>座禅<rp>(</rp><rt>ざぜん</rt><rp>)</rp></ruby>に加えて<ruby>師<rp>(</rp><rt>し</rt><rp>)</rp></ruby>との問答を通じて<ruby>悟<rp>(</rp><rt>さと</rt><rp>)</rp></ruby>りを目指す。<strong>曹洞宗</strong>はひたすら座禅に<ruby>打<rp>(</rp><rt>う</rt><rp>)</rp></ruby>ち<ruby>込<rp>(</rp><rt>こ</rt><rp>)</rp></ruby>む「<ruby>只管打坐<rp>(</rp><rt>しかんたざ</rt><rp>)</rp></ruby>」を大切にするよ。どちらも<ruby>精神<rp>(</rp><rt>せいしん</rt><rp>)</rp></ruby>を<ruby>鍛<rp>(</rp><rt>きた</rt><rp>)</rp></ruby>える教えが武士に合っていたんだ',
    },
    {
      type: 'image',
      src: '/images/history/grade1/4-warrior-kamakura/kamakura-buddhism-sects.png',
      alt: '鎌倉新仏教',
      caption: '浄土宗・浄土真宗・時宗・日蓮宗・臨済宗・曹洞宗の比較',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'それぞれの身分に合った仏教が広まったんですね！わかりやすいです',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">浄土宗</span>（<span class="keyword">法然</span>）・<span class="keyword">浄土真宗</span>（<span class="keyword">親鸞</span>）・<span class="keyword">日蓮宗</span>（<span class="keyword">日蓮</span>）・<span class="keyword">時宗</span>（<span class="keyword">一遍</span>）・<span class="keyword">禅宗</span>（武士に人気）',
    },
    {
      type: 'quiz',
      question:
        '「南無阿弥陀仏」と念仏を唱えて救われると説き、浄土宗を開いたのは？',
      options: [
        { letter: 'A', text: '親鸞', correct: false },
        { letter: 'B', text: '一遍', correct: false },
        { letter: 'C', text: '日蓮', correct: false },
        { letter: 'D', text: '法然', correct: true },
      ],
      explanation:
        '<strong>正解はD「<ruby>法然<rp>(</rp><rt>ほうねん</rt><rp>)</rp></ruby>」</strong>です。<strong>法然</strong>は<ruby>念仏<rp>(</rp><rt>ねんぶつ</rt><rp>)</rp></ruby>を唱えれば<ruby>誰<rp>(</rp><rt>だれ</rt><rp>)</rp></ruby>でも<ruby>極楽浄土<rp>(</rp><rt>ごくらくじょうど</rt><rp>)</rp></ruby>に行けると説き、<ruby>浄土宗<rp>(</rp><rt>じょうどしゅう</rt><rp>)</rp></ruby>を開きました。弟子の<ruby>親鸞<rp>(</rp><rt>しんらん</rt><rp>)</rp></ruby>は<ruby>浄土真宗<rp>(</rp><rt>じょうどしんしゅう</rt><rp>)</rp></ruby>を広めました。',
    },
    {
      type: 'end',
      points: [
        '<strong><ruby>金剛力士像<rp>(</rp><rt>こんごうりきしぞう</rt><rp>)</rp></ruby></strong>：<strong><ruby>運慶<rp>(</rp><rt>うんけい</rt><rp>)</rp></ruby></strong>らによる力強い<ruby>彫刻<rp>(</rp><rt>ちょうこく</rt><rp>)</rp></ruby>（<ruby>東大寺<rp>(</rp><rt>とうだいじ</rt><rp>)</rp></ruby><ruby>南大門<rp>(</rp><rt>なんだいもん</rt><rp>)</rp></ruby>）',
        '<strong><ruby>平家物語<rp>(</rp><rt>へいけものがたり</rt><rp>)</rp></ruby></strong>：<strong><ruby>琵琶法師<rp>(</rp><rt>びわほうし</rt><rp>)</rp></ruby></strong>が語り広めた<ruby>軍記物<rp>(</rp><rt>ぐんきもの</rt><rp>)</rp></ruby>。<strong><ruby>方丈記<rp>(</rp><rt>ほうじょうき</rt><rp>)</rp></ruby></strong>・<strong><ruby>徒然草<rp>(</rp><rt>つれづれぐさ</rt><rp>)</rp></ruby></strong>も有名',
        '<strong><ruby>浄土宗<rp>(</rp><rt>じょうどしゅう</rt><rp>)</rp></ruby></strong>（<strong><ruby>法然<rp>(</rp><rt>ほうねん</rt><rp>)</rp></ruby></strong>）・<strong><ruby>浄土真宗<rp>(</rp><rt>じょうどしんしゅう</rt><rp>)</rp></ruby></strong>（<strong><ruby>親鸞<rp>(</rp><rt>しんらん</rt><rp>)</rp></ruby></strong>）・<strong><ruby>日蓮宗<rp>(</rp><rt>にちれんしゅう</rt><rp>)</rp></ruby></strong>（<strong><ruby>日蓮<rp>(</rp><rt>にちれん</rt><rp>)</rp></ruby></strong>）・<strong><ruby>時宗<rp>(</rp><rt>じしゅう</rt><rp>)</rp></ruby></strong>（<strong><ruby>一遍<rp>(</rp><rt>いっぺん</rt><rp>)</rp></ruby></strong>）',
        '<strong><ruby>禅宗<rp>(</rp><rt>ぜんしゅう</rt><rp>)</rp></ruby></strong>（<ruby>臨済宗<rp>(</rp><rt>りんざいしゅう</rt><rp>)</rp></ruby>・<ruby>曹洞宗<rp>(</rp><rt>そうとうしゅう</rt><rp>)</rp></ruby>）：<ruby>座禅<rp>(</rp><rt>ざぜん</rt><rp>)</rp></ruby>を重視し、武士に広まる',
      ],
    },
  ],
};
