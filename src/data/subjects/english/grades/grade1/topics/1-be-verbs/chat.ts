import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const beVerbsChat: HistoryChat = {
  id: 'eng-be-verbs',
  icon: '🔤',
  title: 'be動詞をマスターしよう',
  subtitle: '〜中1英語〜 am / is / are',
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
      text: 'be<ruby>動詞<rt>どうし</rt></ruby>の<ruby>基本<rt>きほん</rt></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>英語<rt>えいご</rt></ruby>の文を作るときに<ruby>最初<rt>さいしょ</rt></ruby>に<ruby>覚<rt>おぼ</rt></ruby>えるのが<strong>be<ruby>動詞<rt>どうし</rt></ruby></strong>。まずは<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まずこの<ruby>英文<rt>えいぶん</rt></ruby>を読んでみよう！<br/><br/><strong>I am a student.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>は<ruby>生徒<rt>せいと</rt></ruby>です。）',
      speakable: ['I am a student.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'I は「<ruby>私<rt>わたし</rt></ruby>」で、student は「<ruby>生徒<rt>せいと</rt></ruby>」ですよね。<ruby>真ん中<rt>まんなか</rt></ruby>の am ってなんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'いい<ruby>質問<rt>しつもん</rt></ruby>！この <strong>am</strong> が<ruby>今日<rt>きょう</rt></ruby><ruby>覚<rt>おぼ</rt></ruby>える<strong>be<ruby>動詞<rt>どうし</rt></ruby></strong>だよ。<ruby>日本語<rt>にほんご</rt></ruby>の「〜です」にあたる<ruby>言葉<rt>ことば</rt></ruby>なんだ。<br/><br/>I <strong>am</strong> a student.<br/><ruby>私<rt>わたし</rt></ruby>は <ruby>生徒<rt>せいと</rt></ruby> <strong>です</strong>。<br/><br/><ruby>英語<rt>えいご</rt></ruby>では「〜です」と言いたいとき、この be<ruby>動詞<rt>どうし</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>なんだよ。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'なるほど、「〜です」が am なんですね。でも is とか are っていうのも聞いたことあるんですけど…？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'そう！じゃあ<ruby>次<rt>つぎ</rt></ruby>の<ruby>例文<rt>れいぶん</rt></ruby>も見てみよう。<br/><br/><strong>She is happy.</strong>（<ruby>彼女<rt>かのじょ</rt></ruby>はうれしいです。）<br/><strong>They are friends.</strong>（<ruby>彼<rt>かれ</rt></ruby>らは<ruby>友達<rt>ともだち</rt></ruby>です。）<br/><br/>am も is も are も、<ruby>全部<rt>ぜんぶ</rt></ruby>「〜です」という<ruby>意味<rt>いみ</rt></ruby>は<ruby>同<rt>おな</rt></ruby>じ。じゃあ何がちがうかわかる？',
      speakable: ['She is happy.', 'They are friends.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'うーん…。I のときは am で、She のときは is で、They のときは are…？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'すごい！その<ruby>通<rt>とお</rt></ruby>り！<strong>「だれが」によって形がかわる</strong>んだよ。さっきの<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>整理<rt>せいり</rt></ruby>してみよう。<br/><br/><strong>I</strong> am a student. → 👤 I（<ruby>私<rt>わたし</rt></ruby>）だけ<ruby>特別<rt>とくべつ</rt></ruby>で <strong>am</strong><br/><strong>She</strong> is happy. → 👆 She（<ruby>彼女<rt>かのじょ</rt></ruby>）は1人だから <strong>is</strong><br/><strong>They</strong> are friends. → 👥 They（<ruby>彼<rt>かれ</rt></ruby>ら）は2人<ruby>以上<rt>いじょう</rt></ruby>だから <strong>are</strong><br/><br/>ただし、<strong>you は1人に話しかけるときも are</strong> だよ！',
    },
    {
      type: 'summary-point',
      text: 'be<ruby>動詞<rt>どうし</rt></ruby>は「だれが」で形がかわる → I は <strong>am</strong>、1人・1つは <strong>is</strong>、you・2人<ruby>以上<rt>いじょう</rt></ruby>は <strong>are</strong>',
    },
    {
      type: 'quiz',
      question:
        '「We (　　) students.（私たちは生徒です。）」の (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'are', correct: true },
        { letter: 'B', text: 'is', correct: false },
        { letter: 'C', text: 'am', correct: false },
        { letter: 'D', text: 'be', correct: false },
      ],
      explanation:
        '<strong>正解はA</strong>です。We（<ruby>私<rt>わたし</rt></ruby>たち）は2人<ruby>以上<rt>いじょう</rt></ruby>だから <strong>are</strong> を使うよ。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'I は am、you は1人でも are なんですね！',
    },
    {
      type: 'quiz',
      question:
        '「She (　　) a student.（彼女は生徒です。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'am', correct: false },
        { letter: 'B', text: 'do', correct: false },
        { letter: 'C', text: 'are', correct: false },
        { letter: 'D', text: 'is', correct: true },
      ],
      explanation:
        'She（<ruby>彼女<rt>かのじょ</rt></ruby>）は1人なので <strong>is</strong> を使うよ。She is a student.（<ruby>彼女<rt>かのじょ</rt></ruby>は<ruby>生徒<rt>せいと</rt></ruby>です。）',
    },
    {
      type: 'date',
      text: '「〜ではない」の文',
    },
    {
      type: 'narrator',
      text: 'be<ruby>動詞<rt>どうし</rt></ruby>の<ruby>基本<rt>きほん</rt></ruby>がわかったところで、<ruby>次<rt>つぎ</rt></ruby>も<ruby>例文<rt>れいぶん</rt></ruby>から見ていこう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この<ruby>例文<rt>れいぶん</rt></ruby>を見てみて！<br/><br/><strong>I am not hungry.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>はおなかがすいて<strong>いない</strong>です。）<br/><br/>さっき<ruby>覚<rt>おぼ</rt></ruby>えた「I am happy.」と<ruby>比<rt>くら</rt></ruby>べて、何がちがうかな？',
      speakable: ['I am not hungry.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'あ、am の<ruby>後<rt>うし</rt></ruby>ろに not がついてる！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'よく見つけたね！「〜ではない」はbe<ruby>動詞<rt>どうし</rt></ruby>の<ruby>後<rt>うし</rt></ruby>ろに<strong>not</strong>をつけるだけ！もっと<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう。<br/><br/>I <strong>am not</strong> hungry.（おなかすいてないです。）<br/>She <strong>is not</strong> tall.（<ruby>彼女<rt>かのじょ</rt></ruby>は<ruby>背<rt>せ</rt></ruby>が<ruby>高<rt>たか</rt></ruby>くないです。）<br/>They <strong>are not</strong> busy.（<ruby>彼<rt>かれ</rt></ruby>らは<ruby>忙<rt>いそが</rt></ruby>しくないです。）<br/><br/><ruby>全部<rt>ぜんぶ</rt></ruby> be<ruby>動詞<rt>どうし</rt></ruby> + not のパターンだね！',
      speakable: ['She is not tall.', 'They are not busy.'],
    },
    {
      type: 'summary-point',
      text: '「〜ではない」: be<ruby>動詞<rt>どうし</rt></ruby>の<ruby>後<rt>うし</rt></ruby>ろに <strong>not</strong> をつけるだけ',
    },
    {
      type: 'quiz',
      question:
        '「He is a teacher.（彼は先生です。）」を「〜ではない」の文にすると？',
      options: [
        { letter: 'A', text: 'He not is a teacher.', correct: false },
        { letter: 'B', text: 'He do not a teacher.', correct: false },
        { letter: 'C', text: 'He is not a teacher.', correct: true },
        { letter: 'D', text: 'He am not a teacher.', correct: false },
      ],
      explanation:
        'He のbe<ruby>動詞<rt>どうし</rt></ruby>は is。その<ruby>後<rt>うし</rt></ruby>ろに not をつけて <strong>He is not a teacher.</strong> だよ。',
    },
    {
      type: 'date',
      text: '「〜ですか？」の文',
    },
    {
      type: 'narrator',
      text: '<ruby>次<rt>つぎ</rt></ruby>は「〜ですか？」の<ruby>聞<rt>き</rt></ruby>き方を<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>覚<rt>おぼ</rt></ruby>えよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>Are you a student?</strong><br/>（あなたは<ruby>生徒<rt>せいと</rt></ruby>ですか？）<br/><br/>もとの文は「You are a student.」だったよ。何がかわったかな？',
      speakable: ['Are you a student?'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'あ！ are が文の<ruby>一番<rt>いちばん</rt></ruby><ruby>最初<rt>さいしょ</rt></ruby>にきてる！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'よく<ruby>気<rt>き</rt></ruby>づいたね！「〜ですか？」はbe<ruby>動詞<rt>どうし</rt></ruby>を<strong>文の<ruby>一番<rt>いちばん</rt></ruby><ruby>最初<rt>さいしょ</rt></ruby>にもってくる</strong>だけ！<br/><br/>You <strong>are</strong> a student.<br/>→ <strong>Are</strong> you a student?<br/><br/><ruby>答<rt>こた</rt></ruby>え方: <strong>Yes, I am.</strong> / <strong>No, I am not.</strong>',
      speakable: ['You are a student.', 'Are you a student?', 'Yes, I am.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'あれ、<ruby>聞<rt>き</rt></ruby>かれたときは you じゃなくて I で<ruby>答<rt>こた</rt></ruby>えるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'いいところに<ruby>気<rt>き</rt></ruby>づいたね！「あなたは〜？」と<ruby>聞<rt>き</rt></ruby>かれたら、「<ruby>私<rt>わたし</rt></ruby>は〜」と<ruby>答<rt>こた</rt></ruby>えるでしょ？だから you → I にかわるんだよ。',
    },
    {
      type: 'summary-point',
      text: '「〜ですか？」: <strong>be<ruby>動詞<rt>どうし</rt></ruby>を文の<ruby>一番<rt>いちばん</rt></ruby><ruby>最初<rt>さいしょ</rt></ruby>にもってくる</strong>',
    },
    {
      type: 'quiz',
      question:
        '「He is from Tokyo.（彼は東京出身です。）」を「〜ですか？」の文にすると？',
      options: [
        { letter: 'A', text: 'Does he from Tokyo?', correct: false },
        { letter: 'B', text: 'Is he from Tokyo?', correct: true },
        { letter: 'C', text: 'He is from Tokyo?', correct: false },
        { letter: 'D', text: 'Are he from Tokyo?', correct: false },
      ],
      explanation:
        'He のbe<ruby>動詞<rt>どうし</rt></ruby>は is。is を文の<ruby>一番<rt>いちばん</rt></ruby><ruby>最初<rt>さいしょ</rt></ruby>にもってきて <strong>Is he from Tokyo?</strong> だよ。',
    },
    {
      type: 'date',
      text: '<ruby>短<rt>みじか</rt></ruby>い形（<ruby>短縮形<rt>たんしゅくけい</rt></ruby>）',
    },
    {
      type: 'narrator',
      text: '<ruby>最後<rt>さいご</rt></ruby>に、<ruby>会話<rt>かいわ</rt></ruby>でよく使う「<ruby>短<rt>みじか</rt></ruby>い形」を<ruby>例文<rt>れいぶん</rt></ruby>で<ruby>覚<rt>おぼ</rt></ruby>えよう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: "この2つの<ruby>例文<rt>れいぶん</rt></ruby>を<ruby>比<rt>くら</rt></ruby>べてみよう！<br/><br/><strong>I am a student.</strong><br/><strong>I'm a student.</strong><br/><br/><ruby>意味<rt>いみ</rt></ruby>は<ruby>同<rt>おな</rt></ruby>じだけど、下の文は <strong>I am</strong> が <strong>I'm</strong> に<ruby>縮<rt>ちぢ</rt></ruby>まっているね。これが<strong><ruby>短<rt>みじか</rt></ruby>い形（<ruby>短縮形<rt>たんしゅくけい</rt></ruby>）</strong>だよ！",
      speakable: ['I am a student.', "I'm a student."],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: "I'm ってよく見ます！ほかにもありますか？",
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: "たくさんあるよ！まとめて見てみよう。<br/><br/>📝 <strong>ふつうの形の<ruby>短<rt>みじか</rt></ruby>い形</strong><br/>・I am → <strong>I'm</strong><br/>・You are → <strong>You're</strong><br/>・He is → <strong>He's</strong> / She is → <strong>She's</strong><br/><br/>📝 <strong>「〜ではない」の<ruby>短<rt>みじか</rt></ruby>い形</strong><br/>・is not → <strong>isn't</strong><br/>・are not → <strong>aren't</strong>",
      speakable: ["You're a student.", "He's happy."],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: "You're とか He's もあるんですね！<ruby>覚<rt>おぼ</rt></ruby>えやすい！",
    },
    {
      type: 'summary-point',
      text: "<ruby>短<rt>みじか</rt></ruby>い形: I'm / You're / He's / She's ／ <ruby>否定<rt>ひてい</rt></ruby>: isn't / aren't",
    },
    {
      type: 'quiz',
      question: '「They are not students.」を短い形にすると？',
      options: [
        { letter: 'A', text: "They aren't students.", correct: true },
        { letter: 'B', text: "They isn't students.", correct: false },
        { letter: 'C', text: "They don't students.", correct: false },
        { letter: 'D', text: 'They not are students.', correct: false },
      ],
      explanation:
        "They のbe<ruby>動詞<rt>どうし</rt></ruby>は are。are not の<ruby>短<rt>みじか</rt></ruby>い形は <strong>aren't</strong> だよ。They aren't students.（<ruby>彼<rt>かれ</rt></ruby>らは<ruby>生徒<rt>せいと</rt></ruby>ではないです。）",
    },
    {
      type: 'comparison',
      title: '主語を変えて読み比べよう',
      rows: [
        ['自分', 'I am a student.'],
        ['相手', 'You are a student.'],
        ['友達', 'Ken is a student.'],
        ['複数', 'We are students.'],
      ],
    },
    {
      type: 'end',
      points: [
        'be<ruby>動詞<rt>どうし</rt></ruby>は「だれが」でかわる（I→am、you/2人<ruby>以上<rt>いじょう</rt></ruby>→are、1人/1つ→is）',
        '「〜ではない」: be<ruby>動詞<rt>どうし</rt></ruby>の<ruby>後<rt>うし</rt></ruby>ろに not をつける',
        '「〜ですか？」: be<ruby>動詞<rt>どうし</rt></ruby>を文の<ruby>一番<rt>いちばん</rt></ruby><ruby>最初<rt>さいしょ</rt></ruby>にもってくる',
        "<ruby>短<rt>みじか</rt></ruby>い形: I'm / You're / He's / isn't / aren't もよく使うよ",
      ],
    },
  ],
};
