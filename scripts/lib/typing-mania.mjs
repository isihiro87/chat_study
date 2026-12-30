// Each pair is the displayed word followed by its kana input.
const readings = `station-kanji|難読駅名|駅名に「えき」を付けずに打とう。
街なかの駅|御徒町 おかちまち 馬喰町 ばくろちょう 日暮里 にっぽり 日比谷 ひびや 等々力 とどろき 自由が丘 じゆうがおか 御茶ノ水 おちゃのみず 難波 なんば 烏丸 からすま 十三 じゅうそう 天王寺 てんのうじ 三ノ宮 さんのみや
旅先で出会う駅|長万部 おしゃまんべ 倶知安 くっちゃん 占冠 しむかっぷ 音威子府 おといねっぷ 角館 かくのだて 象潟 きさかた 我孫子 あびこ 追浜 おっぱま 石動 いするぎ 膳所 ぜぜ 木次 きすき 飫肥 おび
鉄道通に挑戦|及位 のぞき 左沢 あてらざわ 撫牛子 ないじょうし 大甕 おおみか 六合 ろくごう 放出 はなてん 喜連瓜破 きれうりわり 祝園 ほうその 畝傍 うねび 特牛 こっとい 雑餉隈 ざっしょのくま 頴娃 えい
castle-kanji|日本の城|イラストと所在地から「城」まで含めた名前を打とう。
全国の名城|姫路城 ひめじじょう 大阪城 おおさかじょう 名古屋城 なごやじょう 熊本城 くまもとじょう 江戸城 えどじょう 松本城 まつもとじょう 彦根城 ひこねじょう 犬山城 いぬやまじょう 二条城 にじょうじょう 小田原城 おだわらじょう 首里城 しゅりじょう 岡崎城 おかざきじょう
天守を訪ねて|弘前城 ひろさきじょう 丸岡城 まるおかじょう 松江城 まつえじょう 丸亀城 まるがめじょう 宇和島城 うわじまじょう 高知城 こうちじょう 備中松山城 びっちゅうまつやまじょう 松山城 まつやまじょう 掛川城 かけがわじょう 福山城 ふくやまじょう 大垣城 おおがきじょう 白石城 しろいしじょう
城好きに挑戦|月山富田城 がっさんとだじょう 岩村城 いわむらじょう 小谷城 おだにじょう 岩国城 いわくにじょう 観音寺城 かんのんじじょう 竹田城 たけだじょう 犬居城 いぬいじょう 箕輪城 みのわじょう 鬼ノ城 きのじょう 苗木城 なえぎじょう 七尾城 ななおじょう 郡上八幡城 ぐじょうはちまんじょう
province-kanji|旧国名|地図の赤い地域の旧国名を「のくに」を付けずに打とう。
東の国々|陸奥 むつ 出羽 でわ 常陸 ひたち 下野 しもつけ 上野 こうずけ 下総 しもうさ 上総 かずさ 安房 あわ 武蔵 むさし 相模 さがみ 甲斐 かい 信濃 しなの
東海・北陸・近畿|伊豆 いず 駿河 するが 遠江 とおとうみ 三河 みかわ 尾張 おわり 美濃 みの 飛騨 ひだ 加賀 かが 若狭 わかさ 近江 おうみ 山城 やましろ 大和 やまと
西の国々|播磨 はりま 但馬 たじま 因幡 いなば 伯耆 ほうき 出雲 いずも 石見 いわみ 周防 すおう 長門 ながと 讃岐 さぬき 伊予 いよ 豊後 ぶんご 薩摩 さつま
fish-kanji|魚へんの漢字|魚へんの漢字を見て読みを打とう。「わからない」を押すまで答えは出ないよ。
食卓の魚|鯛 たい 鮪 まぐろ 鯵 あじ 鯖 さば 鰯 いわし 鰹 かつお 鰻 うなぎ 鰤 ぶり 鯉 こい 鮎 あゆ 鮫 さめ 鱈 たら
水辺の生き物|鮃 ひらめ 鰈 かれい 鰆 さわら 鯨 くじら 鱸 すずき 鱒 ます 鰊 にしん 鱧 はも 鯰 なまず 鰌 どじょう 鱚 きす 鰍 かじか
魚へん博士|鰰 はたはた 鯒 こち 鱓 うつぼ 鰐 わに 鯔 ぼら 鰕 えび 鯱 しゃち 鱶 ふか 鯑 かずのこ 鰓 えら 鰭 ひれ 鱗 うろこ
animal-kanji|動物の難読漢字|漢字で書かれた動物の名前を打とう。
山や森の動物|狸 たぬき 狐 きつね 兎 うさぎ 猪 いのしし 鹿 しか 狼 おおかみ 熊 くま 猿 さる 栗鼠 りす 土竜 もぐら 蝙蝠 こうもり 鼬 いたち
翼のある仲間|燕 つばめ 雀 すずめ 鳩 はと 烏 からす 鶯 うぐいす 梟 ふくろう 雉 きじ 孔雀 くじゃく 白鳥 はくちょう 駝鳥 だちょう 山雀 やまがら 啄木鳥 きつつき
動物漢字の達人|海豚 いるか 海象 せいうち 海獺 らっこ 膃肭臍 おっとせい 樹懶 なまけもの 縞馬 しまうま 穴熊 あなぐま 豪猪 やまあらし 鼯鼠 むささび 百舌鳥 もず 鸚鵡 おうむ 信天翁 あほうどり
plant-kanji|草花と樹木の漢字|花や木の名前を漢字から読み取ろう。
季節の花|桜 さくら 梅 うめ 桃 もも 菊 きく 藤 ふじ 椿 つばき 朝顔 あさがお 向日葵 ひまわり 紫陽花 あじさい 薔薇 ばら 百合 ゆり 水仙 すいせん
木の名前|杉 すぎ 檜 ひのき 欅 けやき 楓 かえで 榎 えのき 柏 かしわ 樫 かし 桐 きり 柳 やなぎ 楠 くすのき 白樺 しらかば 山茶花 さざんか
花と野草の難問|蒲公英 たんぽぽ 菫 すみれ 撫子 なでしこ 桔梗 ききょう 竜胆 りんどう 女郎花 おみなえし 木蓮 もくれん 牡丹 ぼたん 芍薬 しゃくやく 勿忘草 わすれなぐさ 彼岸花 ひがんばな 合歓木 ねむのき
produce-kanji|野菜と果物の漢字|八百屋に並ぶ食材の名前を打とう。
畑の野菜|大根 だいこん 人参 にんじん 白菜 はくさい 玉葱 たまねぎ 胡瓜 きゅうり 南瓜 かぼちゃ 牛蒡 ごぼう 蓮根 れんこん 里芋 さといも 葱 ねぎ 韮 にら 枝豆 えだまめ
くだもの|林檎 りんご 葡萄 ぶどう 蜜柑 みかん 苺 いちご 西瓜 すいか 梨 なし 柿 かき 柚子 ゆず 杏 あんず 檸檬 れもん 無花果 いちじく 枇杷 びわ
青果の難問|玉蜀黍 とうもろこし 陸蓮根 おくら 蚕豆 そらまめ 唐辛子 とうがらし 大蒜 にんにく 蒟蒻 こんにゃく 茗荷 みょうが 山葵 わさび 生姜 しょうが 石榴 ざくろ 鳳梨 ぱいなっぷる 甘夏 あまなつ
food-kanji|料理とお菓子の漢字|メニューの漢字を読んで料理名やお菓子の名前を打とう。
定番メニュー|寿司 すし 刺身 さしみ 焼肉 やきにく 天丼 てんどん 親子丼 おやこどん 唐揚げ からあげ 味噌汁 みそしる 茶碗蒸し ちゃわんむし 卵焼き たまごやき 焼き鳥 やきとり お好み焼き おこのみやき 牛丼 ぎゅうどん
麺と中華|拉麺 らーめん 焼売 しゅうまい 餃子 ぎょうざ 炒飯 ちゃーはん 雲呑 わんたん 担々麺 たんたんめん 冷やし中華 ひやしちゅうか 麻婆豆腐 まーぼーどうふ 素麺 そうめん 饂飩 うどん 蕎麦 そば 春巻き はるまき
甘味処の難問|羊羹 ようかん 最中 もなか 外郎 ういろう 善哉 ぜんざい 心太 ところてん 団子 だんご 金平糖 こんぺいとう 落雁 らくがん 饅頭 まんじゅう 大福 だいふく 求肥 ぎゅうひ 安倍川餅 あべかわもち
country-kanji|世界の国名漢字|漢字で表した国名をカタカナの読みで打とう。昔の表記も登場するよ。
おなじみの国名|亜米利加 あめりか 英吉利 いぎりす 仏蘭西 ふらんす 独逸 どいつ 伊太利亜 いたりあ 印度 いんど 加奈陀 かなだ 濠太剌利 おーすとらりあ 露西亜 ろしあ 西班牙 すぺいん 阿蘭陀 おらんだ 泰 たい
ヨーロッパの当て字|葡萄牙 ぽるとがる 白耳義 べるぎー 瑞西 すいす 瑞典 すうぇーでん 諾威 のるうぇー 芬蘭 ふぃんらんど 丁抹 でんまーく 希臘 ぎりしゃ 墺太利 おーすとりあ 波蘭 ぽーらんど 愛蘭 あいるらんど 洪牙利 はんがりー
世界の難読表記|伯剌西爾 ぶらじる 墨西哥 めきしこ 秘露 ぺるー 智利 ちり 亜爾然丁 あるぜんちん 古巴 きゅーば 埃及 えじぷと 土耳古 とるこ 越南 べとなむ 比律賓 ふぃりぴん 新西蘭 にゅーじーらんど 尼泊爾 ねぱーる
body-kanji|からだの漢字|体の部位を漢字でどこまで読めるかな？
顔と頭|頭 あたま 額 ひたい 頬骨 ほおぼね 顎 あご 唇 くちびる 舌 した 眉 まゆ 瞼 まぶた 睫毛 まつげ 鼻 はな 耳 みみ 瞳 ひとみ
手足と胴体|肩 かた 腕 うで 肘 ひじ 手首 てくび 親指 おやゆび 小指 こゆび 爪 つめ 膝 ひざ 足首 あしくび 背中 せなか 腰 こし 脇 わき
からだの難読語|踵 かかと 踝 くるぶし 脛 すね 鳩尾 みぞおち 項 うなじ 掌 てのひら 臍 へそ 拳 こぶし 喉 のど 鎖骨 さこつ 肩甲骨 けんこうこつ 膵臓 すいぞう
idiom-kanji|四字熟語|四文字の熟語を最後まで正しく読もう。
よく使う四字熟語|一石二鳥 いっせきにちょう 一期一会 いちごいちえ 一生懸命 いっしょうけんめい 十人十色 じゅうにんといろ 一心同体 いっしんどうたい 自業自得 じごうじとく 起承転結 きしょうてんけつ 無我夢中 むがむちゅう 喜怒哀楽 きどあいらく 以心伝心 いしんでんしん 三日坊主 みっかぼうず 弱肉強食 じゃくにくきょうしょく
読み慣れたい熟語|温故知新 おんこちしん 臨機応変 りんきおうへん 異口同音 いくどうおん 試行錯誤 しこうさくご 本末転倒 ほんまつてんとう 半信半疑 はんしんはんぎ 取捨選択 しゅしゃせんたく 優柔不断 ゆうじゅうふだん 前代未聞 ぜんだいみもん 単刀直入 たんとうちょくにゅう 暗中模索 あんちゅうもさく 意気投合 いきとうごう
熟語の難関|魑魅魍魎 ちみもうりょう 百花繚乱 ひゃっかりょうらん 切磋琢磨 せっさたくま 疑心暗鬼 ぎしんあんき 画竜点睛 がりょうてんせい 臥薪嘗胆 がしんしょうたん 電光石火 でんこうせっか 森羅万象 しんらばんしょう 叱咤激励 しったげきれい 紆余曲折 うよきょくせつ 呉越同舟 ごえつどうしゅ 天衣無縫 てんいむほう
constellations|星座の名前|星図を見て「ざ」まで含めた日本語名を打とう。
黄道十二星座|Aries おひつじざ Taurus おうしざ Gemini ふたござ Cancer かにざ Leo ししざ Virgo おとめざ Libra てんびんざ Scorpius さそりざ Sagittarius いてざ Capricornus やぎざ Aquarius みずがめざ Pisces うおざ
夜空の目印|Orion おりおんざ Cygnus はくちょうざ Lyra ことざ Aquila わしざ Ursa_Major おおぐまざ Ursa_Minor こぐまざ Cassiopeia かしおぺやざ Andromeda あんどろめだざ Pegasus ぺがすすざ Canis_Major おおいぬざ Canis_Minor こいぬざ Crux みなみじゅうじざ
星空の難問|Delphinus いるかざ Draco りゅうざ Corvus からすざ Lepus うさぎざ Hydra うみへびざ Grus つるざ Pavo くじゃくざ Phoenix ほうおうざ Vulpecula こぎつねざ Lacerta とかげざ Tucana きょしちょうざ Camelopardalis きりんざ
minerals|鉱物と宝石の和名|標本のイラストから和名を打とう。ダイヤモンドは「こんごうせき」と入力。
身近な石|水晶 すいしょう 石英 せきえい 雲母 うんも 長石 ちょうせき 硫黄 いおう 石墨 せきぼく 黄鉄鉱 おうてっこう 磁鉄鉱 じてっこう 赤鉄鉱 せきてっこう 石膏 せっこう 岩塩 がんえん 方解石 ほうかいせき
宝石の和名|金剛石 こんごうせき 紅玉 こうぎょく 蒼玉 そうぎょく 翠玉 すいぎょく 黄玉 おうぎょく 翡翠 ひすい 瑠璃 るり 琥珀 こはく 真珠 しんじゅ 紫水晶 むらさきすいしょう 孔雀石 くじゃくせき 月長石 げっちょうせき
鉱物図鑑の奥へ|蛍石 ほたるいし 輝石 きせき 角閃石 かくせんせき 橄欖石 かんらんせき 鋼玉 こうぎょく 電気石 でんきせき 石榴石 ざくろいし 方鉛鉱 ほうえんこう 黄銅鉱 おうどうこう 辰砂 しんしゃ 重晶石 じゅうしょうせき 燐灰石 りんかいせき`;
const railways = `yamanote|山手線|外回り|内回り|東京 とうきょう 有楽町 ゆうらくちょう 新橋 しんばし 浜松町 はままつちょう 田町 たまち 高輪ゲートウェイ たかなわげーとうぇい 品川 しながわ 大崎 おおさき 五反田 ごたんだ 目黒 めぐろ 恵比寿 えびす 渋谷 しぶや 原宿 はらじゅく 代々木 よよぎ 新宿 しんじゅく 新大久保 しんおおくぼ 高田馬場 たかだのばば 目白 めじろ 池袋 いけぶくろ 大塚 おおつか 巣鴨 すがも 駒込 こまごめ 田端 たばた 西日暮里 にしにっぽり 日暮里 にっぽり 鶯谷 うぐいすだに 上野 うえの 御徒町 おかちまち 秋葉原 あきはばら 神田 かんだ
meijo|名城線|右回り|左回り|金山 かなやま 東別院 ひがしべついん 上前津 かみまえづ 矢場町 やばちょう 栄 さかえ 久屋大通 ひさやおおどおり 名古屋城 なごやじょう 名城公園 めいじょうこうえん 黒川 くろかわ 志賀本通 しがほんどおり 平安通 へいあんどおり 大曽根 おおぞね ナゴヤドーム前矢田 なごやどーむまえやだ 砂田橋 すなだばし 茶屋ヶ坂 ちゃやがさか 自由ヶ丘 じゆうがおか 本山 もとやま 名古屋大学 なごやだいがく 八事日赤 やごとにっせき 八事 やごと 総合リハビリセンター そうごうりはびりせんたー 瑞穂運動場東 みずほうんどうじょうひがし 新瑞橋 あらたまばし 妙音通 みょうおんどおり 堀田 ほりた 熱田神宮伝馬町 あつたじんぐうてんまちょう 熱田神宮西 あつたじんぐうにし 西高蔵 にしたかくら
osaka-loop|大阪環状線|外回り|内回り|大阪 おおさか 天満 てんま 桜ノ宮 さくらのみや 京橋 きょうばし 大阪城公園 おおさかじょうこうえん 森ノ宮 もりのみや 玉造 たまつくり 鶴橋 つるはし 桃谷 ももだに 寺田町 てらだちょう 天王寺 てんのうじ 新今宮 しんいまみや 今宮 いまみや 芦原橋 あしはらばし 大正 たいしょう 弁天町 べんてんちょう 西九条 にしくじょう 野田 のだ 福島 ふくしま
tokaido-shinkansen|東海道新幹線|下り|上り|東京 とうきょう 品川 しながわ 新横浜 しんよこはま 小田原 おだわら 熱海 あたみ 三島 みしま 新富士 しんふじ 静岡 しずおか 掛川 かけがわ 浜松 はままつ 豊橋 とよはし 三河安城 みかわあんじょう 名古屋 なごや 岐阜羽島 ぎふはしま 米原 まいばら 京都 きょうと 新大阪 しんおおさか
sanyo-shinkansen|山陽新幹線|下り|上り|新大阪 しんおおさか 新神戸 しんこうべ 西明石 にしあかし 姫路 ひめじ 相生 あいおい 岡山 おかやま 新倉敷 しんくらしき 福山 ふくやま 新尾道 しんおのみち 三原 みはら 東広島 ひがしひろしま 広島 ひろしま 新岩国 しんいわくに 徳山 とくやま 新山口 しんやまぐち 厚狭 あさ 新下関 しんしものせき 小倉 こくら 博多 はかた
kyushu-shinkansen|九州新幹線|下り|上り|博多 はかた 新鳥栖 しんとす 久留米 くるめ 筑後船小屋 ちくごふなごや 新大牟田 しんおおむた 新玉名 しんたまな 熊本 くまもと 新八代 しんやつしろ 新水俣 しんみなまた 出水 いずみ 川内 せんだい 鹿児島中央 かごしまちゅうおう`;
const generals = `tokugawa|徳川将軍|徳川|家康 いえやす 秀忠 ひでただ 家光 いえみつ 家綱 いえつな 綱吉 つなよし 家宣 いえのぶ 家継 いえつぐ 吉宗 よしむね 家重 いえしげ 家治 いえはる 家斉 いえなり 家慶 いえよし 家定 いえさだ 家茂 いえもち 慶喜 よしのぶ
ashikaga|足利将軍|足利|尊氏 たかうじ 義詮 よしあきら 義満 よしみつ 義持 よしもち 義量 よしかず 義教 よしのり 義勝 よしかつ 義政 よしまさ 義尚 よしひさ 義稙 よしたね 義澄 よしずみ 義晴 よしはる 義輝 よしてる 義栄 よしひで 義昭 よしあき`;
// 国土地理院「日本の標高の高い山ランキング」掲載順。等高の山は都道府県で区別する。
const mountains = `富士山 ふじさん 3776
北岳 きただけ 3193
奥穂高岳 おくほたかだけ 3190 長野・岐阜
間ノ岳 あいのだけ 3190 山梨・静岡
槍ヶ岳 やりがたけ 3180
東岳 ひがしだけ 3141
赤石岳 あかいしだけ 3121
涸沢岳 からさわだけ 3110
北穂高岳 きたほたかだけ 3106
前穂高岳 まえほたかだけ 3090
中岳 なかだけ 3084 長野・岐阜
中岳 なかだけ 3084 静岡
前岳 まえだけ 3068
御嶽山 おんたけさん 3067
西農鳥岳 にしのうとりだけ 3051
塩見岳 しおみだけ 3047
南岳 みなみだけ 3033 長野・岐阜
仙丈ヶ岳 せんじょうがたけ 3033 山梨・長野
乗鞍岳 のりくらだけ 3026 長野・岐阜
農鳥岳 のうとりだけ 3026 山梨・静岡`;

function pairs(line) {
  const words = line.split(' ');
  if (words.length % 2) throw Error('Missing kana: ' + line);
  return Array.from({ length: words.length / 2 }, (_, i) => ({
    ask: words[2*i].replaceAll('_',' '), ans: words[2*i+1],
  }));
}

export const maniaGames = {};
function add(slug, title, icon, lead, items, sets, kind, source = '') {
  const ordered = kind !== 'reading';
  const seen = new Set();
  for (const item of items) {
    item.id = slug + '-' + item.ask;
    if (!item.term) item.term = item.ans;
    if (!/^[ぁ-ゖー]+$/.test(item.ans) || seen.has(item.id)) throw Error(item.id);
    seen.add(item.id);
  }
  for(const set of sets) {
    if (!set.full && (set.items.length < 10 || set.items.length > 20)) throw Error(slug + set.name);
  }
  const data = {subject:slug, title, mode:'kana', mania:kind, ordered, listSuffix:'の一覧', items, sets};
  if (slug === 'fish-kanji') data.recallOnly = true;
  maniaGames[slug] = {title, icon:'mania-'+icon, lead, data, source};
}
const castlePrefectures = '兵庫県 大阪府 愛知県 熊本県 東京都 長野県 滋賀県 愛知県 京都府 神奈川県 沖縄県 愛知県 青森県 福井県 島根県 香川県 愛媛県 高知県 岡山県 愛媛県 静岡県 広島県 岐阜県 宮城県 島根県 岐阜県 滋賀県 山口県 滋賀県 兵庫県 静岡県 群馬県 岡山県 岐阜県 石川県 岐阜県'.split(' ');
const pictureQuestions = {
  'castle-kanji': i => castlePrefectures[i]+'のこの城は？',
  'province-kanji': () => '赤い地域の旧国名は？',
  constellations: () => 'この星座は？',
  minerals: () => 'この標本の和名は？',
};
const lines = readings.split('\n');
for(let start=0;start<lines.length;start+=4){
  const [slug,title,lead]=lines[start].split('|');
  const items=[], sets=[];
  for(const line of lines.slice(start+1,start+4)){
    const [name,raw]=line.split('|');
    const ids=pairs(raw).map(x=>items.push(x)-1);
    sets.push({id:'unit-'+(sets.length+1),name,items:ids});
  }
  sets.push({id:'all',name:'全問ミックス',items:items.map((_,i)=>i),full:true});
  const icon = [0,2,3,4,5,6,7,8,9,10,11,22,23][start/4];
  add(slug,title,icon,lead,items,sets,'reading');
  if (pictureQuestions[slug]) {
    const game=maniaGames[slug];
    game.data.atlas=true;
    // Keep the original IDs so existing progress still applies.
    for (const [i,item] of items.entries()) {
      item.art=slug+'-'+i;
      item.term=slug==='constellations' ? item.ans.slice(0,-1)+'座' : item.ask;
      item.ask=pictureQuestions[slug](i);
    }
  }
}
for(const [n,line] of railways.split('\n').entries()){
  const [slug,title,forward,reverse,raw]=line.split('|');
  const stations=pairs(raw);
  const loop=n<3;
  const sets=[];
  for(const [d,direction] of [forward,reverse].entries()){
    const order=stations.map((_,i)=>i);
    if(d) order.reverse();
    if(loop && d) order.unshift(order.pop());
    const segment=(ids,tag,full=false)=>{
      const from=stations[ids[0]].ask, to=stations[ids.at(-1)].ask;
      sets.push({id:(d?'reverse':'forward')+tag,name:direction+(full?'・一周':tag==='-a'?'・前半':tag==='-b'?'・後半':''),items:ids,
        meta:from+' → '+(full?stations[ids[1]].ask+'方面':to)+'・'+ids.length+'駅',full});
    };
    if(loop && order.length>20){
      const mid=order.length/2;
      segment(order.slice(0,mid),'-a');
      segment(order.slice(mid),'-b');
    }
    segment(order,'',loop);
  }
  const lead=(loop?stations[0].ask+'駅から一周。':'各駅に停まる順番で練習。')+'「駅」を付けずに打とう。';
  add(slug,title,n<3?12+n:13+n,lead,stations,sets,loop?'loop':'rail');
}
for(const [n,line] of generals.split('\n').entries()){
  const [slug,title,family,raw]=line.split('|');
  const items=pairs(raw).map(({ask,ans},i)=>({ask:'第'+(i+1)+'代　'+family+'〇〇',term:ask,ans}));
  const order=items.map((_,i)=>i);
  add(slug,title,19+n,family+'を省いて、将軍の名前だけを打とう。',items,[
    {id:'forward',name:'初代から',items:order},{id:'reverse',name:'最後の将軍から',items:order.slice().reverse()}
  ],'general');
}
const peaks=mountains.split('\n').map(row=>row.split(' '));
const items=peaks.map(([term,ans,height,area])=>{
  const rank=1+peaks.findIndex(r=>r[2]===height);
  return {term,ans,ask:'第'+rank+'位　'+height+'m'+(area?'（'+area+'）':'')};
});
const order=items.map((_,i)=>i);
add('high-mountains','日本の高い山',15,'標高の高い順に山名を打とう。同じ高さの山は都道府県で区別し、東岳は「ひがしだけ」と読みます。',items,[
  {id:'first',name:'上位10山',meta:'富士山から前穂高岳',items:order.slice(0,10)},
  {id:'second',name:'後半10山',meta:'中岳から農鳥岳',items:order.slice(10)},
  {id:'all',name:'高い順に全20山',meta:'富士山から農鳥岳',items:order,full:true}
],'peak','https://web1.gsi.go.jp/common/000218164.pdf#page=6');
