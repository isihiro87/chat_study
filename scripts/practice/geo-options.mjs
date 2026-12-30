import { PREFS } from '../lib/prefectures.mjs';

// 市名は「市」を除いた表記。東京は区、北海道は道内の実在市のみ。
// 県名と所在地が異なるときは県名＋市を別に追加（栃木市・山梨市・沖縄市は実在）。
const local = {
北海道:'函館 旭川 小樽',青森:'弘前 八戸 十和田',岩手:'花巻 一関 奥州',宮城:'石巻 大崎 気仙沼',
秋田:'横手 大仙 能代',山形:'米沢 鶴岡 酒田',福島:'郡山 いわき 会津若松',
茨城:'つくば 日立 土浦',栃木:'小山 足利 日光',群馬:'高崎 太田 桐生',埼玉:'川越 川口 所沢',
千葉:'船橋 柏 松戸',東京:'千代田 渋谷 港',神奈川:'川崎 相模原 鎌倉',
新潟:'長岡 上越 三条',富山:'高岡 魚津 射水',石川:'小松 七尾 加賀',福井:'敦賀 越前 鯖江',
山梨:'富士吉田 甲斐 笛吹',長野:'松本 上田 諏訪',岐阜:'大垣 高山 多治見',静岡:'浜松 沼津 富士',
愛知:'豊田 豊橋 岡崎',三重:'四日市 伊勢 松阪',滋賀:'彦根 草津 長浜',京都:'宇治 舞鶴 福知山',
大阪:'堺 吹田 東大阪',兵庫:'姫路 西宮 尼崎',奈良:'橿原 生駒 大和郡山',和歌山:'田辺 海南 橋本',
鳥取:'米子 倉吉 境港',島根:'出雲 浜田 益田',岡山:'倉敷 津山 総社',広島:'福山 呉 東広島',山口:'下関 宇部 岩国',
徳島:'鳴門 阿南 吉野川',香川:'丸亀 坂出 観音寺',愛媛:'今治 新居浜 西条',高知:'南国 四万十 宿毛',
福岡:'北九州 久留米 大牟田',佐賀:'唐津 鳥栖 伊万里',長崎:'佐世保 諫早 大村',熊本:'八代 天草 玉名',
大分:'別府 中津 日田',宮崎:'都城 延岡 日南',鹿児島:'霧島 鹿屋 薩摩川内',沖縄:'浦添 宜野湾 名護'
};
// 地図の選択肢では、実在する同一都道府県の市だけを補う。
export function mapCities(pref) {
 if (pref==='東京都') return ['八王子市','町田市','武蔵野市','三鷹市'];
 const stem=pref==='北海道'?pref:pref.slice(0,-1);
 return [PREFS.find(p=>p[0]===pref)[2], ...local[stem].split(' ').map(v=>v+'市')];
}
export function seatQuiz(pref) {
 const [name,,city]=PREFS.find(p=>p[0]===pref)
 const tokyo=name==='東京都'
 const stem=name==='北海道'?name:name.slice(0,-1)
 const answer=tokyo?'新宿区':city
 const question=tokyo?'東京都庁のある区は？':name+'の'+name.at(-1)+'庁所在地は？'
 const trap=name.endsWith('県') && stem+'市'!==city
 const choices=local[stem].split(' ').map(v=>v+(tokyo?'区':'市'))
 if(trap)choices.unshift(stem+'市')
 const note=trap && !['栃木','沖縄','山梨'].includes(stem) ? stem+'市という市は現在ありません。' : ''
 return {question,answer,wrong:choices.slice(0,3),note}
}

// 同国内の主な都市。首都の別名や行政機能が分散している都市は候補にしない。
const cities={
 jp:'大阪',cn:'上海',kr:'釜山',kp:'開城',mn:'エルデネト',ph:'セブ',vn:'ホーチミン',la:'ルアンパバーン',kh:'シェムリアップ',th:'チェンマイ',mm:'ヤンゴン',my:'ジョージタウン',bn:'クアラブライト',id:'スラバヤ',tl:'バウカウ',
 in:'ムンバイ',pk:'カラチ',bd:'チッタゴン',lk:'キャンディ',np:'ポカラ',bt:'パロ',mv:'アッドゥ',af:'カンダハル',kz:'アルマトイ',uz:'サマルカンド',tm:'トルクメナバート',kg:'オシ',tj:'ホジェンド',
 tr:'イスタンブール',ir:'イスファハン',iq:'バスラ',sy:'アレッポ',lb:'シドン',il:'ハイファ',jo:'アカバ',sa:'メッカ',ye:'タイズ',om:'サラーラ',ae:'ドバイ',qa:'アルワクラ',bh:'ムハッラク',kw:'アハマディ',ge:'バトゥミ',am:'ギュムリ',az:'ギャンジャ',
 gb:'マンチェスター',ie:'コーク',fr:'マルセイユ',be:'アントワープ',nl:'ロッテルダム',lu:'エシュ・シュル・アルゼット',de:'ミュンヘン',ch:'チューリヒ',at:'ザルツブルク',li:'シャーン',is:'アークレイリ',no:'ベルゲン',se:'ヨーテボリ',fi:'トゥルク',dk:'オーフス',ee:'タルトゥ',lv:'ダウガフピルス',lt:'カウナス',
 es:'バルセロナ',pt:'ポルト',ad:'エスカルデス・エンゴルダニ',it:'ミラノ',sm:'セラヴァッレ',mt:'イムディーナ',gr:'テッサロニキ',cy:'リマソール',al:'ドゥラス',mk:'ビトラ',me:'ブドヴァ',rs:'ノヴィサド',ba:'モスタル',hr:'ドゥブロヴニク',si:'マリボル',xk:'プリズレン',bg:'プロブディフ',ro:'クルジュナポカ',md:'バルツィ',ua:'オデーサ',by:'ゴメリ',pl:'クラクフ',cz:'ブルノ',sk:'コシツェ',hu:'デブレツェン',ru:'サンクトペテルブルク',
 eg:'アレクサンドリア',ly:'ベンガジ',tn:'スファックス',dz:'オラン',ma:'カサブランカ',sd:'オムドゥルマン',mr:'ヌアディブ',ml:'トンブクトゥ',ne:'ザンデール',td:'ムンドゥ',sn:'サンルイ',gm:'セレクンダ',gw:'バファタ',gn:'カンカン',sl:'ボー',lr:'ブキャナン',ci:'ブアケ',bf:'ボボディウラッソ',gh:'クマシ',tg:'カラ',bj:'パラクー',ng:'ラゴス',cv:'ミンデロ',
 cm:'ドゥアラ',cf:'ベルベラティ',gq:'マラボ',ga:'ポールジャンティ',cg:'ポワントノワール',cd:'ルブンバシ',st:'サントアントニオ',ao:'ベンゲラ',ss:'ワウ',et:'ゴンダール',er:'マッサワ',dj:'アリサビエ',so:'キスマヨ',ke:'モンバサ',ug:'エンテベ',rw:'フイエ',bi:'ブジュンブラ',tz:'アルーシャ',mz:'ベイラ',mw:'ブランタイヤ',zm:'リビングストン',zw:'ブラワヨ',bw:'フランシスタウン',na:'ウォルビスベイ',za:'ヨハネスブルク',ls:'レリベ',sz:'マンジニ',mg:'トゥアマシナ',km:'ムツァムドゥ',mu:'キュールピップ',
 ca:'トロント',us:'ニューヨーク',mx:'グアダラハラ',gt:'ケツァルテナンゴ',bz:'ベリーズシティ',sv:'サンタアナ',hn:'サンペドロスラ',ni:'グラナダ',cr:'リモン',pa:'コロン',cu:'サンティアゴ・デ・クーバ',jm:'モンテゴベイ',ht:'カパイシアン',do:'サンティアゴ・デ・ロス・カバリェロス',bs:'フリーポート',tt:'サンフェルナンド',bb:'スペイツタウン',ag:'イングリッシュハーバー',dm:'ポーツマス',lc:'スーフリエール',vc:'ジョージタウン',gd:'グレンビル',kn:'チャールズタウン',
 co:'メデジン',ve:'マラカイボ',gy:'リンデン',sr:'ニューアムステルダム',ec:'グアヤキル',pe:'クスコ',bo:'サンタクルス',br:'リオデジャネイロ',py:'シウダデルエステ',uy:'プンタデルエステ',ar:'コルドバ',cl:'ビニャデルマル',
 au:'シドニー',nz:'オークランド',pg:'ラエ',fj:'ナンディ',sb:'ギゾ',vu:'ルーガンビル',ws:'サレロロガ',to:'ネイアフ',nr:'デニゴムドゥ',mh:'イバイ',pw:'コロール',fm:'ウェノ'
}
const neighbors={
 jp:'cn kr',cn:'jp kr',kr:'jp kp',kp:'kr cn',mn:'cn ru',ph:'id th',vn:'th kh',th:'vn mm',sg:'my id th',my:'sg id',id:'my ph',
 in:'pk bd',pk:'in af',lk:'in np',kz:'uz kg',tr:'ir gr',sa:'ae qa',ae:'qa sa',ir:'iq af',il:'jo eg',
 gb:'fr ie',fr:'de gb',it:'fr es',de:'at fr',nl:'be de',ch:'at de',es:'pt it',mc:'fr it es',va:'it sm fr',ru:'ua by',
 eg:'ly sd',za:'bw na',ng:'gh cm',ma:'dz tn',ke:'tz ug',
 us:'ca mx',ca:'us mx',mx:'us gt',br:'ar pe',ar:'cl uy',pe:'bo ec',cl:'ar pe',au:'nz fj',nz:'au fj'
}
export function capitalWrong(item,pool){
 const byCode=new Map(pool.map(o=>[o.code,o]))
 const candidates=(neighbors[item.code]||'').split(' ').filter(Boolean).map(k=>byCode.get(k).term)
 const near=pool.filter(o=>o.group===item.group && o!==item)
 const index=pool.indexOf(item)
 near.sort((a,b)=>Math.abs(pool.indexOf(a)-index)-Math.abs(pool.indexOf(b)-index))
 return [...new Set([cities[item.code],...candidates,...near.map(o=>o.term)].filter(v=>v && v!==item.term))].slice(0,3)
}
