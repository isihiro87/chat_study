# 練習問題と検索対策の確認

通常の npm run build で dist/practice を生成します。ビルド完了後に marutto-study で次のコマンドを実行します。

```sh
node scripts/practice/verify.mjs
node scripts/practice/audit-site.mjs
```

前者は練習問題の選択肢、教材へのリンク先、画像とページ内リンクを確認します。後者はサイトマップ掲載URLを対象に、専用HTML、タイトル・説明文の重複、正規URL、h1、JSON-LDの構文、noindex の有無、トップから静的リンクで到達できるかを検査します。JavaScript実行後の表示、検索エンジンによる登録、順位は別途確認が必要です。

## 参考にした学習体験

| 参考ページ | 取り入れた点 |
|---|---|
| [てらこや。](https://terakoya-otofuke.net/理科%E3%80%80一問一答/) | 単元の一覧とランダムな確認テストを使い分ける |
| [いちごドリル](https://ichigo-drill.jp/)・[ちびむすドリル](https://www.happylilac.net/p-jhs-math.html) | 学年や単元からプリントを探し、問題と解答を別々に印刷する |
| [数スタ](https://study-line.com/insubunkai-okikae/)・[教科書より詳しい高校数学](https://yorikuwa.com/m1110/2/) | つまずきやすい解法を例題、途中式、注意点に分ける |
| [無料で使える中学学習プリント](https://chugaku.manabihiroba.net/plan/plan.html) | 1週間の計画を記入し、完了状況を保存・印刷する |
| [すたぺんドリル](https://startoo.co/wp-content/uploads/2026/03/chu1-math-unit12-advanced.pdf)・[増進堂・受験研究社の一問一答教材](https://teachers.zoshindo.co.jp/materials/junior/32811.html) | 難易度ごとに範囲を絞り、複数の単元をまとめて復習する |
| [時空先生](https://jikuukan.hatenadiary.org/entry/20100417/1271493515)・[Study-X](https://www.study-x.com/) | 違う問題で反復する機能と分野別の教材一覧を用意する |

「jmqfs」は対象を特定できず、重要語句教材は比較例として増進堂・受験研究社を参照。競合の推定アクセス数は期間や対象学年が異なるため、順位の根拠には使っていません。教材本文はこのプロジェクトのデータと独自の例題・計算問題から生成しています。
