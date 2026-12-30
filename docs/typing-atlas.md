# 地図・図鑑タイピング

出題データは scripts/lib/typing-atlas.json、公開用の画像は public/typing/atlas/ 配下です。通常の更新はリポジトリ直下で次を実行します。

```sh
node scripts/generate-typing-drills.mjs
node scripts/verify-typing-atlas.mjs
```

各ゲームの group が練習範囲です。通常単元は10〜20問とし、20問を超える範囲は分割します。単元が複数あるときはミックスで全範囲を遊べます。陸と空の6ジャンルと魚は levels を有効にし、知名度と見分けやすさを基準に5段階、各12問に分けます。旧4問単元の記録と混ぜないように単元IDは level-1〜5 とし、問題ごとの進捗に使う語名は維持します。地図は mapFile、イラストは art に拡張子を除いたファイル名を指定します。名称を変えた場合や周辺の地名を追加した場合は、関連する地図も再生成します。

## 資料

- 岡崎市は [Geolonia 住所データ](https://github.com/geolonia/japanese-addresses)（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）の町域代表点と[日本郵便の郵便番号データ](https://www.post.japanpost.jp/service/search/zipcode/download/utf-zip.html)を町名で対応付けて加工。丁目ごとの座標は平均し、座標がない町は除外。上六名と竜美大入町は町域の内点に補正。令和2年国勢調査の小地域を町ごとにまとめ、対応しない康生通南と真伝吉祥は点のみ表示します。
- 日本の市は [localgovjp](https://github.com/code4fukui/localgovjp) の自治体庁舎の位置と読みを使用。
- 世界の都市は既存の首都教材に [Natural Earth](https://www.naturalearthdata.com/) の populated places の位置を対応付け、異なる地点を補正。有名都市と名所は個別に代表点を追加。境界は学習用に簡略化しています。
- 生物と建築のイラストはこのゲーム用に画像生成し、各問題の画像を WebP で保存。細部や復元色には推定を含みます。

## 地図の再描画

下記の GeoJSON をローカルの tmp/ に置いて node scripts/render-atlas.cjs を実行。新規分だけなら --missing を追加します。sharp、Playwright、Edge、日本語フォントが必要です。Playwright のインストール先は環境変数 ATLAS_PLAYWRIGHT でも指定できます。

- [atlas-world.json](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson)
- [atlas-pref.json](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_1_states_provinces.geojson)
- [国土数値情報 行政区域](https://nlftp.mlit.go.jp/ksj/gml/data/N03/N03-2024/N03-20240101_GML.zip) と [令和2年国勢調査 岡崎市](https://www.e-stat.go.jp/gis/statmap-search/data?dlserveyId=A002005212020&code=23202&coordSys=1&format=shape&downloadType=5) を tmp/ に展開し、mapshaper で加工します。市と町だけ更新する場合は --boundaries を指定します。

```powershell
mapshaper tmp/r2ka23202.shp encoding=shiftjis -each 'areaName=S_NAME.split(/字/)[0].split(/[一二三四五六七八九十０-９0-9]+丁目$/)[0]' -dissolve areaName -simplify 25% keep-shapes -o force tmp/atlas-towns.json format=geojson precision=0.00001
mapshaper tmp/N03-20240101.shp -each 'areaName=N03_001+N03_004' -dissolve areaName -simplify 1% keep-shapes -o tmp/atlas-municipal.json format=geojson precision=0.0001
```

## 「その他」のゲーム

scripts/lib/typing-mania.mjs に問題・駅順と出題範囲を定義します。ゲームの追加時は scripts/lib/typing-catalog.mjs の表示グループも更新し、通常の再生成と node scripts/verify-typing-mania.mjs を実行してください。通常の単元は10〜20問、全問ミックスと一周は別枠です。

- 環状線は出発駅を固定し、逆回りでは2駅目以降を反転します。新幹線は両端を含めて逆順にします。[JR東日本の山手線案内](https://media.jreast.co.jp/articles/1214)、[名古屋市交通局の路線図](https://kotsu.city.nagoya.jp/rp/Jassets/pdf/subway/rosenzu/subwaymap.pdf)、[JR西日本の近畿エリア路線図](https://www.jr-odekake.net/station/pdf/ubn.pdf)を参照。
- 山は[国土地理院の標高表](https://web1.gsi.go.jp/common/000218164.pdf#page=6)の掲載値を用い、同じ標高は都道府県で区別します。星座は[国立天文台の一覧](https://www.nao.ac.jp/new-info/constellation.html)に沿った日本語名を使います。
- 魚へんの漢字は recallOnly を有効にします。手動で答えを見るまで、時間経過や連続ミスで読みを表示しません。

## ローカル専用の岡崎市

岡崎市の町名ページと地図は local-typing/ に置きます。生成時に公開一覧・メニュー・サイトマップから除外します。npm run preview のローカルホストから /typing/top/ の地理欄または /typing/okazaki/ を開くと確認できます。公開用の dist には含めません。

## 星図・旧国地図

公開済みWebPの再生成には node scripts/render-typing-charts.mjs を使います。原資料を次のファイル名で保存してください。

- tmp/ex-starline と tmp/ex-stars は [D3-Celestial](https://github.com/ofrohn/d3-celestial) の data/constellations.lines.json と data/stars.6.json。tmp/ex-stlic は同リポジトリの LICENSE。
- tmp/ex-kmap は [Ash Crow の旧国図](https://commons.wikimedia.org/wiki/File:Provinces_of_Japan.svg) の元 SVG。着色・トリミングした各図にも [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) を適用します。原図の版が変わる場合は塗り分けの位置を再確認してください。
- 城と鉱物の画像は [生成時の指示](typing-art-prompts.md) を参照してください。
