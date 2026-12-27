import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const questionWordsChat: HistoryChat = {
  id: 'eng-question-words',
  icon: '❓',
  title: '疑問詞を覚えよう',
  subtitle: '〜中1英語〜 what / who / where / when / how',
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
      text: 'what と who',
    },
    {
      type: 'narrator',
      text: '「何？」「だれ？」と<ruby>聞<rt>き</rt></ruby>きたいとき、<ruby>英語<rt>えいご</rt></ruby>ではどう言うのかな？<ruby>例文<rt>れいぶん</rt></ruby>から見てみよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まずこの<ruby>英文<rt>えいぶん</rt></ruby>を見てみよう！<br/><br/><strong>What is this?</strong>（これは何ですか？）<br/><strong>— It is a pen.</strong>（それはペンです。）',
      speakable: ['What is this?', 'It is a pen.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '<ruby>一番<rt>いちばん</rt></ruby><ruby>最初<rt>さいしょ</rt></ruby>に <strong>What</strong> がついてますね！これが「何」ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'その<ruby>通<rt>とお</rt></ruby>り！<strong>what</strong> は「何」という<ruby>意味<rt>いみ</rt></ruby>だよ。「何ですか？」と<ruby>聞<rt>き</rt></ruby>きたいときは、<ruby>一番<rt>いちばん</rt></ruby><ruby>最初<rt>さいしょ</rt></ruby>に what を<ruby>置<rt>お</rt></ruby>くんだ。<br/><br/><strong>What</strong> is this? →「これは<strong>何</strong>ですか？」<br/><br/><ruby>答<rt>こた</rt></ruby>えるときは Yes / No じゃなくて、<ruby>具体的<rt>ぐたいてき</rt></ruby>に<ruby>答<rt>こた</rt></ruby>えるよ！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'じゃあ<ruby>次<rt>つぎ</rt></ruby>の<ruby>例文<rt>れいぶん</rt></ruby>！<br/><br/><strong>Who is he?</strong>（<ruby>彼<rt>かれ</rt></ruby>はだれですか？）<br/><strong>— He is Ken.</strong>（<ruby>彼<rt>かれ</rt></ruby>はケンです。）<br/><br/>what と<ruby>比<rt>くら</rt></ruby>べて、何がかわったかな？',
      speakable: ['Who is he?', 'He is Ken.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'What が <strong>Who</strong> にかわってる！ Who は「だれ」ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'バッチリ！<strong>who</strong> は「だれ」だよ。<ruby>整理<rt>せいり</rt></ruby>してみよう。<br/><br/><strong>What</strong> is this? → <strong>何</strong>ですか？<br/><strong>Who</strong> is he? → <strong>だれ</strong>ですか？<br/><br/>どちらも<ruby>一番<rt>いちばん</rt></ruby><ruby>最初<rt>さいしょ</rt></ruby>に<ruby>疑問詞<rt>ぎもんし</rt></ruby>（「何」「だれ」のような<ruby>聞<rt>き</rt></ruby>くための<ruby>言葉<rt>ことば</rt></ruby>）を<ruby>置<rt>お</rt></ruby>くんだね。',
    },
    {
      type: 'summary-point',
      text: '<strong>what</strong> =「何」、<strong>who</strong> =「だれ」→ <ruby>一番<rt>いちばん</rt></ruby><ruby>最初<rt>さいしょ</rt></ruby>に<ruby>置<rt>お</rt></ruby>く',
    },
    {
      type: 'quiz',
      question: '「これは何ですか？」を英語にすると？',
      options: [
        { letter: 'A', text: 'Who is this?', correct: false },
        { letter: 'B', text: 'Is this what?', correct: false },
        { letter: 'C', text: 'Where is this?', correct: false },
        { letter: 'D', text: 'What is this?', correct: true },
      ],
      explanation:
        '「何」は <strong>what</strong> だよ。<ruby>一番<rt>いちばん</rt></ruby><ruby>最初<rt>さいしょ</rt></ruby>に<ruby>置<rt>お</rt></ruby>いて <strong>What is this?</strong>',
    },
    {
      type: 'date',
      text: 'where と when',
    },
    {
      type: 'narrator',
      text: '<ruby>次<rt>つぎ</rt></ruby>は「どこ」「いつ」の<ruby>聞<rt>き</rt></ruby>き方を<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>覚<rt>おぼ</rt></ruby>えよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>Where is the library?</strong>（<ruby>図書館<rt>としょかん</rt></ruby>はどこですか？）<br/><strong>— It is near the station.</strong>（<ruby>駅<rt>えき</rt></ruby>の近くです。）',
      speakable: ['Where is the library?', 'It is near the station.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '<strong>Where</strong> が「どこ」ですね！パターンがわかってきました！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'いい<ruby>調子<rt>ちょうし</rt></ruby>！じゃあ「いつ」はどうかな？<br/><br/><strong>When is your birthday?</strong>（あなたの<ruby>誕生日<rt>たんじょうび</rt></ruby>はいつですか？）<br/><strong>— It is May 5th.</strong>（5月5日です。）<br/><br/><strong>when</strong> は「いつ」という<ruby>意味<rt>いみ</rt></ruby>だよ。',
      speakable: ['When is your birthday?', 'It is May 5th.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'where も when も<ruby>同<rt>おな</rt></ruby>じ wh ではじまってますね。<ruby>覚<rt>おぼ</rt></ruby>えやすい！',
    },
    {
      type: 'summary-point',
      text: '<strong>where</strong> =「どこ」、<strong>when</strong> =「いつ」→ wh ではじまる<ruby>仲間<rt>なかま</rt></ruby>！',
    },
    {
      type: 'quiz',
      question: '「あなたの誕生日はいつですか？」を英語にすると？',
      options: [
        { letter: 'A', text: 'What is your birthday?', correct: false },
        { letter: 'B', text: 'Where is your birthday?', correct: false },
        { letter: 'C', text: 'When is your birthday?', correct: true },
        { letter: 'D', text: 'Who is your birthday?', correct: false },
      ],
      explanation:
        '「いつ」は <strong>when</strong> だよ。When is your birthday?',
    },
    {
      type: 'date',
      text: 'how の使い方',
    },
    {
      type: 'narrator',
      text: '<ruby>最後<rt>さいご</rt></ruby>に「どう」「どのくらい」の<ruby>聞<rt>き</rt></ruby>き方を見てみよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>How are you?</strong>（<ruby>調子<rt>ちょうし</rt></ruby>はどうですか？）<br/><strong>— I am fine.</strong>（<ruby>元気<rt>げんき</rt></ruby>です。）<br/><br/><strong>how</strong> は「どう」「どんなふうに」という<ruby>意味<rt>いみ</rt></ruby>だよ。',
      speakable: ['How are you?', 'I am fine.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'How are you? は<ruby>聞<rt>き</rt></ruby>いたことあります！<ruby>挨拶<rt>あいさつ</rt></ruby>のときに使いますよね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'そうだね！ how はほかの<ruby>言葉<rt>ことば</rt></ruby>とくっつくと、もっといろんな<ruby>質問<rt>しつもん</rt></ruby>ができるんだ。<br/><br/><strong>How many books do you have?</strong><br/>（あなたは本を<strong>何<ruby>冊<rt>さつ</rt></ruby></strong>もっていますか？）<br/><br/><strong>How old are you?</strong><br/>（あなたは<strong>何<ruby>歳<rt>さい</rt></ruby></strong>ですか？）<br/><br/>how many =「いくつ」、how old =「何<ruby>歳<rt>さい</rt></ruby>」だよ！',
      speakable: ['How many books do you have?', 'How old are you?'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'how にほかの<ruby>言葉<rt>ことば</rt></ruby>をくっつけると<ruby>意味<rt>いみ</rt></ruby>がかわるんですね！<ruby>便利<rt>べんり</rt></ruby>！',
    },
    {
      type: 'summary-point',
      text: '<strong>how</strong> =「どう」／ <strong>how many</strong> =「いくつ」、<strong>how old</strong> =「何<ruby>歳<rt>さい</rt></ruby>」',
    },
    {
      type: 'quiz',
      question:
        '「あなたは本を何冊もっていますか？」を英語にするとき、最初にくるのは？',
      options: [
        { letter: 'A', text: 'What books', correct: false },
        { letter: 'B', text: 'How many books', correct: true },
        { letter: 'C', text: 'How old', correct: false },
        { letter: 'D', text: 'Where books', correct: false },
      ],
      explanation:
        '「何<ruby>冊<rt>さつ</rt></ruby>」は <strong>how many</strong> だよ。How many books do you have?',
    },
    {
      type: 'comparison',
      title: 'Howの後ろに注目しよう',
      rows: [
        ['調子', 'How are you? — I’m fine.'],
        ['年齢', 'How old are you? — I’m thirteen.'],
        ['数', 'How many pens do you have? — Two.'],
      ],
    },
    {
      type: 'end',
      points: [
        '<strong>what</strong> =「何」→ What is this?（これは何ですか？）',
        '<strong>who</strong> =「だれ」→ Who is he?（<ruby>彼<rt>かれ</rt></ruby>はだれですか？）',
        '<strong>where</strong> =「どこ」→ Where is the library?（<ruby>図書館<rt>としょかん</rt></ruby>はどこですか？）',
        '<strong>when</strong> =「いつ」→ When is your birthday?（<ruby>誕生日<rt>たんじょうび</rt></ruby>はいつですか？）',
        '<strong>how</strong> =「どう」→ How are you? / how many =「いくつ」/ how old =「何<ruby>歳<rt>さい</rt></ruby>」',
      ],
    },
  ],
};
