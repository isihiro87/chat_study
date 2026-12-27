import type { HistoryChat } from '../../../../../../../../data/history-chat/types';

export const animalBodyChat: HistoryChat = {
  id: 'sci2-animal-body',
  icon: '🫀',
  title: '動物のからだのつくりとはたらき',
  subtitle: '〜中2生物〜 消化・吸収・呼吸・血液循環・排出',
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
      text: '<ruby>消化<rp>(</rp><rt>しょうか</rt><rp>)</rp></ruby>のしくみ',
    },
    {
      type: 'narrator',
      text: '食べたものが<ruby>体<rp>(</rp><rt>からだ</rt><rp>)</rp></ruby>に<ruby>取<rp>(</rp><rt>と</rt><rp>)</rp></ruby>り<ruby>込<rp>(</rp><rt>こ</rt><rp>)</rp></ruby>まれるまでの<strong><span class="keyword"><ruby>消化<rp>(</rp><rt>しょうか</rt><rp>)</rp></ruby></span></strong>と<strong><span class="keyword"><ruby>吸収<rp>(</rp><rt>きゅうしゅう</rt><rp>)</rp></ruby></span></strong>について学びましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '食べたものは<strong><span class="keyword"><ruby>消化管<rp>(</rp><rt>しょうかかん</rt><rp>)</rp></ruby></span></strong>を通るよ。<ruby>口<rp>(</rp><rt>くち</rt><rp>)</rp></ruby>→<ruby>食道<rp>(</rp><rt>しょくどう</rt><rp>)</rp></ruby>→<ruby>胃<rp>(</rp><rt>い</rt><rp>)</rp></ruby>→<ruby>小腸<rp>(</rp><rt>しょうちょう</rt><rp>)</rp></ruby>→<ruby>大腸<rp>(</rp><rt>だいちょう</rt><rp>)</rp></ruby>→<ruby>肛門<rp>(</rp><rt>こうもん</rt><rp>)</rp></ruby>の1<ruby>本<rp>(</rp><rt>ぽん</rt><rp>)</rp></ruby>の長い<ruby>管<rp>(</rp><rt>くだ</rt><rp>)</rp></ruby>だ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'その<ruby>途中<rp>(</rp><rt>とちゅう</rt><rp>)</rp></ruby>で食べ物はどう変わるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<strong><span class="keyword"><ruby>消化酵素<rp>(</rp><rt>しょうかこうそ</rt><rp>)</rp></ruby></span></strong>が<ruby>養分<rp>(</rp><rt>ようぶん</rt><rp>)</rp></ruby>を小さく<ruby>分解<rp>(</rp><rt>ぶんかい</rt><rp>)</rp></ruby>するんだ！<br/>・<strong>アミラーゼ</strong>（だ<ruby>液<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>）：デンプン → <ruby>麦芽糖<rp>(</rp><rt>ばくがとう</rt><rp>)</rp></ruby><br/>・<strong>ペプシン</strong>（<ruby>胃液<rp>(</rp><rt>いえき</rt><rp>)</rp></ruby>）：タンパク<ruby>質<rp>(</rp><rt>しつ</rt><rp>)</rp></ruby>を<ruby>分解<rp>(</rp><rt>ぶんかい</rt><rp>)</rp></ruby><br/>・<strong>トリプシン</strong>（すい<ruby>液<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>）：タンパク<ruby>質<rp>(</rp><rt>しつ</rt><rp>)</rp></ruby> → アミノ<ruby>酸<rp>(</rp><rt>さん</rt><rp>)</rp></ruby><br/>・<strong>リパーゼ</strong>（すい<ruby>液<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>）：<ruby>脂肪<rp>(</rp><rt>しぼう</rt><rp>)</rp></ruby> → <ruby>脂肪酸<rp>(</rp><rt>しぼうさん</rt><rp>)</rp></ruby>＋モノグリセリド',
    },
    {
      type: 'image',
      src: '/images/science/grade2/biology/digestive-tract.svg',
      alt: '消化管のつくり',
      caption: '口→食道→胃→小腸→大腸→肛門',
    },
    {
      type: 'image',
      src: '/images/science/grade2/biology/digestive-enzymes.svg',
      alt: '消化酵素のはたらき',
      caption: 'それぞれの消化液に含まれる酵素と分解するもの',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '<ruby>胆汁<rp>(</rp><rt>たんじゅう</rt><rp>)</rp></ruby>って<ruby>消化酵素<rp>(</rp><rt>しょうかこうそ</rt><rp>)</rp></ruby>じゃないんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'thinking',
      text: 'いい<ruby>質問<rp>(</rp><rt>しつもん</rt><rp>)</rp></ruby>！<strong><span class="keyword"><ruby>胆汁<rp>(</rp><rt>たんじゅう</rt><rp>)</rp></ruby></span></strong>は<strong><ruby>肝臓<rp>(</rp><rt>かんぞう</rt><rp>)</rp></ruby></strong>で作られて<ruby>胆<rp>(</rp><rt>たん</rt><rp>)</rp></ruby>のうにためられるけど、<ruby>消化酵素<rp>(</rp><rt>しょうかこうそ</rt><rp>)</rp></ruby>は<strong><ruby>含<rp>(</rp><rt>ふく</rt><rp>)</rp></ruby>まない</strong>んだ。リパーゼのはたらきを<ruby>助<rp>(</rp><rt>たす</rt><rp>)</rp></ruby>ける<ruby>役割<rp>(</rp><rt>やくわり</rt><rp>)</rp></ruby>だよ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">消化酵素</span>：アミラーゼ（デンプン）、ペプシン・トリプシン（タンパク質）、リパーゼ（脂肪）。<span class="keyword">胆汁</span>は酵素を含まないがリパーゼを助ける',
    },
    {
      type: 'quiz',
      question: 'だ液に含まれる消化酵素アミラーゼが分解するものは？',
      options: [
        { letter: 'A', text: 'タンパク質', correct: false },
        { letter: 'B', text: 'デンプン', correct: true },
        { letter: 'C', text: '脂肪', correct: false },
        { letter: 'D', text: 'ビタミン', correct: false },
      ],
      explanation:
        '<strong>正解はB「デンプン」</strong>です。アミラーゼはだ<ruby>液<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>に<ruby>含<rp>(</rp><rt>ふく</rt><rp>)</rp></ruby>まれる<ruby>消化酵素<rp>(</rp><rt>しょうかこうそ</rt><rp>)</rp></ruby>で、デンプンを<ruby>麦芽糖<rp>(</rp><rt>ばくがとう</rt><rp>)</rp></ruby>に<ruby>分解<rp>(</rp><rt>ぶんかい</rt><rp>)</rp></ruby>します。',
    },
    {
      type: 'date',
      text: '<ruby>吸収<rp>(</rp><rt>きゅうしゅう</rt><rp>)</rp></ruby>のしくみ',
    },
    {
      type: 'narrator',
      text: '<ruby>分解<rp>(</rp><rt>ぶんかい</rt><rp>)</rp></ruby>された<ruby>養分<rp>(</rp><rt>ようぶん</rt><rp>)</rp></ruby>が<ruby>体内<rp>(</rp><rt>たいない</rt><rp>)</rp></ruby>に取り<ruby>込<rp>(</rp><rt>こ</rt><rp>)</rp></ruby>まれるしくみを見てみましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>小腸<rp>(</rp><rt>しょうちょう</rt><rp>)</rp></ruby>の<ruby>壁<rp>(</rp><rt>かべ</rt><rp>)</rp></ruby>にはたくさんの<strong><span class="keyword"><ruby>柔毛<rp>(</rp><rt>じゅうもう</rt><rp>)</rp></ruby></span></strong>という小さな<ruby>突起<rp>(</rp><rt>とっき</rt><rp>)</rp></ruby>があるよ。これで<ruby>表面積<rp>(</rp><rt>ひょうめんせき</rt><rp>)</rp></ruby>を大きくして<ruby>効率<rp>(</rp><rt>こうりつ</rt><rp>)</rp></ruby>よく<ruby>吸収<rp>(</rp><rt>きゅうしゅう</rt><rp>)</rp></ruby>するんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '<ruby>吸収<rp>(</rp><rt>きゅうしゅう</rt><rp>)</rp></ruby>された<ruby>養分<rp>(</rp><rt>ようぶん</rt><rp>)</rp></ruby>はどこへ行くんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<strong>ブドウ<ruby>糖<rp>(</rp><rt>とう</rt><rp>)</rp></ruby></strong>と<strong>アミノ<ruby>酸<rp>(</rp><rt>さん</rt><rp>)</rp></ruby></strong>は<ruby>柔毛<rp>(</rp><rt>じゅうもう</rt><rp>)</rp></ruby>の<strong><ruby>毛細<rp>(</rp><rt>もうさい</rt><rp>)</rp></ruby><ruby>血管<rp>(</rp><rt>けっかん</rt><rp>)</rp></ruby></strong>に入って<ruby>肝臓<rp>(</rp><rt>かんぞう</rt><rp>)</rp></ruby>へ。<ruby>脂肪酸<rp>(</rp><rt>しぼうさん</rt><rp>)</rp></ruby>とモノグリセリドは<ruby>柔毛<rp>(</rp><rt>じゅうもう</rt><rp>)</rp></ruby>で再び<ruby>脂肪<rp>(</rp><rt>しぼう</rt><rp>)</rp></ruby>になって<strong>リンパ<ruby>管<rp>(</rp><rt>かん</rt><rp>)</rp></ruby></strong>に入るよ',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">柔毛</span>で表面積を大きくして吸収。ブドウ糖・アミノ酸→毛細血管→肝臓。脂肪→リンパ管',
    },
    {
      type: 'quiz',
      question: '小腸の柔毛で吸収されたブドウ糖は最初にどこへ運ばれる？',
      options: [
        { letter: 'A', text: '肝臓', correct: true },
        { letter: 'B', text: '肺', correct: false },
        { letter: 'C', text: '腎臓', correct: false },
        { letter: 'D', text: '心臓', correct: false },
      ],
      explanation:
        '<strong>正解はA「<ruby>肝臓<rp>(</rp><rt>かんぞう</rt><rp>)</rp></ruby>」</strong>です。ブドウ<ruby>糖<rp>(</rp><rt>とう</rt><rp>)</rp></ruby>とアミノ<ruby>酸<rp>(</rp><rt>さん</rt><rp>)</rp></ruby>は<ruby>柔毛<rp>(</rp><rt>じゅうもう</rt><rp>)</rp></ruby>の<ruby>毛細<rp>(</rp><rt>もうさい</rt><rp>)</rp></ruby><ruby>血管<rp>(</rp><rt>けっかん</rt><rp>)</rp></ruby>に入り、まず<ruby>肝臓<rp>(</rp><rt>かんぞう</rt><rp>)</rp></ruby>へ運ばれます。',
    },
    {
      type: 'date',
      text: 'だ<ruby>液<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>の<ruby>実験<rp>(</rp><rt>じっけん</rt><rp>)</rp></ruby>',
    },
    {
      type: 'narrator',
      text: 'だ<ruby>液<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>による<ruby>消化<rp>(</rp><rt>しょうか</rt><rp>)</rp></ruby>を<ruby>確<rp>(</rp><rt>たし</rt><rp>)</rp></ruby>かめる<ruby>実験<rp>(</rp><rt>じっけん</rt><rp>)</rp></ruby>をやってみよう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: 'デンプン<ruby>溶液<rp>(</rp><rt>ようえき</rt><rp>)</rp></ruby>にだ<ruby>液<rp>(</rp><rt>えき</rt><rp>)</rp></ruby>を入れた<ruby>試験管<rp>(</rp><rt>しけんかん</rt><rp>)</rp></ruby>Aと、水を入れた<ruby>試験管<rp>(</rp><rt>しけんかん</rt><rp>)</rp></ruby>Bを<strong>約37℃</strong>で10分<ruby>保温<rp>(</rp><rt>ほおん</rt><rp>)</rp></ruby>するよ。<ruby>体温<rp>(</rp><rt>たいおん</rt><rp>)</rp></ruby>に近い<ruby>温度<rp>(</rp><rt>おんど</rt><rp>)</rp></ruby>で<ruby>消化酵素<rp>(</rp><rt>しょうかこうそ</rt><rp>)</rp></ruby>がよくはたらくんだ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: 'その後どうやって<ruby>確認<rp>(</rp><rt>かくにん</rt><rp>)</rp></ruby>するんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<strong><span class="keyword">ベネジクト<ruby>液<rp>(</rp><rt>えき</rt><rp>)</rp></ruby></span></strong>を加えて<ruby>加熱<rp>(</rp><rt>かねつ</rt><rp>)</rp></ruby>！Aは<strong><ruby>赤褐色<rp>(</rp><rt>せきかっしょく</rt><rp>)</rp></ruby></strong>に変化するよ。デンプンが<ruby>麦芽糖<rp>(</rp><rt>ばくがとう</rt><rp>)</rp></ruby>に<ruby>分解<rp>(</rp><rt>ぶんかい</rt><rp>)</rp></ruby>された<ruby>証拠<rp>(</rp><rt>しょうこ</rt><rp>)</rp></ruby>だ。Bは変化しない',
    },
    {
      type: 'summary-point',
      text: 'だ液＋デンプン→37℃で保温→<span class="keyword">ベネジクト液</span>で加熱→赤褐色＝麦芽糖ができた証拠',
    },
    {
      type: 'quiz',
      question: 'だ液の実験で約37℃に保温する理由は？',
      options: [
        { letter: 'A', text: '水を蒸発させるため', correct: false },
        { letter: 'B', text: '細菌を殺すため', correct: false },
        { letter: 'C', text: 'デンプンを溶かすため', correct: false },
        {
          letter: 'D',
          text: '体温に近い温度で消化酵素がよくはたらくから',
          correct: true,
        },
      ],
      explanation:
        '<strong>正解はD</strong>です。<ruby>消化酵素<rp>(</rp><rt>しょうかこうそ</rt><rp>)</rp></ruby>は<ruby>体温<rp>(</rp><rt>たいおん</rt><rp>)</rp></ruby>に近い約37℃で最もよくはたらくため、この<ruby>温度<rp>(</rp><rt>おんど</rt><rp>)</rp></ruby>で<ruby>保温<rp>(</rp><rt>ほおん</rt><rp>)</rp></ruby>します。',
    },
    {
      type: 'date',
      text: '<ruby>呼吸<rp>(</rp><rt>こきゅう</rt><rp>)</rp></ruby>と<ruby>血液<rp>(</rp><rt>けつえき</rt><rp>)</rp></ruby>の<ruby>循環<rp>(</rp><rt>じゅんかん</rt><rp>)</rp></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>肺<rp>(</rp><rt>はい</rt><rp>)</rp></ruby>での<ruby>気体<rp>(</rp><rt>きたい</rt><rp>)</rp></ruby><ruby>交換<rp>(</rp><rt>こうかん</rt><rp>)</rp></ruby>と<ruby>血液<rp>(</rp><rt>けつえき</rt><rp>)</rp></ruby>の<ruby>循環<rp>(</rp><rt>じゅんかん</rt><rp>)</rp></ruby>のしくみを学びましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>肺<rp>(</rp><rt>はい</rt><rp>)</rp></ruby>の中には<strong><span class="keyword"><ruby>肺胞<rp>(</rp><rt>はいほう</rt><rp>)</rp></ruby></span></strong>という小さなふくろがたくさんあるよ。ここで<ruby>酸素<rp>(</rp><rt>さんそ</rt><rp>)</rp></ruby>が<ruby>血液<rp>(</rp><rt>けつえき</rt><rp>)</rp></ruby>に取り<ruby>込<rp>(</rp><rt>こ</rt><rp>)</rp></ruby>まれ、CO<sub>2</sub>が<ruby>放出<rp>(</rp><rt>ほうしゅつ</rt><rp>)</rp></ruby>されるんだ。たくさんの<ruby>肺胞<rp>(</rp><rt>はいほう</rt><rp>)</rp></ruby>で<ruby>表面積<rp>(</rp><rt>ひょうめんせき</rt><rp>)</rp></ruby>を大きくして<ruby>効率<rp>(</rp><rt>こうりつ</rt><rp>)</rp></ruby>を上げているよ',
    },
    {
      type: 'image',
      src: '/images/science/grade2/biology/lung-alveoli.png',
      alt: '肺胞と毛細血管のガス交換',
      caption: '肺胞のまわりを毛細血管が取り囲み、O₂とCO₂を交換する',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<ruby>心臓<rp>(</rp><rt>しんぞう</rt><rp>)</rp></ruby>は<strong>4つの<ruby>部屋<rp>(</rp><rt>へや</rt><rp>)</rp></ruby></strong>（<ruby>右心房<rp>(</rp><rt>うしんぼう</rt><rp>)</rp></ruby>・<ruby>右心室<rp>(</rp><rt>うしんしつ</rt><rp>)</rp></ruby>・<ruby>左心房<rp>(</rp><rt>さしんぼう</rt><rp>)</rp></ruby>・<ruby>左心室<rp>(</rp><rt>さしんしつ</rt><rp>)</rp></ruby>）があり、ポンプのように<ruby>血液<rp>(</rp><rt>けつえき</rt><rp>)</rp></ruby>を送り出しているよ',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'curious',
      text: '<ruby>血液<rp>(</rp><rt>けつえき</rt><rp>)</rp></ruby>は<ruby>体<rp>(</rp><rt>からだ</rt><rp>)</rp></ruby>のなかをどう<ruby>回<rp>(</rp><rt>まわ</rt><rp>)</rp></ruby>っているんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '2つのルートがあるよ！<br/><strong><span class="keyword"><ruby>体循環<rp>(</rp><rt>たいじゅんかん</rt><rp>)</rp></ruby></span></strong>：<ruby>左心室<rp>(</rp><rt>さしんしつ</rt><rp>)</rp></ruby>→<ruby>全身<rp>(</rp><rt>ぜんしん</rt><rp>)</rp></ruby>→<ruby>右心房<rp>(</rp><rt>うしんぼう</rt><rp>)</rp></ruby>（O<sub>2</sub>を届けCO<sub>2</sub>を回収）<br/><strong><span class="keyword"><ruby>肺循環<rp>(</rp><rt>はいじゅんかん</rt><rp>)</rp></ruby></span></strong>：<ruby>右心室<rp>(</rp><rt>うしんしつ</rt><rp>)</rp></ruby>→<ruby>肺<rp>(</rp><rt>はい</rt><rp>)</rp></ruby>→<ruby>左心房<rp>(</rp><rt>さしんぼう</rt><rp>)</rp></ruby>（CO<sub>2</sub>を<ruby>捨<rp>(</rp><rt>す</rt><rp>)</rp></ruby>てO<sub>2</sub>を取り<ruby>込<rp>(</rp><rt>こ</rt><rp>)</rp></ruby>む）',
    },
    {
      type: 'image',
      src: '/images/science/grade2/biology/pulmonary-circulation.svg',
      alt: '肺循環',
      caption: '右心室→肺動脈→肺→肺静脈→左心房',
    },
    {
      type: 'image',
      src: '/images/science/grade2/biology/systemic-circulation.svg',
      alt: '体循環',
      caption: '左心室→大動脈→全身→大静脈→右心房',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">肺胞</span>で気体交換。<span class="keyword">体循環</span>＝左心室→全身→右心房。<span class="keyword">肺循環</span>＝右心室→肺→左心房',
    },
    {
      type: 'quiz',
      question: '体循環で血液が出発する心臓の部屋はどれ？',
      options: [
        { letter: 'A', text: '右心房', correct: false },
        { letter: 'B', text: '右心室', correct: false },
        { letter: 'C', text: '左心室', correct: true },
        { letter: 'D', text: '左心房', correct: false },
      ],
      explanation:
        '<strong>正解はC「<ruby>左心室<rp>(</rp><rt>さしんしつ</rt><rp>)</rp></ruby>」</strong>です。<ruby>体循環<rp>(</rp><rt>たいじゅんかん</rt><rp>)</rp></ruby>は<ruby>左心室<rp>(</rp><rt>さしんしつ</rt><rp>)</rp></ruby>から<ruby>全身<rp>(</rp><rt>ぜんしん</rt><rp>)</rp></ruby>を回って<ruby>右心房<rp>(</rp><rt>うしんぼう</rt><rp>)</rp></ruby>に<ruby>戻<rp>(</rp><rt>もど</rt><rp>)</rp></ruby>ります。',
    },
    {
      type: 'date',
      text: '<ruby>血液<rp>(</rp><rt>けつえき</rt><rp>)</rp></ruby>の<ruby>成分<rp>(</rp><rt>せいぶん</rt><rp>)</rp></ruby>と<ruby>排出<rp>(</rp><rt>はいしゅつ</rt><rp>)</rp></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>血液<rp>(</rp><rt>けつえき</rt><rp>)</rp></ruby>の<ruby>成分<rp>(</rp><rt>せいぶん</rt><rp>)</rp></ruby>と<ruby>不要物<rp>(</rp><rt>ふようぶつ</rt><rp>)</rp></ruby>の<ruby>排出<rp>(</rp><rt>はいしゅつ</rt><rp>)</rp></ruby>のしくみを<ruby>整理<rp>(</rp><rt>せいり</rt><rp>)</rp></ruby>しましょう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>血液<rp>(</rp><rt>けつえき</rt><rp>)</rp></ruby>の<ruby>成分<rp>(</rp><rt>せいぶん</rt><rp>)</rp></ruby>を<ruby>覚<rp>(</rp><rt>おぼ</rt><rp>)</rp></ruby>えよう！<br/>・<strong><span class="keyword"><ruby>赤血球<rp>(</rp><rt>せっけっきゅう</rt><rp>)</rp></ruby></span></strong>：ヘモグロビンでO<sub>2</sub>を<ruby>運<rp>(</rp><rt>はこ</rt><rp>)</rp></ruby>ぶ<br/>・<strong><ruby>白血球<rp>(</rp><rt>はっけっきゅう</rt><rp>)</rp></ruby></strong>：<ruby>細菌<rp>(</rp><rt>さいきん</rt><rp>)</rp></ruby>を<ruby>分解<rp>(</rp><rt>ぶんかい</rt><rp>)</rp></ruby><br/>・<strong><ruby>血小板<rp>(</rp><rt>けっしょうばん</rt><rp>)</rp></ruby></strong>：<ruby>出血<rp>(</rp><rt>しゅっけつ</rt><rp>)</rp></ruby>を止める<br/>・<strong><span class="keyword"><ruby>血<rp>(</rp><rt>けっ</rt><rp>)</rp></ruby>しょう</span></strong>：<ruby>養分<rp>(</rp><rt>ようぶん</rt><rp>)</rp></ruby>や<ruby>不要物<rp>(</rp><rt>ふようぶつ</rt><rp>)</rp></ruby>を<ruby>運<rp>(</rp><rt>はこ</rt><rp>)</rp></ruby>ぶ<ruby>液体<rp>(</rp><rt>えきたい</rt><rp>)</rp></ruby>',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '<ruby>体<rp>(</rp><rt>からだ</rt><rp>)</rp></ruby>の中の<ruby>不要物<rp>(</rp><rt>ふようぶつ</rt><rp>)</rp></ruby>はどうやって<ruby>外<rp>(</rp><rt>そと</rt><rp>)</rp></ruby>に出されるんですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'excited',
      text: '<strong><span class="keyword"><ruby>肝臓<rp>(</rp><rt>かんぞう</rt><rp>)</rp></ruby></span></strong>が<ruby>有害<rp>(</rp><rt>ゆうがい</rt><rp>)</rp></ruby>な<strong>アンモニア</strong>を<ruby>無害<rp>(</rp><rt>むがい</rt><rp>)</rp></ruby>な<strong><ruby>尿素<rp>(</rp><rt>にょうそ</rt><rp>)</rp></ruby></strong>に変えて、<strong><span class="keyword"><ruby>腎臓<rp>(</rp><rt>じんぞう</rt><rp>)</rp></ruby></span></strong>が<ruby>血液<rp>(</rp><rt>けつえき</rt><rp>)</rp></ruby>から<ruby>不要物<rp>(</rp><rt>ふようぶつ</rt><rp>)</rp></ruby>をこし出して<strong><ruby>尿<rp>(</rp><rt>にょう</rt><rp>)</rp></ruby></strong>を作るんだ。<ruby>肝臓<rp>(</rp><rt>かんぞう</rt><rp>)</rp></ruby>は「<ruby>化学工場<rp>(</rp><rt>かがくこうじょう</rt><rp>)</rp></ruby>」、<ruby>腎臓<rp>(</rp><rt>じんぞう</rt><rp>)</rp></ruby>は「フィルター」とイメージしよう！',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'happy',
      text: '<ruby>肝臓<rp>(</rp><rt>かんぞう</rt><rp>)</rp></ruby>で<ruby>無害化<rp>(</rp><rt>むがいか</rt><rp>)</rp></ruby>→<ruby>腎臓<rp>(</rp><rt>じんぞう</rt><rp>)</rp></ruby>で<ruby>排出<rp>(</rp><rt>はいしゅつ</rt><rp>)</rp></ruby>、って流れですね！',
    },
    {
      type: 'summary-point',
      text: '<span class="keyword">赤血球</span>（ヘモグロビン）でO₂を運ぶ。<span class="keyword">肝臓</span>：アンモニア→尿素。<span class="keyword">腎臓</span>：不要物をこし出して尿を作る',
    },
    {
      type: 'quiz',
      question: '有害なアンモニアを無害な尿素に変える器官はどれ？',
      options: [
        { letter: 'A', text: '腎臓', correct: false },
        { letter: 'B', text: '肝臓', correct: true },
        { letter: 'C', text: '心臓', correct: false },
        { letter: 'D', text: '肺', correct: false },
      ],
      explanation:
        '<strong>正解はB「<ruby>肝臓<rp>(</rp><rt>かんぞう</rt><rp>)</rp></ruby>」</strong>です。<ruby>肝臓<rp>(</rp><rt>かんぞう</rt><rp>)</rp></ruby>は<ruby>有害<rp>(</rp><rt>ゆうがい</rt><rp>)</rp></ruby>なアンモニアを<ruby>無害<rp>(</rp><rt>むがい</rt><rp>)</rp></ruby>な<ruby>尿素<rp>(</rp><rt>にょうそ</rt><rp>)</rp></ruby>に変えます。<ruby>腎臓<rp>(</rp><rt>じんぞう</rt><rp>)</rp></ruby>は<ruby>血液<rp>(</rp><rt>けつえき</rt><rp>)</rp></ruby>から<ruby>不要物<rp>(</rp><rt>ふようぶつ</rt><rp>)</rp></ruby>をこし出して<ruby>尿<rp>(</rp><rt>にょう</rt><rp>)</rp></ruby>を作ります。',
    },
    {
      type: 'date',
      text: '<ruby>血管<rp>(</rp><rt>けっかん</rt><rp>)</rp></ruby>の<ruby>種類<rp>(</rp><rt>しゅるい</rt><rp>)</rp></ruby>',
    },
    {
      type: 'narrator',
      text: '<ruby>血管<rp>(</rp><rt>けっかん</rt><rp>)</rp></ruby>には3つの<ruby>種類<rp>(</rp><rt>しゅるい</rt><rp>)</rp></ruby>があります。それぞれの<ruby>特徴<rp>(</rp><rt>とくちょう</rt><rp>)</rp></ruby>を<ruby>覚<rp>(</rp><rt>おぼ</rt><rp>)</rp></ruby>えよう。',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'explaining',
      text: '<ruby>血管<rp>(</rp><rt>けっかん</rt><rp>)</rp></ruby>は3<ruby>種類<rp>(</rp><rt>しゅるい</rt><rp>)</rp></ruby>！<br/>・<strong><ruby>動脈<rp>(</rp><rt>どうみゃく</rt><rp>)</rp></ruby></strong>：<ruby>壁<rp>(</rp><rt>かべ</rt><rp>)</rp></ruby>が<ruby>厚<rp>(</rp><rt>あつ</rt><rp>)</rp></ruby>く<ruby>弾力<rp>(</rp><rt>だんりょく</rt><rp>)</rp></ruby>がある<br/>・<strong><ruby>静脈<rp>(</rp><rt>じょうみゃく</rt><rp>)</rp></ruby></strong>：<ruby>壁<rp>(</rp><rt>かべ</rt><rp>)</rp></ruby>が<ruby>薄<rp>(</rp><rt>うす</rt><rp>)</rp></ruby>く、<ruby>逆流<rp>(</rp><rt>ぎゃくりゅう</rt><rp>)</rp></ruby>を<ruby>防<rp>(</rp><rt>ふせ</rt><rp>)</rp></ruby>ぐ<strong><ruby>弁<rp>(</rp><rt>べん</rt><rp>)</rp></ruby></strong>がある<br/>・<strong><ruby>毛細<rp>(</rp><rt>もうさい</rt><rp>)</rp></ruby><ruby>血管<rp>(</rp><rt>けっかん</rt><rp>)</rp></ruby></strong>：<ruby>壁<rp>(</rp><rt>かべ</rt><rp>)</rp></ruby>が1<ruby>層<rp>(</rp><rt>そう</rt><rp>)</rp></ruby>で<ruby>非常<rp>(</rp><rt>ひじょう</rt><rp>)</rp></ruby>に<ruby>薄<rp>(</rp><rt>うす</rt><rp>)</rp></ruby>い',
    },
    {
      type: 'message',
      side: 'right',
      characterId: 'student',
      expression: 'thinking',
      text: '<ruby>毛細<rp>(</rp><rt>もうさい</rt><rp>)</rp></ruby><ruby>血管<rp>(</rp><rt>けっかん</rt><rp>)</rp></ruby>の<ruby>壁<rp>(</rp><rt>かべ</rt><rp>)</rp></ruby>が<ruby>薄<rp>(</rp><rt>うす</rt><rp>)</rp></ruby>いのはなぜですか？',
    },
    {
      type: 'message',
      side: 'left',
      characterId: 'teacher',
      expression: 'happy',
      text: '<ruby>養分<rp>(</rp><rt>ようぶん</rt><rp>)</rp></ruby>やO<sub>2</sub>、CO<sub>2</sub>などの<ruby>物質<rp>(</rp><rt>ぶっしつ</rt><rp>)</rp></ruby>を<ruby>効率<rp>(</rp><rt>こうりつ</rt><rp>)</rp></ruby>よく<ruby>交換<rp>(</rp><rt>こうかん</rt><rp>)</rp></ruby>するためだよ。<ruby>血<rp>(</rp><rt>けっ</rt><rp>)</rp></ruby>しょうの一部がしみ出て<strong><span class="keyword"><ruby>組織液<rp>(</rp><rt>そしきえき</rt><rp>)</rp></ruby></span></strong>となり、<ruby>細胞<rp>(</rp><rt>さいぼう</rt><rp>)</rp></ruby>との<ruby>物質<rp>(</rp><rt>ぶっしつ</rt><rp>)</rp></ruby>のやり取りをしているんだ',
    },
    {
      type: 'summary-point',
      text: '動脈＝壁が厚い。静脈＝弁あり。毛細血管＝壁が薄く物質交換。<span class="keyword">組織液</span>＝血しょうがしみ出たもの',
    },
    {
      type: 'quiz',
      question: '脚から心臓へ血液を戻すとき、途中に逆流を防ぐ弁がある血管は？',
      options: [
        { letter: 'A', text: '静脈', correct: true },
        { letter: 'B', text: '動脈', correct: false },
        { letter: 'C', text: '毛細血管', correct: false },
        { letter: 'D', text: '大動脈', correct: false },
      ],
      explanation:
        '脚の静脈では、筋肉が縮むと血管が押されて血液が移動します。弁が逆向きの流れを止めるので、血液は心臓へ向かいます。',
    },
    {
      type: 'end',
      points: [
        '<strong><ruby>消化管<rp>(</rp><rt>しょうかかん</rt><rp>)</rp></ruby></strong>：<ruby>口<rp>(</rp><rt>くち</rt><rp>)</rp></ruby>→<ruby>食道<rp>(</rp><rt>しょくどう</rt><rp>)</rp></ruby>→<ruby>胃<rp>(</rp><rt>い</rt><rp>)</rp></ruby>→<ruby>小腸<rp>(</rp><rt>しょうちょう</rt><rp>)</rp></ruby>→<ruby>大腸<rp>(</rp><rt>だいちょう</rt><rp>)</rp></ruby>→<ruby>肛門<rp>(</rp><rt>こうもん</rt><rp>)</rp></ruby>。<strong><ruby>消化酵素<rp>(</rp><rt>しょうかこうそ</rt><rp>)</rp></ruby></strong>で<ruby>養分<rp>(</rp><rt>ようぶん</rt><rp>)</rp></ruby>を<ruby>分解<rp>(</rp><rt>ぶんかい</rt><rp>)</rp></ruby>',
        '<strong><ruby>柔毛<rp>(</rp><rt>じゅうもう</rt><rp>)</rp></ruby></strong>で<ruby>吸収<rp>(</rp><rt>きゅうしゅう</rt><rp>)</rp></ruby>。ブドウ<ruby>糖<rp>(</rp><rt>とう</rt><rp>)</rp></ruby>・アミノ<ruby>酸<rp>(</rp><rt>さん</rt><rp>)</rp></ruby>→<ruby>毛細<rp>(</rp><rt>もうさい</rt><rp>)</rp></ruby><ruby>血管<rp>(</rp><rt>けっかん</rt><rp>)</rp></ruby>→<ruby>肝臓<rp>(</rp><rt>かんぞう</rt><rp>)</rp></ruby>、<ruby>脂肪<rp>(</rp><rt>しぼう</rt><rp>)</rp></ruby>→リンパ<ruby>管<rp>(</rp><rt>かん</rt><rp>)</rp></ruby>',
        '<strong><ruby>肺胞<rp>(</rp><rt>はいほう</rt><rp>)</rp></ruby></strong>で<ruby>気体<rp>(</rp><rt>きたい</rt><rp>)</rp></ruby><ruby>交換<rp>(</rp><rt>こうかん</rt><rp>)</rp></ruby>。<strong><ruby>体循環<rp>(</rp><rt>たいじゅんかん</rt><rp>)</rp></ruby></strong>＝<ruby>左心室<rp>(</rp><rt>さしんしつ</rt><rp>)</rp></ruby>→<ruby>全身<rp>(</rp><rt>ぜんしん</rt><rp>)</rp></ruby>→<ruby>右心房<rp>(</rp><rt>うしんぼう</rt><rp>)</rp></ruby>、<strong><ruby>肺循環<rp>(</rp><rt>はいじゅんかん</rt><rp>)</rp></ruby></strong>＝<ruby>右心室<rp>(</rp><rt>うしんしつ</rt><rp>)</rp></ruby>→<ruby>肺<rp>(</rp><rt>はい</rt><rp>)</rp></ruby>→<ruby>左心房<rp>(</rp><rt>さしんぼう</rt><rp>)</rp></ruby>',
        '<strong><ruby>肝臓<rp>(</rp><rt>かんぞう</rt><rp>)</rp></ruby></strong>：アンモニア→<ruby>尿素<rp>(</rp><rt>にょうそ</rt><rp>)</rp></ruby>。<strong><ruby>腎臓<rp>(</rp><rt>じんぞう</rt><rp>)</rp></ruby></strong>：<ruby>不要物<rp>(</rp><rt>ふようぶつ</rt><rp>)</rp></ruby>をこし出して<ruby>尿<rp>(</rp><rt>にょう</rt><rp>)</rp></ruby>を作る',
      ],
    },
  ],
};
