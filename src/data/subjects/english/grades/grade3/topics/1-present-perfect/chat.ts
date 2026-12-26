import type { HistoryChat } from '../../../../../../../data/history-chat/types';

export const presentPerfectChat: HistoryChat = {
  id: 'eng-present-perfect',
  icon: '⏳',
  title: '現在完了をマスターしよう',
  subtitle: '〜中3英語〜 have/has + 過去分詞',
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
      text: '<ruby>現在完了<rt>げんざいかんりょう</rt></ruby>（<ruby>継続<rt>けいぞく</rt></ruby>）',
    },
    {
      type: 'narrator',
      text: '<ruby>今日<rt>きょう</rt></ruby>は<strong><ruby>現在完了<rt>げんざいかんりょう</rt></ruby></strong>を<ruby>覚<rt>おぼ</rt></ruby>えよう。<ruby>現在完了<rt>げんざいかんりょう</rt></ruby>は「<ruby>過去<rt>かこ</rt></ruby>から<ruby>今<rt>いま</rt></ruby>までつながっている」ことを<ruby>表<rt>あらわ</rt></ruby>す<ruby>言<rt>い</rt></ruby>い方だよ。まずは<ruby>例文<rt>れいぶん</rt></ruby>から！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'まずこの<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>I have lived here for five years.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>は5<ruby>年間<rt>ねんかん</rt></ruby>ここに住んでいます。）<br/><br/>これは<strong>「5年前から今もずっと住んでいる」</strong>という<ruby>意味<rt>いみ</rt></ruby>だよ。',
      speakable: ['I have lived here for five years.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'have lived ってなんですか？ live じゃダメなんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'いい<ruby>質問<rt>しつもん</rt></ruby>！ live だと「今住んでいる」だけの<ruby>意味<rt>いみ</rt></ruby>になるよね。でも<strong>have lived</strong> にすると「<ruby>過去<rt>かこ</rt></ruby>から今まで<strong>ずっと</strong>住んでいる」って<ruby>意味<rt>いみ</rt></ruby>になるんだ。<br/><br/>作り方はカンタン！<br/><strong>have（has）+ <ruby>過去分詞<rt>かこぶんし</rt></ruby></strong><br/><br/><ruby>過去分詞<rt>かこぶんし</rt></ruby>は、<ruby>動詞<rt>どうし</rt></ruby>の「3つめの形」のことだよ。live → lived、know → known みたいに<ruby>変<rt>か</rt></ruby>わるよ。',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: 'have + <ruby>過去分詞<rt>かこぶんし</rt></ruby>なんですね。for five years の for ってどういう<ruby>意味<rt>いみ</rt></ruby>ですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>次<rt>つぎ</rt></ruby>の<ruby>例文<rt>れいぶん</rt></ruby>も見てみよう。<br/><br/><strong>I have known him since 2020.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>は2020年から<ruby>彼<rt>かれ</rt></ruby>を知っています。）<br/><br/><strong>for</strong> は「〜の<ruby>間<rt>あいだ</rt></ruby>（<ruby>期間<rt>きかん</rt></ruby>）」、<strong>since</strong> は「〜から（<ruby>起点<rt>きてん</rt></ruby>）」だよ。<br/><br/>・<strong>for</strong> five years（5<ruby>年間<rt>ねんかん</rt></ruby>）→ どのくらいの<ruby>間<rt>あいだ</rt></ruby>？<br/>・<strong>since</strong> 2020（2020年から）→ いつから？',
      speakable: ['I have known him since 2020.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'for は「どのくらいの<ruby>間<rt>あいだ</rt></ruby>」、since は「いつから」ですね！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'バッチリ！もう1つ。主語が he / she のときは have じゃなくて <strong>has</strong> を使うよ。<br/><br/><strong>She has lived in Tokyo since last year.</strong><br/>（<ruby>彼女<rt>かのじょ</rt></ruby>は<ruby>去年<rt>きょねん</rt></ruby>から東京に住んでいます。）',
      speakable: ['She has lived in Tokyo since last year.'],
    },
    {
      type: 'summary-point',
      text: '<ruby>継続<rt>けいぞく</rt></ruby>「ずっと〜している」: <strong>have（has）+ <ruby>過去分詞<rt>かこぶんし</rt></ruby></strong> ／ <strong>for</strong>（〜の<ruby>間<rt>あいだ</rt></ruby>） ／ <strong>since</strong>（〜から）',
    },
    {
      type: 'quiz',
      question:
        '「I (　　) here for three years.（私は3年間ここに住んでいます。）」\nの (　　) に入るのは？',
      options: [
        { letter: 'A', text: 'live', correct: false },
        { letter: 'B', text: 'lived', correct: false },
        { letter: 'C', text: 'has lived', correct: false },
        { letter: 'D', text: 'have lived', correct: true },
      ],
      explanation:
        '「3<ruby>年間<rt>ねんかん</rt></ruby>ずっと住んでいる」は<ruby>継続<rt>けいぞく</rt></ruby>の<ruby>現在完了<rt>げんざいかんりょう</rt></ruby>。主語が I だから <strong>have lived</strong> だよ。',
    },
    {
      type: 'date',
      text: '<ruby>現在完了<rt>げんざいかんりょう</rt></ruby>（<ruby>経験<rt>けいけん</rt></ruby>）',
    },
    {
      type: 'narrator',
      text: '<ruby>次<rt>つぎ</rt></ruby>は「〜したことがある」という<strong><ruby>経験<rt>けいけん</rt></ruby></strong>の<ruby>言<rt>い</rt></ruby>い方を<ruby>例文<rt>れいぶん</rt></ruby>で見ていこう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'この<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>I have visited Kyoto.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>は<ruby>京都<rt>きょうと</rt></ruby>を<ruby>訪<rt>おとず</rt></ruby>れたことがあります。）<br/><br/>さっきの<ruby>継続<rt>けいぞく</rt></ruby>と形は<ruby>同<rt>おな</rt></ruby>じ have + <ruby>過去分詞<rt>かこぶんし</rt></ruby> だけど、<ruby>意味<rt>いみ</rt></ruby>は「〜したことがある」になるよ。',
      speakable: ['I have visited Kyoto.'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'confused',
      text: '同じ形なのに<ruby>意味<rt>いみ</rt></ruby>がちがうんですか？どうやって見分けるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'いいところに<ruby>気<rt>き</rt></ruby>づいたね！<ruby>経験<rt>けいけん</rt></ruby>のときは、こういう<ruby>言葉<rt>ことば</rt></ruby>がヒントになるよ。<br/><br/><strong>Have you ever been to Okinawa?</strong><br/>（<ruby>沖縄<rt>おきなわ</rt></ruby>に行ったことはありますか？）<br/><strong>I have never eaten natto.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>は<ruby>納豆<rt>なっとう</rt></ruby>を<ruby>食<rt>た</rt></ruby>べたことがありません。）<br/><br/>・<strong>ever</strong> =「今までに」（<ruby>疑問文<rt>ぎもんぶん</rt></ruby>で使う）<br/>・<strong>never</strong> =「<ruby>一度<rt>いちど</rt></ruby>も〜ない」',
      speakable: [
        'Have you ever been to Okinawa?',
        'I have never eaten natto.',
      ],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: 'ever や never があったら<ruby>経験<rt>けいけん</rt></ruby>のサインなんですね！',
    },
    {
      type: 'summary-point',
      text: '<ruby>経験<rt>けいけん</rt></ruby>「〜したことがある」: have + <ruby>過去分詞<rt>かこぶんし</rt></ruby> ＋ <strong>ever</strong>（今までに）/ <strong>never</strong>（<ruby>一度<rt>いちど</rt></ruby>も〜ない）',
    },
    {
      type: 'quiz',
      question:
        '「あなたは今までに富士山に登ったことがありますか？」を英語にすると？',
      options: [
        { letter: 'A', text: 'Did you climb Mt. Fuji?', correct: false },
        { letter: 'B', text: 'Do you ever climb Mt. Fuji?', correct: false },
        { letter: 'C', text: 'Have you ever climbed Mt. Fuji?', correct: true },
        { letter: 'D', text: 'Are you ever climbed Mt. Fuji?', correct: false },
      ],
      explanation:
        '「〜したことがありますか？」は <strong>Have you ever + <ruby>過去分詞<rt>かこぶんし</rt></ruby></strong> で<ruby>表<rt>あらわ</rt></ruby>すよ。climb の<ruby>過去分詞<rt>かこぶんし</rt></ruby>は climbed だよ。',
    },
    {
      type: 'date',
      text: '<ruby>現在完了<rt>げんざいかんりょう</rt></ruby>（<ruby>完了<rt>かんりょう</rt></ruby>・<ruby>結果<rt>けっか</rt></ruby>）',
    },
    {
      type: 'narrator',
      text: '<ruby>最後<rt>さいご</rt></ruby>は「もう〜した」「ちょうど〜した」という<strong><ruby>完了<rt>かんりょう</rt></ruby>・<ruby>結果<rt>けっか</rt></ruby></strong>の<ruby>使<rt>つか</rt></ruby>い方だよ！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>例文<rt>れいぶん</rt></ruby>を見てみよう！<br/><br/><strong>I have just finished my homework.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>はちょうど<ruby>宿題<rt>しゅくだい</rt></ruby>を<ruby>終<rt>お</rt></ruby>えたところです。）<br/><br/><strong>She has already read this book.</strong><br/>（<ruby>彼女<rt>かのじょ</rt></ruby>はもうこの<ruby>本<rt>ほん</rt></ruby>を読みました。）',
      speakable: [
        'I have just finished my homework.',
        'She has already read this book.',
      ],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'just と already ってどう使い分けるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: 'いい<ruby>質問<rt>しつもん</rt></ruby>！<br/><br/>・<strong>just</strong> =「ちょうど〜したところ」<br/>・<strong>already</strong> =「もう〜した」<br/>・<strong>yet</strong> =「まだ〜していない」「もう〜した？」<br/><br/>yet は否定文と疑問文で使うよ。<br/><br/><strong>I have not finished yet.</strong><br/>（<ruby>私<rt>わたし</rt></ruby>はまだ<ruby>終<rt>お</rt></ruby>わっていません。）<br/><strong>Have you finished yet?</strong><br/>（もう<ruby>終<rt>お</rt></ruby>わりましたか？）',
      speakable: ['I have not finished yet.', 'Have you finished yet?'],
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'surprised',
      text: 'yet は文の<ruby>最後<rt>さいご</rt></ruby>につくんですね！ just や already とはちがう！',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'encouraging',
      text: 'よく<ruby>気<rt>き</rt></ruby>づいたね！まとめると：<br/><br/>・<strong>just / already</strong> → have と<ruby>過去分詞<rt>かこぶんし</rt></ruby>の<ruby>間<rt>あいだ</rt></ruby>に入れる<br/>・<strong>yet</strong> → 文の<ruby>最後<rt>さいご</rt></ruby>に置く<br/><br/>I have <strong>just</strong> finished. ← <ruby>間<rt>あいだ</rt></ruby>に！<br/>I have not finished <strong>yet</strong>. ← <ruby>最後<rt>さいご</rt></ruby>に！',
    },
    {
      type: 'summary-point',
      text: '<ruby>完了<rt>かんりょう</rt></ruby>・<ruby>結果<rt>けっか</rt></ruby>: <strong>just</strong>（ちょうど）/ <strong>already</strong>（もう）→ have と<ruby>過去分詞<rt>かこぶんし</rt></ruby>の<ruby>間<rt>あいだ</rt></ruby> ／ <strong>yet</strong>（まだ・もう）→ 文の<ruby>最後<rt>さいご</rt></ruby>',
    },
    {
      type: 'quiz',
      question: '「私はもう昼ごはんを食べました。」を英語にすると？',
      options: [
        { letter: 'A', text: 'I have yet eaten lunch.', correct: false },
        { letter: 'B', text: 'I have already eaten lunch.', correct: true },
        { letter: 'C', text: 'I already have eaten lunch.', correct: false },
        { letter: 'D', text: 'I ate already lunch.', correct: false },
      ],
      explanation:
        '「もう〜した」は <strong>have already + <ruby>過去分詞<rt>かこぶんし</rt></ruby></strong>。already は have と<ruby>過去分詞<rt>かこぶんし</rt></ruby>の<ruby>間<rt>あいだ</rt></ruby>に入れるよ。',
    },
    {
      type: 'comparison',
      title: '一緒に使う語に注目しよう',
      rows: [
        ['継続', 'I have lived here for three years.'],
        ['経験', 'I have visited Kyoto twice.'],
        ['完了', 'I have just finished lunch.'],
      ],
    },
    {
      type: 'end',
      points: [
        '<ruby>現在完了<rt>げんざいかんりょう</rt></ruby> = <strong>have（has）+ <ruby>過去分詞<rt>かこぶんし</rt></ruby></strong>（<ruby>過去<rt>かこ</rt></ruby>と<ruby>今<rt>いま</rt></ruby>をつなぐ<ruby>表現<rt>ひょうげん</rt></ruby>）',
        '<ruby>継続<rt>けいぞく</rt></ruby>「ずっと〜している」→ for（〜の<ruby>間<rt>あいだ</rt></ruby>）/ since（〜から）がサイン',
        '<ruby>経験<rt>けいけん</rt></ruby>「〜したことがある」→ ever（今までに）/ never（<ruby>一度<rt>いちど</rt></ruby>も〜ない）がサイン',
        '<ruby>完了<rt>かんりょう</rt></ruby>・<ruby>結果<rt>けっか</rt></ruby>「もう〜した」→ just / already / yet がサイン',
        '主語が he / she / it のときは have ではなく <strong>has</strong> を使う',
      ],
    },
  ],
};
