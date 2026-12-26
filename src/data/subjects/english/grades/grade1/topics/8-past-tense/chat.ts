import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const pastTenseChat: HistoryChat = {
  id: 'eng-past-tense',
  icon: '⏪',
  title: '過去形と過去進行形を覚えよう',
  subtitle: '〜中1英語〜 was / were / played / was playing',
  characters: [
    {
      id: 'teacher',
      name: '先生',
      emoji: '👩‍🏫',
      colorFrom: '#7c3aed',
      colorTo: '#a78bfa',
      expressions: {
        explaining: '🧑‍🏫',
        happy: '😊',
        encouraging: '💪',
        thinking: '🤔',
      },
    },
    {
      id: 'student',
      name: '生徒',
      emoji: '👦',
      colorFrom: '#059669',
      colorTo: '#34d399',
      expressions: {
        curious: '🙋‍♂️',
        surprised: '😲',
        thinking: '🤔',
        happy: '😄',
        confused: '😵‍💫',
      },
    },
  ],
  content: [
    {
      type: 'date',
      text: 'be<ruby>動詞<rt>どうし</rt></ruby>の<ruby>過去形<rt>かこけい</rt></ruby>',
    },
    {
      type: 'narrator',
      text: '「<ruby>私<rt>わたし</rt></ruby>は<ruby>忙<rt>いそが</rt></ruby>しい<strong>です</strong>」と「<ruby>私<rt>わたし</rt></ruby>は<ruby>忙<rt>いそが</rt></ruby>しかった<strong>です</strong>」—「<ruby>昔<rt>むかし</rt></ruby>のこと」を<ruby>英語<rt>えいご</rt></ruby>でどう言うかな？<ruby>例文<rt>れいぶん</rt></ruby>で見てみよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この2つの<ruby>例文<rt>れいぶん</rt></ruby>を<ruby>比<rt>くら</rt></ruby>べてみよう！<br/><br/><strong>I am busy.</strong>（<ruby>私<rt>わたし</rt></ruby>は<ruby>忙<rt>いそが</rt></ruby>しいです。）<br/><strong>I was busy yesterday.</strong>（<ruby>私<rt>わたし</rt></ruby>は<ruby>昨日<rt>きのう</rt></ruby><ruby>忙<rt>いそが</rt></ruby>しかったです。）',
      speakable: ['I am busy.', 'I was busy yesterday.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'am が <strong>was</strong> にかわってる！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'よく<ruby>気<rt>き</rt></ruby>づいたね！「<ruby>昔<rt>むかし</rt></ruby>のこと」を言うときは、<ruby>動詞<rt>どうし</rt></ruby>の形を<strong><ruby>過去形<rt>かこけい</rt></ruby></strong>（<ruby>昔<rt>むかし</rt></ruby>のことを<ruby>表<rt>あらわ</rt></ruby>す形）にするんだよ。<br/><br/>be<ruby>動詞<rt>どうし</rt></ruby>の<ruby>過去形<rt>かこけい</rt></ruby>は2つだけ！<br/><br/>am / is → <strong>was</strong><br/>are → <strong>were</strong>',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'are は were にかわるんですね。<ruby>例文<rt>れいぶん</rt></ruby>で見たいです！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>確認<rt>かくにん</rt></ruby>しよう！<br/><br/><strong>He was happy.</strong>（<ruby>彼<rt>かれ</rt></ruby>はうれしかったです。）<br/><strong>They were tired.</strong>（<ruby>彼<rt>かれ</rt></ruby>らは<ruby>疲<rt>つか</rt></ruby>れていました。）<br/><br/><ruby>否定文<rt>ひていぶん</rt></ruby>（「〜ではなかった」の文）・<ruby>疑問文<rt>ぎもんぶん</rt></ruby>（「〜でしたか？」の文）は今までと<ruby>同<rt>おな</rt></ruby>じやり方だよ。<br/><br/>He was <strong>not</strong> happy.（うれしくなかった。）<br/><strong>Were</strong> they tired?（<ruby>疲<rt>つか</rt></ruby>れていましたか？）',
      speakable: ['He was happy.', 'They were tired.', 'Were they tired?'],
    },
    {
      type: 'summary-point',
      text: 'be<ruby>動詞<rt>どうし</rt></ruby>の<ruby>過去形<rt>かこけい</rt></ruby>: am/is → <strong>was</strong>、are → <strong>were</strong>',
    },
    {
      type: 'quiz',
      question:
        '「They (　　) happy yesterday.（彼らは昨日うれしかったです。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'are', correct: false },
        { letter: 'B', text: 'was', correct: false },
        { letter: 'C', text: 'is', correct: false },
        { letter: 'D', text: 'were', correct: true },
      ],
      explanation:
        'They は2人<ruby>以上<rt>いじょう</rt></ruby>だから are → <strong>were</strong> にかわるよ。',
    },
    {
      type: 'date',
      text: '<ruby>一般動詞<rt>いっぱんどうし</rt></ruby>の<ruby>過去形<rt>かこけい</rt></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>次<rt>つぎ</rt></ruby>は「<ruby>遊<rt>あそ</rt></ruby>びました」「<ruby>勉強<rt>べんきょう</rt></ruby>しました」のような<ruby>一般動詞<rt>いっぱんどうし</rt></ruby>の<ruby>過去形<rt>かこけい</rt></ruby>を<ruby>例文<rt>れいぶん</rt></ruby>で見てみよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この2つの<ruby>例文<rt>れいぶん</rt></ruby>を<ruby>比<rt>くら</rt></ruby>べてみよう！<br/><br/><strong>I play tennis.</strong>（<ruby>私<rt>わたし</rt></ruby>はテニスをします。）<br/><strong>I played tennis yesterday.</strong>（<ruby>私<rt>わたし</rt></ruby>は<ruby>昨日<rt>きのう</rt></ruby>テニスをしました。）',
      speakable: ['I play tennis.', 'I played tennis yesterday.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'play が <strong>played</strong> にかわってる！おしりに <strong>ed</strong> がついてますね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'その<ruby>通<rt>とお</rt></ruby>り！<ruby>一般動詞<rt>いっぱんどうし</rt></ruby>の<ruby>過去形<rt>かこけい</rt></ruby>は、おしりに <strong>ed</strong> をつけるのが<ruby>基本<rt>きほん</rt></ruby>だよ。<br/><br/>play → play<strong>ed</strong><br/>like → lik<strong>ed</strong>（e で<ruby>終<rt>お</rt></ruby>わるときは d だけ）<br/>study → studi<strong>ed</strong>（y を i にかえて ed）<br/><br/>大事なポイント！ <ruby>過去形<rt>かこけい</rt></ruby>は「だれが」に<ruby>関係<rt>かんけい</rt></ruby>なく<ruby>同<rt>おな</rt></ruby>じ形だよ！ He も She も played！',
      speakable: ['She liked music.', 'He studied English.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 's をつけなくていいから、<ruby>過去形<rt>かこけい</rt></ruby>のほうが<ruby>簡単<rt>かんたん</rt></ruby>かも！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: 'でもね、ed をつけない<ruby>特別<rt>とくべつ</rt></ruby>な<ruby>動詞<rt>どうし</rt></ruby>もあるんだ。<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう。<br/><br/><strong>I went to the park.</strong>（<ruby>私<rt>わたし</rt></ruby>は<ruby>公園<rt>こうえん</rt></ruby>に行きました。）<br/><strong>She had a dog.</strong>（<ruby>彼女<rt>かのじょ</rt></ruby>はイヌを<ruby>飼<rt>か</rt></ruby>っていました。）<br/><br/>go → <strong>went</strong>、have → <strong>had</strong> のように、形がまったくかわるものもあるよ。これは<ruby>覚<rt>おぼ</rt></ruby>えるしかないんだ。',
      speakable: ['I went to the park.', 'She had a dog.'],
    },
    {
      type: 'summary-point',
      text: '<ruby>一般動詞<rt>いっぱんどうし</rt></ruby>の<ruby>過去形<rt>かこけい</rt></ruby>: ふつうは <strong>ed</strong> をつける ／ go → went のように<ruby>特別<rt>とくべつ</rt></ruby>な形もある',
    },
    {
      type: 'quiz',
      question:
        '「I (　　) tennis yesterday.（私は昨日テニスをしました。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'play', correct: false },
        { letter: 'B', text: 'plays', correct: false },
        { letter: 'C', text: 'played', correct: true },
        { letter: 'D', text: 'playing', correct: false },
      ],
      explanation:
        '<ruby>昨日<rt>きのう</rt></ruby>のことだから<ruby>過去形<rt>かこけい</rt></ruby>にするよ。play + ed = <strong>played</strong>',
    },
    {
      type: 'date',
      text: '<ruby>過去形<rt>かこけい</rt></ruby>の「〜しなかった」「〜しましたか？」と<ruby>過去進行形<rt>かこしんこうけい</rt></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>過去形<rt>かこけい</rt></ruby>の「〜しなかった」「〜しましたか？」と、<ruby>過去進行形<rt>かこしんこうけい</rt></ruby>（「<ruby>昔<rt>むかし</rt></ruby>〜していた」）も<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>覚<rt>おぼ</rt></ruby>えよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: "まず「〜しなかった」「〜しましたか？」の<ruby>例文<rt>れいぶん</rt></ruby>！<br/><br/><strong>I didn't play tennis.</strong>（<ruby>私<rt>わたし</rt></ruby>はテニスをしませんでした。）<br/><strong>Did you play tennis?</strong>（あなたはテニスをしましたか？）<br/><br/><ruby>現在<rt>げんざい</rt></ruby>の don't / Do が didn't / Did にかわっただけ！<ruby>動詞<rt>どうし</rt></ruby>はもとの形にもどるよ。",
      speakable: ["I didn't play tennis.", 'Did you play tennis?'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: "don't → didn't、Do → Did にかわるんですね！<ruby>動詞<rt>どうし</rt></ruby>はもとの形にもどるのは<ruby>現在<rt>げんざい</rt></ruby>のときと<ruby>同<rt>おな</rt></ruby>じ！",
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>最後<rt>さいご</rt></ruby>に<strong><ruby>過去進行形<rt>かこしんこうけい</rt></ruby></strong>（「<ruby>昔<rt>むかし</rt></ruby>〜していた」）を見てみよう！<br/><br/><strong>I was watching TV at 8.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>は8時にテレビを見ていました。）<br/><strong>They were playing soccer then.</strong><br/>（<ruby>彼<rt>かれ</rt></ruby>らはそのときサッカーをしていました。）<br/><br/><ruby>現在進行形<rt>げんざいしんこうけい</rt></ruby>の am/is → <strong>was</strong>、are → <strong>were</strong> にかえるだけ！',
      speakable: ['I was watching TV at 8.', 'They were playing soccer then.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: '<ruby>現在進行形<rt>げんざいしんこうけい</rt></ruby>の be<ruby>動詞<rt>どうし</rt></ruby>を<ruby>過去形<rt>かこけい</rt></ruby>にするだけなんですね！<ruby>覚<rt>おぼ</rt></ruby>えやすい！',
    },
    {
      type: 'summary-point',
      text: "「〜しなかった」→ <strong>didn't</strong> + もとの形 ／ <ruby>過去進行形<rt>かこしんこうけい</rt></ruby> → <strong>was/were + ing</strong>",
    },
    {
      type: 'quiz',
      question:
        '「I was (　　) TV at 9 last night.（私は昨夜9時にテレビを見ていました。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'watch', correct: false },
        { letter: 'B', text: 'watching', correct: true },
        { letter: 'C', text: 'watched', correct: false },
        { letter: 'D', text: 'watches', correct: false },
      ],
      explanation:
        'was + ing で<ruby>過去進行形<rt>かこしんこうけい</rt></ruby>（〜していた）だよ。was <strong>watching</strong>',
    },
    {
      type: 'comparison',
      title: '昨日のことを伝えよう',
      rows: [
        ['行動', 'I played tennis yesterday.'],
        ['質問', 'Did you play tennis yesterday?'],
        ['そのときの動作', 'I was playing tennis at three.'],
      ],
    },
    {
      type: 'end',
      points: [
        'be<ruby>動詞<rt>どうし</rt></ruby>の<ruby>過去形<rt>かこけい</rt></ruby>: am/is → <strong>was</strong>、are → <strong>were</strong>',
        '<ruby>一般動詞<rt>いっぱんどうし</rt></ruby>の<ruby>過去形<rt>かこけい</rt></ruby>: ふつうは<strong>ed</strong>、go → went のような<ruby>特別<rt>とくべつ</rt></ruby>な形もある',
        "「〜しなかった」→ <strong>didn't</strong> + もとの形 ／「〜しましたか？」→ <strong>Did</strong> を前に",
        '<ruby>過去進行形<rt>かこしんこうけい</rt></ruby>: <strong>was/were + ing</strong>（そのとき〜していた）',
      ],
    },
  ],
};
