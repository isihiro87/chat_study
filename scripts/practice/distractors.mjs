import fs from 'node:fs';
const options = (name) =>
  JSON.parse(
    fs.readFileSync(
      new URL('./' + name + '-options.json', import.meta.url),
      'utf8'
    )
  );
const vocab = options('vocabulary'),
  grammar = options('grammar'),
  science = options('science'),
  history = options('history');

// The typing prompts sometimes give away two alternatives. Ask for one precise property here.
const prompts = {
  'マツとアブラナで裸子植物は？': [
    '胚珠がむき出しの裸子植物は？',
    'アブラナ',
    'サクラ',
    'イネ',
  ],
  'スギとアブラナで被子植物は？': [
    '胚珠が子房の中にある被子植物は？',
    'スギ',
    'マツ',
    'イチョウ',
  ],
  'アサガオとトウモロコシで単子葉類は？': [
    '単子葉類に分類されるのは？',
    'アサガオ',
    'ヒマワリ',
    'アブラナ',
  ],
  '砂糖・食塩・デンプンで水に入れるとにごるのは？': [
    '少量を常温の水に混ぜると白くにごる粉は？',
    '砂糖',
    '食塩',
    'ミョウバン',
  ],
  '砂糖と食塩で加熱しても焦げないのは？': [
    '加熱しても黒く焦げない白い粉は？',
    '砂糖',
    'デンプン',
    '小麦粉',
  ],
  '食塩とミョウバンで溶解度の温度変化が小さいのは？': [
    '水温を20℃から60℃に上げても溶解度がほとんど変わらないのは？',
    'ミョウバン',
    '硝酸カリウム',
    '砂糖',
  ],
  '乾電池とコンセントで直流を供給するのは？': [
    '乾電池と家庭用コンセントの電流は、それぞれどの種類？',
    '乾電池は交流・コンセントは直流',
    'どちらも直流',
    'どちらも交流',
  ],
  '塩酸と食塩水でBTB溶液を黄色にするのは？': [
    '緑色のBTB溶液を黄色に変える水溶液は？',
    '食塩水',
    '石灰水',
    '水酸化ナトリウム水溶液',
  ],
  '硫酸銅水溶液に亜鉛板を入れると付着する金属は？': [
    '硫酸銅水溶液に入れた亜鉛板の表面に付く金属は？',
    '亜鉛',
    '鉄',
    '銀',
  ],
  '銅と炭素で酸素と結びつきやすいのは？': [
    '酸化銅と炭素の混合物を加熱すると、酸化銅から酸素を奪うのは？',
    '銅',
    '二酸化炭素',
    '酸化銅',
  ],
  '水とエタノールの蒸留で最初に割合が増すのは？': [
    '水とエタノールを蒸留すると、最初に集めた液体で元の液体より割合が高くなるのは？',
    '水',
    '両方とも高くなる',
    'どちらも変わらない',
  ],
  '砂糖とデンプンで水に溶けるのは？': [
    '常温の水に溶けて透明な水溶液をつくるのは？',
    'デンプン',
    '小麦粉',
    '食用油',
  ],
  '葉の脱色に使うアルコールは？': [
    '光合成の実験で葉を脱色するのに使う液体は？',
    'ヨウ素液',
    '石灰水',
    'ベネジクト液',
  ],
  '海と陸で温まりやすいのは？': [
    '海と陸で、日中に温まりやすいのは？',
    '海',
    'どちらも同じ',
    '季節ごとに逆になる',
  ],
  '砂糖を燃やすとびんの内側につく液体は？': [
    '砂糖を燃やすとびんの内側につく液体は？',
    'エタノール',
    '砂糖水',
    '酢酸',
  ],
  '光合成の材料で根から吸うものは？': [
    '光合成の材料で根から吸うものは？',
    '酸素',
    'ブドウ糖',
    'デンプン',
  ],
  'カルシウムや鉄などの栄養分の総称は？': [
    'カルシウムや鉄などの栄養分の総称は？',
    'ビタミン',
    'タンパク質',
    '炭水化物',
  ],
  '吸う息より吐く息に多い炭素を含む気体は？': [
    '吸う息より吐く息に多い炭素を含む気体は？',
    'メタン',
    '一酸化炭素',
    'プロパン',
  ],
  '電流を逆にすると磁界の向きは？': [
    '電流を逆にすると磁界の向きは？',
    '変わらない',
    '90度変わる',
    '磁界が消える',
  ],
  '塩酸とNaOHの中和でNa⁺とCl⁻は変化する？': [
    '塩酸とNaOHの中和で、Na⁺とCl⁻はどうなる？',
    'どちらも原子になる',
    'どちらも気体になる',
    '結合して沈殿する',
  ],

  '乾球と湿球で気温を示すのは？': [
    '乾湿計で気温として読み取るのは？',
    '湿球',
    '両方の平均値',
    '両方の値の差',
  ],
  '乾電池とコンセントで交流を供給するのは？': [
    '家庭で交流を供給するのは？',
    '乾電池',
    '蓄電池',
    '太陽電池',
  ],
  '水とロウで固まると体積が増えるのは？': [
    '固まるときに体積が増える物質は？',
    'ロウ',
    'エタノール',
    'アルミニウム',
  ],
  '水素と酸素の燃料電池でできる物質は？': [
    '水素と酸素の燃料電池でできる物質は？',
    '過酸化水素',
    '二酸化炭素',
    'アンモニア',
  ],
  '鉄・銅・アルミニウムで磁石につくのは？': [
    '磁石に強く引きつけられる金属は？',
    '銅',
    'アルミニウム',
    '亜鉛',
  ],
  '食塩とミョウバンで結晶が正八面体のものは？': [
    '結晶が正八面体になる物質は？',
    '食塩',
    'ホウ酸',
    '硝酸カリウム',
  ],
  '太陽は主に固体・液体・気体のどれでできている？': [
    '太陽の物質の状態を物質の三態で表すと？',
    '固体',
    '液体',
    '固体と液体の混合物',
  ],

  '動物細胞の輪郭が不鮮明なのは何がないから？': [
    '植物細胞より動物細胞の輪郭が不鮮明な理由は？',
    '核がない',
    '細胞膜がない',
    '細胞質がない',
  ],

  '顕微鏡の観察は高倍率と低倍率のどちらから？': [
    '顕微鏡で最初に使う倍率は？',
    '高倍率',
    '中倍率',
    '観察のたびに自由に選ぶ',
  ],
  '水より密度の小さい固体は浮く？沈む？': [
    '水より密度が小さく、水に溶けない固体を水に入れると？',
  ],
  '氷は水に浮く？沈む？': ['水に氷を入れてすぐの状態は？'],
  '点火時、マッチとガスはどちらが先？': [
    'ガスバーナーのガス調節ねじを開く前に火をつけておくのは？',
    'ろうそく',
    'アルコールランプ',
    '線香',
  ],
  '食塩の結晶を得るには冷却と蒸発のどちらが効果的？': [
    '食塩水から多くの食塩を取り出すのに適した操作は？',
    '冷却',
    'ろ過',
    '中和',
  ],
  '氷がとけても変わらないのは質量と体積のどちら？': [
    '氷がすべて水になっても変わらない量は？',
    '体積',
    '密度',
    '粒子どうしの平均距離',
  ],
  '水が水蒸気になると増えるのは質量と体積のどちら？': [
    '一定の気圧で水がすべて水蒸気になると増える量は？',
    '密度',
    '質量',
    '水分子の数',
  ],
  '液体が気体になると小さくなるのは質量と密度のどちら？': [
    '一定の気圧で液体がすべて気体になると小さくなる量は？',
    '質量',
    '体積',
    '粒子の数',
  ],
  '沸騰中に温度が変わるのは純物質と混合物のどちら？': [
    '水とエタノールのように、沸騰中に温度が変わる物質の分類は？',
  ],
  '振動数が多いほど音は高い？低い？': [
    '振動数の多い音の高さは、少ない音と比べて？',
  ],
  '月でも地球でも同じなのは質量と重さのどちら？': [
    '地球から月へ運んでも変わらない、物質そのものの量は？',
    '重さ',
    '重力の大きさ',
    'ばねばかりの値',
  ],
  '月面で地球上より小さくなるのは質量と重さのどちら？': [
    '同じ金属球を月面に運ぶと、地球上より小さくなる量は？',
    '質量',
    '原子の数',
    '陽子の数',
  ],
  '氷が水になるのは化学変化と状態変化のどちら？': [
    '氷が水になる変化の分類は？',
    '化学変化',
    '溶解',
    '電離',
  ],
  '酸素は単体と化合物のどちら？': [
    '酸素のように1種類の元素だけでできた純物質は？',
    '化合物',
    '混合物',
    '水溶液',
  ],
  '砂糖やエタノールは有機物と無機物のどちら？': [
    '砂糖やエタノールに共通する物質の分類は？',
    '無機物',
    '金属',
    '単体',
  ],
  '風が強いのは等圧線の間隔が広い所と狭い所のどちら？': [
    '等圧線の間隔に注目すると、風が強いのはどこ？',
  ],
  '静電気が起こりやすいのは乾燥時と多湿時のどちら？': [
    '空気がどんな状態だと静電気がたまりやすい？',
  ],
  'γ線とX線は粒子と電磁波のどちら？': [
    'γ線とX線に共通する波の種類は？',
    '音波',
    '水面波',
    '地震波',
  ],
  'エンドウのさやの色で顕性なのは緑色と黄色のどちら？': [
    'エンドウの未熟なさやの色で顕性なのは？',
  ],
};
// An answer can be correct for the original wording even if it differs from the key.
const historyComparisons = {
  '冷戦で対立した西側と東側の二つの陣営をまとめて何という？': [
    '冷戦でアメリカとソ連がそれぞれ中心となった陣営は？（アメリカ・ソ連の順）',
    '東側陣営・西側陣営',
    '連合国・枢軸国',
    '協商国・同盟国',
  ],
  '1879年、琉球を沖縄県とした一連の動きは？': [
    '琉球藩の設置から沖縄県の設置までの一連の動きは？',
    '廃藩置県',
    '版籍奉還',
    '台湾出兵',
  ],
  '古墳時代に鏡・玉・剣の3つを合わせて何と呼ぶ？': [
    '皇位のしるしとして受け継がれる鏡・玉・剣の総称は？',
    '三角縁神獣鏡',
    '正倉院宝物',
    '副葬品',
  ],
};
const historyQuestions = new Map([
  [
    '中国文明が発生した代表的な川は？',
    '古代中国の北部で、アワなどの畑作が発達した川は？',
  ],
  [
    '黄河とともに中国文明が発生した川は？',
    '古代中国の南部で、稲作が発達した川は？',
  ],
  [
    'イギリスから独立を目指したインドの指導者は？',
    '「塩の行進」を率いたインド独立運動の指導者は？',
  ],
  [
    '運慶とともに金剛力士像を制作した仏師は？',
    '運慶らと東大寺南大門の金剛力士像を作った仏師は？',
  ],
  [
    '三国干渉を主導した国は？',
    '三国干渉を主導し、のちに旅順・大連を租借した国は？',
  ],
  [
    'メソポタミアで発明された、月の満ち欠けを基準にした暦は？',
    '古代メソポタミアで月の満ち欠けをもとにした暦は？',
  ],
]);
// Two-source comparisons require both answers, unlike a typing prompt.
export function pairedAnswer(item, slug) {
  if (
    slug === 'history' &&
    item.ask === '冷戦で対立した西側と東側の二つの陣営をまとめて何という？'
  )
    return '西側陣営・東側陣営';
  if (
    slug === 'rika' &&
    item.ask === '乾電池とコンセントで直流を供給するのは？'
  )
    return '乾電池は直流・コンセントは交流';
}
export function questionFor(item, slug) {
  if (slug === 'history')
    return (
      historyComparisons[item.ask]?.[0] ||
      historyQuestions.get(item.ask) ||
      item.ask
    );
  if (slug === 'eitango')
    return (
      {
        'is not': 'He ___ a student.（彼は生徒ではありません）',
        'are not': 'They ___ students.（彼らは生徒ではありません）',
        around: '〜の周りに、ぐるりと',
        usually: 'ふつう、たいてい',
        always: '例外なくいつも、常に',
        still: '今でも、依然として',
        anyone: 'Is ___ here?（だれかいますか）',
        survey: 'アンケート調査',
        exciting: '人をわくわくさせる',
        yet: 'I have not finished ___.（まだ終えていません）',
      }[item.term] || item.ask
    );
  if (slug !== 'rika') return item.ask;
  return (
    prompts[item.ask]?.[0] ||
    item.ask
      .replace('強い？弱い？', 'どうなる？')
      .replace('葉のどちら側？', '葉のどこ？')
  );
}
export function distractors(it, slug, pool) {
  if (slug === 'history' && historyComparisons[it.ask])
    return historyComparisons[it.ask].slice(1);
  const a = it.term;
  if (slug === 'rika' && !prompts[it.ask]) {
    const precise = {
      酸素: ['窒素', '水素', '二酸化炭素'],
      二酸化炭素: ['酸素', '窒素', '一酸化炭素'],
      塩素: ['水素', '酸素', '二酸化炭素'],
      水蒸気: ['二酸化炭素', '二酸化硫黄', '硫化水素'],
      黄色: ['緑色', '青色', '赤色'],
      茶色: ['黒色', '白色', '灰色'],
      有色鉱物: ['無色鉱物', '石基', '斑晶'],
      比例する: ['反比例する', '二乗に比例する', '関係しない'],
      流れない: [
        '一定の電流が流れ続ける',
        '交流が流れ続ける',
        '電流が増え続ける',
      ],
      高気圧: ['低気圧', '気圧の谷', '前線'],
      暖気: ['寒気', '上昇気流', '下降気流'],
      乾球温度計: ['湿球温度計', '最高温度計', '最低温度計'],
      亜鉛板: ['銅板', '銀板', '鉄板'],
      銅板: ['亜鉛板', '銀板', '鉄板'],
      アルカリ性: ['中性', '酸性', '液性は特定できない'],
      低倍率: ['高倍率', '中倍率', 'どの倍率でもよい'],
      無機物: ['炭水化物', '脂肪', 'タンパク質'],
      気体: ['液体', '固体', '固体と液体の混合物'],
    }[a];
    if (precise) return precise;
  }
  const geo = geography(it, slug, pool);
  if (geo) return geo;
  if (slug === 'history' && a === '快慶') return ['定朝', '行基', '雪舟'];
  if (slug === 'history' && a === '黄河')
    return ['ナイル川', 'インダス川', 'ユーフラテス川'];
  if (slug === 'history' && a === '太陰暦')
    return ['太陽暦', 'グレゴリオ暦', 'ユリウス暦'];
  if (slug === 'history' && a === '日独伊三国同盟')
    return ['三国協商', '日英同盟', '日独伊防共協定'];
  if (slug === 'history' && a === '臣民') return ['市民', '人民', '公民'];
  if (slug === 'grammar' || slug === 'eitango') {
    let choices;
    if (slug === 'grammar')
      choices =
        grammar[it.id.replace(/^sentence-/, '').replace(/-\d+$/, '') + '|' + a];
    else if (a === 'show' && it.ask.includes('見せる'))
      choices = ['hide', 'send', 'bring'];
    else if (a === 'fair' && it.ask.includes('公平'))
      choices = ['unfair', 'strict', 'rude'];
    else if (a === 'make' && it.note === 'SVOC')
      choices = ['let', 'help', 'ask'];
    else choices = vocab[a];
    if (!choices) throw Error('Missing English options: ' + it.id);
    return choices;
  }
  if (slug === 'rika' && prompts[it.ask]?.length === 4)
    return prompts[it.ask].slice(1);
  if (slug === 'souri' || slug === 'tenno') {
    const index = pool.indexOf(it);
    return [
      ...new Set(
        pool
          .slice()
          .sort(
            (x, y) =>
              Math.abs(pool.indexOf(x) - index) -
              Math.abs(pool.indexOf(y) - index)
          )
          .map((o) => o.term)
      ),
    ].slice(1, 4);
  }
  if (slug === 'genso') {
    const symbols = pool.map((x) => x.term);
    const family = [
      'H Li Na K Rb Cs Fr',
      'He Ne Ar Kr Xe Rn Og',
      'Be Mg Ca Sr Ba Ra',
      'B Al Ga In Tl Nh',
      'C Si Ge Sn Pb Fl',
      'N P As Sb Bi Mc',
      'O S Se Te Po Lv',
      'F Cl Br I At Ts',
      'Fe Co Ni Cu Zn',
      'Cu Ag Au Pt',
      'Hg Pb Sn Ag',
    ].find((line) => line.split(' ').includes(a));
    const close = [
      ...new Set([
        ...symbols.filter((b) => b[0] === a[0]),
        ...(family?.split(' ') || []),
        ...symbols.filter((b) => a[1] && a[1] === b[1]),
        ...symbols
          .filter((b) => b.length === a.length)
          .sort(
            (x, y) =>
              Math.abs(symbols.indexOf(x) - symbols.indexOf(a)) -
              Math.abs(symbols.indexOf(y) - symbols.indexOf(a))
          ),
      ]),
    ]
      .filter((b) => a !== b)
      .slice(0, 3);
    return close;
  }
}
export function relatedTerms(slug, a) {
  return (slug === 'rika' ? science : history)[a] || [];
}

// Prioritize a similar pattern or palette, then nearby countries for distinctive flags.
const flagGroups = `jp bd pw kr
cn vn tr kg
id mc pl sg at
ie ci it mx
be de ro td
nl lu ru fr
au nz fj tv ck nu
no is dk se fi
ch dk ge gb
us my lr cl
ca pe at pl
eg sy iq ye
jo kw ae sd
qa bh mt sg
sa pk dz mr
il gr fi hn
ar uy sv ni gt hn
ve ec co bo
sn ml gn cm
gh bo et lt
ne in ie ci
ua se kz pw
ad ro md td
rs hr sk si ru
am az hu bg
es pt me al
th cr kp la
ph cz cu cl
bn tl sb vu
mm lt bj bf
ke ss za na zw
jm tz kn gy
so fm hn gr
bb vc rw ga
by mg dz om
gm mu sc km
bt lk np mv
kh mn kp la
af ir tj uz
ma tn tr dz
cd cg st ao
gw gn tg bj
ng ci ie it
bw ee lv ls
gb nz au fj
nr mh ki ws
br gy gd dm
ht do pa cr
sz zm mz mw
er dj gq cf
tt bs ag cu
to ws sg tr
sm va cy mt
li ht lu nl
xk ba ua gr`
  .split('\n')
  .map((line) => line.split(' '));
const crops = `みかん びわ かき うめ
キャベツ 白菜 ほうれんそう ねぎ
小豆 じゃがいも 小麦 たまねぎ てんさい 生乳
りんご もも さくらんぼ なし
すもも ぶどう もも なし`
  .split('\n')
  .map((line) => line.split(' '));
const marks = JSON.parse(
  fs.readFileSync('public/typing/maps/maps.json', 'utf8')
);
function geography(it, slug, pool) {
  if (slug === 'kokki') {
    const group = flagGroups.find((g) => g.includes(it.code)) || [];
    const others = pool.filter((o) => o.group === it.group);
    return [
      ...new Set(
        [...group.map((c) => pool.find((o) => o.code === c)), ...others]
          .filter((o) => o && o.code !== it.code)
          .map((o) => o.term)
      ),
    ].slice(0, 3);
  }
  if (slug.startsWith('chizu/')) {
    if (it.map === 'jp-47') return ['鹿児島県', '長崎県', '宮崎県'];
    const coords = marks[it.view].marks;
    const [x, y] = coords[it.map];
    const dist = (o) => Math.hypot(coords[o.map][0] - x, coords[o.map][1] - y);
    return pool
      .filter((o) => o.view === it.view && o.map !== it.map)
      .sort((a, b) => dist(a) - dist(b))
      .slice(0, 3)
      .map((o) => o.term);
  }
  if (slug === 'graph' && /^graph-(farm|rank)-/.test(it.id)) {
    const group = crops.find((g) => g.includes(it.term));
    const i = group.indexOf(it.term);
    return [1, 2, 3].map((n) => group[(i + n) % group.length]);
  }
}
