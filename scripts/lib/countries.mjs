/**
 * 国旗タイピング・世界地図タイピングで出す国の一覧（両方で同じ国を使う）。
 *
 * 197か国 ＝ 日本が承認している195か国 ＋ 日本 ＋ 北朝鮮。
 *   - 外務省の数え方は196か国（北朝鮮は日本が国として承認していないので入らない）。
 *     地図で北朝鮮だけ白く残るのは不自然なので、北朝鮮も入れている。
 *   - 台湾・パレスチナ・西サハラなどは196か国に入らないので出さない（地図には形だけ描き、灰色にする）。
 *
 * 1行 = [ISO 3166 の2文字, 国名, よみ（ひらがな・ローマ字で打つ答え）, 練習セット, world-atlas の英語名]
 * よみはカタカナにしない（ローマ字の変換はひらがなだけ）。「・」はよみに入れない。
 */

// 練習セット（地域）。1セット15〜30か国くらい。並び順＝ページでの並び順
export const AREAS = [
  ['east', '東アジア・東南アジア'],
  ['south', '南アジア・中央アジア'],
  ['west', '西アジア'],
  ['euw', '西・北ヨーロッパ'],
  ['eue', '南・東ヨーロッパ'],
  ['afn', '北・西アフリカ'],
  ['afs', '中・東・南アフリカ'],
  ['amn', '北アメリカ・中米・カリブ海'],
  ['ams', '南アメリカ'],
  ['oc', 'オセアニア'],
];

export const COUNTRIES = [
  // 東アジア・東南アジア
  ['jp', '日本', 'にほん', 'east', 'Japan'], ['cn', '中国', 'ちゅうごく', 'east', 'China'], ['kr', '韓国', 'かんこく', 'east', 'South Korea'],
  ['kp', '北朝鮮', 'きたちょうせん', 'east', 'North Korea'], ['mn', 'モンゴル', 'もんごる', 'east', 'Mongolia'],
  ['ph', 'フィリピン', 'ふぃりぴん', 'east', 'Philippines'], ['vn', 'ベトナム', 'べとなむ', 'east', 'Vietnam'], ['la', 'ラオス', 'らおす', 'east', 'Laos'],
  ['kh', 'カンボジア', 'かんぼじあ', 'east', 'Cambodia'], ['th', 'タイ', 'たい', 'east', 'Thailand'], ['mm', 'ミャンマー', 'みゃんまー', 'east', 'Myanmar'],
  ['my', 'マレーシア', 'まれーしあ', 'east', 'Malaysia'], ['sg', 'シンガポール', 'しんがぽーる', 'east', 'Singapore'], ['bn', 'ブルネイ', 'ぶるねい', 'east', 'Brunei'],
  ['id', 'インドネシア', 'いんどねしあ', 'east', 'Indonesia'], ['tl', '東ティモール', 'ひがしてぃもーる', 'east', 'Timor-Leste'],
  // 南アジア・中央アジア
  ['in', 'インド', 'いんど', 'south', 'India'], ['pk', 'パキスタン', 'ぱきすたん', 'south', 'Pakistan'], ['bd', 'バングラデシュ', 'ばんぐらでしゅ', 'south', 'Bangladesh'],
  ['lk', 'スリランカ', 'すりらんか', 'south', 'Sri Lanka'], ['np', 'ネパール', 'ねぱーる', 'south', 'Nepal'], ['bt', 'ブータン', 'ぶーたん', 'south', 'Bhutan'],
  ['mv', 'モルディブ', 'もるでぃぶ', 'south', 'Maldives'], ['af', 'アフガニスタン', 'あふがにすたん', 'south', 'Afghanistan'],
  ['kz', 'カザフスタン', 'かざふすたん', 'south', 'Kazakhstan'], ['uz', 'ウズベキスタン', 'うずべきすたん', 'south', 'Uzbekistan'],
  ['tm', 'トルクメニスタン', 'とるくめにすたん', 'south', 'Turkmenistan'], ['kg', 'キルギス', 'きるぎす', 'south', 'Kyrgyzstan'],
  ['tj', 'タジキスタン', 'たじきすたん', 'south', 'Tajikistan'],
  // 西アジア
  ['tr', 'トルコ', 'とるこ', 'west', 'Turkey'], ['ir', 'イラン', 'いらん', 'west', 'Iran'], ['iq', 'イラク', 'いらく', 'west', 'Iraq'],
  ['sy', 'シリア', 'しりあ', 'west', 'Syria'], ['lb', 'レバノン', 'ればのん', 'west', 'Lebanon'], ['il', 'イスラエル', 'いすらえる', 'west', 'Israel'],
  ['jo', 'ヨルダン', 'よるだん', 'west', 'Jordan'], ['sa', 'サウジアラビア', 'さうじあらびあ', 'west', 'Saudi Arabia'], ['ye', 'イエメン', 'いえめん', 'west', 'Yemen'],
  ['om', 'オマーン', 'おまーん', 'west', 'Oman'], ['ae', 'アラブ首長国連邦', 'あらぶしゅちょうこくれんぽう', 'west', 'United Arab Emirates'],
  ['qa', 'カタール', 'かたーる', 'west', 'Qatar'], ['bh', 'バーレーン', 'ばーれーん', 'west', 'Bahrain'], ['kw', 'クウェート', 'くうぇーと', 'west', 'Kuwait'],
  ['ge', 'ジョージア', 'じょーじあ', 'west', 'Georgia'], ['am', 'アルメニア', 'あるめにあ', 'west', 'Armenia'], ['az', 'アゼルバイジャン', 'あぜるばいじゃん', 'west', 'Azerbaijan'],
  // 西・北ヨーロッパ
  ['gb', 'イギリス', 'いぎりす', 'euw', 'United Kingdom'], ['ie', 'アイルランド', 'あいるらんど', 'euw', 'Ireland'], ['fr', 'フランス', 'ふらんす', 'euw', 'France'],
  ['be', 'ベルギー', 'べるぎー', 'euw', 'Belgium'], ['nl', 'オランダ', 'おらんだ', 'euw', 'Netherlands'], ['lu', 'ルクセンブルク', 'るくせんぶるく', 'euw', 'Luxembourg'],
  ['de', 'ドイツ', 'どいつ', 'euw', 'Germany'], ['ch', 'スイス', 'すいす', 'euw', 'Switzerland'], ['at', 'オーストリア', 'おーすとりあ', 'euw', 'Austria'],
  ['li', 'リヒテンシュタイン', 'りひてんしゅたいん', 'euw', 'Liechtenstein'], ['mc', 'モナコ', 'もなこ', 'euw', 'Monaco'],
  ['is', 'アイスランド', 'あいすらんど', 'euw', 'Iceland'], ['no', 'ノルウェー', 'のるうぇー', 'euw', 'Norway'], ['se', 'スウェーデン', 'すうぇーでん', 'euw', 'Sweden'],
  ['fi', 'フィンランド', 'ふぃんらんど', 'euw', 'Finland'], ['dk', 'デンマーク', 'でんまーく', 'euw', 'Denmark'], ['ee', 'エストニア', 'えすとにあ', 'euw', 'Estonia'],
  ['lv', 'ラトビア', 'らとびあ', 'euw', 'Latvia'], ['lt', 'リトアニア', 'りとあにあ', 'euw', 'Lithuania'],
  // 南・東ヨーロッパ
  ['es', 'スペイン', 'すぺいん', 'eue', 'Spain'], ['pt', 'ポルトガル', 'ぽるとがる', 'eue', 'Portugal'], ['ad', 'アンドラ', 'あんどら', 'eue', 'Andorra'],
  ['it', 'イタリア', 'いたりあ', 'eue', 'Italy'], ['sm', 'サンマリノ', 'さんまりの', 'eue', 'San Marino'], ['va', 'バチカン', 'ばちかん', 'eue', 'Vatican'],
  ['mt', 'マルタ', 'まるた', 'eue', 'Malta'], ['gr', 'ギリシャ', 'ぎりしゃ', 'eue', 'Greece'], ['cy', 'キプロス', 'きぷろす', 'eue', 'Cyprus'],
  ['al', 'アルバニア', 'あるばにあ', 'eue', 'Albania'], ['mk', '北マケドニア', 'きたまけどにあ', 'eue', 'Macedonia'], ['me', 'モンテネグロ', 'もんてねぐろ', 'eue', 'Montenegro'],
  ['rs', 'セルビア', 'せるびあ', 'eue', 'Serbia'], ['ba', 'ボスニア・ヘルツェゴビナ', 'ぼすにあへるつぇごびな', 'eue', 'Bosnia and Herz.'],
  ['hr', 'クロアチア', 'くろあちあ', 'eue', 'Croatia'], ['si', 'スロベニア', 'すろべにあ', 'eue', 'Slovenia'], ['xk', 'コソボ', 'こそぼ', 'eue', 'Kosovo'],
  ['bg', 'ブルガリア', 'ぶるがりあ', 'eue', 'Bulgaria'], ['ro', 'ルーマニア', 'るーまにあ', 'eue', 'Romania'], ['md', 'モルドバ', 'もるどば', 'eue', 'Moldova'],
  ['ua', 'ウクライナ', 'うくらいな', 'eue', 'Ukraine'], ['by', 'ベラルーシ', 'べらるーし', 'eue', 'Belarus'], ['pl', 'ポーランド', 'ぽーらんど', 'eue', 'Poland'],
  ['cz', 'チェコ', 'ちぇこ', 'eue', 'Czechia'], ['sk', 'スロバキア', 'すろばきあ', 'eue', 'Slovakia'], ['hu', 'ハンガリー', 'はんがりー', 'eue', 'Hungary'],
  ['ru', 'ロシア', 'ろしあ', 'eue', 'Russia'],
  // 北・西アフリカ
  ['eg', 'エジプト', 'えじぷと', 'afn', 'Egypt'], ['ly', 'リビア', 'りびあ', 'afn', 'Libya'], ['tn', 'チュニジア', 'ちゅにじあ', 'afn', 'Tunisia'],
  ['dz', 'アルジェリア', 'あるじぇりあ', 'afn', 'Algeria'], ['ma', 'モロッコ', 'もろっこ', 'afn', 'Morocco'], ['sd', 'スーダン', 'すーだん', 'afn', 'Sudan'],
  ['mr', 'モーリタニア', 'もーりたにあ', 'afn', 'Mauritania'], ['ml', 'マリ', 'まり', 'afn', 'Mali'], ['ne', 'ニジェール', 'にじぇーる', 'afn', 'Niger'],
  ['td', 'チャド', 'ちゃど', 'afn', 'Chad'], ['sn', 'セネガル', 'せねがる', 'afn', 'Senegal'], ['gm', 'ガンビア', 'がんびあ', 'afn', 'Gambia'],
  ['gw', 'ギニアビサウ', 'ぎにあびさう', 'afn', 'Guinea-Bissau'], ['gn', 'ギニア', 'ぎにあ', 'afn', 'Guinea'], ['sl', 'シエラレオネ', 'しえられおね', 'afn', 'Sierra Leone'],
  ['lr', 'リベリア', 'りべりあ', 'afn', 'Liberia'], ['ci', 'コートジボワール', 'こーとじぼわーる', 'afn', "Côte d'Ivoire"],
  ['bf', 'ブルキナファソ', 'ぶるきなふぁそ', 'afn', 'Burkina Faso'], ['gh', 'ガーナ', 'がーな', 'afn', 'Ghana'], ['tg', 'トーゴ', 'とーご', 'afn', 'Togo'],
  ['bj', 'ベナン', 'べなん', 'afn', 'Benin'], ['ng', 'ナイジェリア', 'ないじぇりあ', 'afn', 'Nigeria'], ['cv', 'カーボベルデ', 'かーぼべるで', 'afn', 'Cabo Verde'],
  ['cm', 'カメルーン', 'かめるーん', 'afn', 'Cameroon'],
  // 中・東・南アフリカ
  ['cf', '中央アフリカ', 'ちゅうおうあふりか', 'afs', 'Central African Rep.'], ['gq', '赤道ギニア', 'せきどうぎにあ', 'afs', 'Eq. Guinea'],
  ['ga', 'ガボン', 'がぼん', 'afs', 'Gabon'], ['cg', 'コンゴ共和国', 'こんごきょうわこく', 'afs', 'Congo'],
  ['cd', 'コンゴ民主共和国', 'こんごみんしゅきょうわこく', 'afs', 'Dem. Rep. Congo'], ['st', 'サントメ・プリンシペ', 'さんとめぷりんしぺ', 'afs', 'São Tomé and Principe'],
  ['ao', 'アンゴラ', 'あんごら', 'afs', 'Angola'], ['ss', '南スーダン', 'みなみすーだん', 'afs', 'S. Sudan'], ['et', 'エチオピア', 'えちおぴあ', 'afs', 'Ethiopia'],
  ['er', 'エリトリア', 'えりとりあ', 'afs', 'Eritrea'], ['dj', 'ジブチ', 'じぶち', 'afs', 'Djibouti'], ['so', 'ソマリア', 'そまりあ', 'afs', 'Somalia'],
  ['ke', 'ケニア', 'けにあ', 'afs', 'Kenya'], ['ug', 'ウガンダ', 'うがんだ', 'afs', 'Uganda'], ['rw', 'ルワンダ', 'るわんだ', 'afs', 'Rwanda'],
  ['bi', 'ブルンジ', 'ぶるんじ', 'afs', 'Burundi'], ['tz', 'タンザニア', 'たんざにあ', 'afs', 'Tanzania'], ['mz', 'モザンビーク', 'もざんびーく', 'afs', 'Mozambique'],
  ['mw', 'マラウイ', 'まらうい', 'afs', 'Malawi'], ['zm', 'ザンビア', 'ざんびあ', 'afs', 'Zambia'], ['zw', 'ジンバブエ', 'じんばぶえ', 'afs', 'Zimbabwe'],
  ['bw', 'ボツワナ', 'ぼつわな', 'afs', 'Botswana'], ['na', 'ナミビア', 'なみびあ', 'afs', 'Namibia'], ['za', '南アフリカ', 'みなみあふりか', 'afs', 'South Africa'],
  ['ls', 'レソト', 'れそと', 'afs', 'Lesotho'], ['sz', 'エスワティニ', 'えすわてぃに', 'afs', 'eSwatini'], ['mg', 'マダガスカル', 'まだがすかる', 'afs', 'Madagascar'],
  ['km', 'コモロ', 'こもろ', 'afs', 'Comoros'], ['mu', 'モーリシャス', 'もーりしゃす', 'afs', 'Mauritius'], ['sc', 'セーシェル', 'せーしぇる', 'afs', 'Seychelles'],
  // 北アメリカ・中米・カリブ海
  ['ca', 'カナダ', 'かなだ', 'amn', 'Canada'], ['us', 'アメリカ', 'あめりか', 'amn', 'United States of America'], ['mx', 'メキシコ', 'めきしこ', 'amn', 'Mexico'],
  ['gt', 'グアテマラ', 'ぐあてまら', 'amn', 'Guatemala'], ['bz', 'ベリーズ', 'べりーず', 'amn', 'Belize'], ['sv', 'エルサルバドル', 'えるさるばどる', 'amn', 'El Salvador'],
  ['hn', 'ホンジュラス', 'ほんじゅらす', 'amn', 'Honduras'], ['ni', 'ニカラグア', 'にからぐあ', 'amn', 'Nicaragua'], ['cr', 'コスタリカ', 'こすたりか', 'amn', 'Costa Rica'],
  ['pa', 'パナマ', 'ぱなま', 'amn', 'Panama'], ['cu', 'キューバ', 'きゅーば', 'amn', 'Cuba'], ['jm', 'ジャマイカ', 'じゃまいか', 'amn', 'Jamaica'],
  ['ht', 'ハイチ', 'はいち', 'amn', 'Haiti'], ['do', 'ドミニカ共和国', 'どみにかきょうわこく', 'amn', 'Dominican Rep.'], ['bs', 'バハマ', 'ばはま', 'amn', 'Bahamas'],
  ['tt', 'トリニダード・トバゴ', 'とりにだーどとばご', 'amn', 'Trinidad and Tobago'], ['bb', 'バルバドス', 'ばるばどす', 'amn', 'Barbados'],
  ['ag', 'アンティグア・バーブーダ', 'あんてぃぐあばーぶーだ', 'amn', 'Antigua and Barb.'], ['dm', 'ドミニカ国', 'どみにかこく', 'amn', 'Dominica'],
  ['lc', 'セントルシア', 'せんとるしあ', 'amn', 'Saint Lucia'], ['vc', 'セントビンセント・グレナディーン', 'せんとびんせんとぐれなでぃーん', 'amn', 'St. Vin. and Gren.'],
  ['gd', 'グレナダ', 'ぐれなだ', 'amn', 'Grenada'], ['kn', 'セントクリストファー・ネービス', 'せんとくりすとふぁーねーびす', 'amn', 'St. Kitts and Nevis'],
  // 南アメリカ
  ['co', 'コロンビア', 'ころんびあ', 'ams', 'Colombia'], ['ve', 'ベネズエラ', 'べねずえら', 'ams', 'Venezuela'], ['gy', 'ガイアナ', 'がいあな', 'ams', 'Guyana'],
  ['sr', 'スリナム', 'すりなむ', 'ams', 'Suriname'], ['ec', 'エクアドル', 'えくあどる', 'ams', 'Ecuador'], ['pe', 'ペルー', 'ぺるー', 'ams', 'Peru'],
  ['bo', 'ボリビア', 'ぼりびあ', 'ams', 'Bolivia'], ['br', 'ブラジル', 'ぶらじる', 'ams', 'Brazil'], ['py', 'パラグアイ', 'ぱらぐあい', 'ams', 'Paraguay'],
  ['uy', 'ウルグアイ', 'うるぐあい', 'ams', 'Uruguay'], ['ar', 'アルゼンチン', 'あるぜんちん', 'ams', 'Argentina'], ['cl', 'チリ', 'ちり', 'ams', 'Chile'],
  // オセアニア
  ['au', 'オーストラリア', 'おーすとらりあ', 'oc', 'Australia'], ['nz', 'ニュージーランド', 'にゅーじーらんど', 'oc', 'New Zealand'],
  ['pg', 'パプアニューギニア', 'ぱぷあにゅーぎにあ', 'oc', 'Papua New Guinea'], ['fj', 'フィジー', 'ふぃじー', 'oc', 'Fiji'],
  ['sb', 'ソロモン諸島', 'そろもんしょとう', 'oc', 'Solomon Is.'], ['vu', 'バヌアツ', 'ばぬあつ', 'oc', 'Vanuatu'], ['ws', 'サモア', 'さもあ', 'oc', 'Samoa'],
  ['to', 'トンガ', 'とんが', 'oc', 'Tonga'], ['tv', 'ツバル', 'つばる', 'oc', null], ['ki', 'キリバス', 'きりばす', 'oc', 'Kiribati'],
  ['nr', 'ナウル', 'なうる', 'oc', 'Nauru'], ['mh', 'マーシャル諸島', 'まーしゃるしょとう', 'oc', 'Marshall Is.'], ['pw', 'パラオ', 'ぱらお', 'oc', 'Palau'],
  ['fm', 'ミクロネシア連邦', 'みくろねしあれんぽう', 'oc', 'Micronesia'], ['ck', 'クック諸島', 'くっくしょとう', 'oc', 'Cook Is.'], ['nu', 'ニウエ', 'にうえ', 'oc', 'Niue'],
];
// ツバルは world-atlas（1:50m）に無いので、Natural Earth の 1:10m（州・県のデータ）から取る。

// 日本が国として承認していない地域の形は、となりの国に含める（日本の教科書・外務省の扱い）
// [world-atlas の名前, 含める国の ISO]
export const MERGE_INTO = [['Somaliland', 'so'], ['N. Cyprus', 'cy']];

// 中学の地理でよく出る国（以前の79か国）。「よく出る国」セットにする
export const COMMON = new Set(('jp cn kr mn in th vn ph id my sg mm kh bd pk np sa ae qa ir tr gb fr de it es pt nl be lu ch at gr se no fi dk is ie pl cz ro ru ua mc '
  + 'eg za ng ke et gh ci ma dz tn sn cm tz zm td lr us ca mx cu jm pa br ar cl pe co ve ec uy au nz pg fj').split(' '));

{
  const codes = new Set(COUNTRIES.map((c) => c[0]));
  if (COUNTRIES.length !== 197 || codes.size !== 197) throw new Error('国の数が197ではありません: ' + COUNTRIES.length + '/' + codes.size);
  if (COMMON.size !== 79 || [...COMMON].some((c) => !codes.has(c))) throw new Error('COMMON がおかしい');
  for (const c of COUNTRIES) {
    if (!AREAS.some(([k]) => k === c[3])) throw new Error('セットがない: ' + c.join(','));
    if (!/^[ぁ-んー]+$/.test(c[2])) throw new Error('よみはひらがなだけ: ' + c[1]);
  }
}
