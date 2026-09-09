# プロジェクトメモリ

## ⚠️ 最重要: 「era フォルダ」は公式LINEサービスとは別物（混同禁止）

**`src/data/subjects/{subject}/eras/**` および、そこから生成される `src/data/generated/topic-registry.generated.ts`（`eraMetas` / `topicMetas`）は、Web版フル学習サイト（`www.chatstudy.jp`）専用のデータ・単元体系です。公式LINEサービスとは「別物・別タキソノミー」です。**

- **公式LINE（毎日配信 / 追加で解く / 苦手復習 / LIFF じっくり学ぶ / 範囲設定の出題）の source of truth は `data/content/{subject}/{folder}/*.json`** のみ。ここから `sync-questions-from-content.ts`（→ Firestore `questions`）と `generate-line-study-content.ts`（→ `line-study-*.generated.ts`）に派生する。
- `src/data/subjects/.../eras/` と `data/content/.../` は**単元名・粒度が一致しない**（例: 江戸時代は eras 側が細分化＝「三都の繁栄/五街道と水運/元禄文化…」、content 側は粗い別名）。**eras 側を参照・編集しても公式LINE には一切反映されない。**
- 公式LINE の単元（testScope / questions.topic）を扱うときは **必ず `data/content/` 系**を見る。`topic-registry` / `eras` は見ない。
- ✅ 解消済み（2026-06-08）: 旧 範囲設定 LIFF (`LiffTestRangePage.tsx`) は `topic-registry`（eras 由来）を単元候補に使い、選べる単元が公式LINE の `questions` と食い違っていた。現在は LIFF を廃止し**通常ブラウザページ `src/pages/TestRangePage.tsx`（ルート `/scope`）**へ置き換え、単元候補は **`data/content` 由来の `src/data/generated/line-scope-index.generated.ts`** から取得するようにした（`scripts/generate-line-scope-index.ts` で生成）。これで testScope.topics が Firestore `questions.topic` と一致し配信に反映される。
- ✅ 追加（2026-06-16）: 範囲設定の主動線を**LINEトーク内 Quick Reply 逐次選択フロー**にした（外部ブラウザ・OAuth 不要・全 reply で配信枠ゼロ）。「範囲設定」ボタン（リッチメニュー / オンボ完了flex / 回答後ナッジ / 設定サポートflex）は postback `type=scope_start` を発火し、`functions/src/lineWebhook.ts` の `handleScopeStart/Pick/Commit` が**時代（大単元）を数タップで選ばせる**（各時代に習得時期の目安＋代表用語を表示）。選択状態は postback data に往復させ Firestore を読まない（read 規律）。確定時のみ era→topic.name 展開して `testScope` を merge write し、`testScope.lastSource='line_inline'` を付ける（`onTestScopeSaved`/`onTestScopeFirstSet` はこのフラグで push をスキップ＝二重送信防止）。時代メタは `scripts/generate-line-scope-index.ts` が **`functions/src/generated/line-scope-eras.generated.ts`** に生成（純粋ロジックは `functions/src/lineScopeFlow.ts`）。「🔧詳しく設定」チップは `/scope?eras=...` を開き、`TestRangePage` が選択済み時代を初期チェックする。英語（時代1個）/対応外学年は `/scope` へフォールバック。**単元/フォルダを追加・編集したら `generate-line-scope-index.ts` を再実行**して両 generated を更新する。

> 今後 Claude Code / Codex が「公式LINEの単元」を `src/data/subjects/.../eras/` や `topic-registry` で探して混乱しないこと。公式LINEは `data/content/` が正。

## ⚠️ 公式LINE Bot は2つある（混同禁止）

**LINE の公式アカウントは2つあり、性質・料金・AI の能力がまったく違う。片方の前提でコードを書くと事故る。**

| | **チャットでスタディ（一問一答）** `@824cebif` | **つづもん** `@215uijik` |
|---|---|---|
| 規模・料金 | 約3,000フォロワー・**完全無料**（稼働中） | 新規・**月額1,280円のサブスク** |
| webhook / クライアント | `lineWebhook` / `getLineClient()` | `tsudumonWebhook` / `getTsudumonLineClient()` |
| AI | `gemini-3.1-flash-lite` 固定・1日40回・**履歴20ターン＋全会話アーカイブ**（2026-08-06〜）・予算ゲートあり | 用途別モデル階層・**月次コスト予算制（1人 月300〜400円）**・全会話を永続記憶（🚧未実装） |
| ブロック判定 | `blocked` | `tsudumonBlockedAt`（**分離必須**） |

**必ず守る3点**:
1. **replyToken はチャネル固有**。Bot をまたいでクライアントを共有すると `400 Invalid reply token`。つづもん系ハンドラは `client` を引数で受ける。
2. **`users/{uid}` は両Botで共有**（同一プロバイダーで uid 一致）。これは意図した挙動。ただし Bot 固有の状態は**Bot別フィールド**へ（`blocked` / `onboardingState` に書かない）。
3. **一問一答（3,000人・無料）のロジック・分岐・文言は無改修が原則。** つづもんの都合で触らない。`free` の挙動は現状維持。

**実装済み（2026-07-25・未デプロイ）の慣習**: `tsudumonWebhook`（`functions/src/tsudumon/webhook.ts`）は実在する。どちらのBotからも呼べる共有ハンドラは `client: messagingApi.MessagingApiClient` を第1引数で受け取り、reply は `replyTextWith(client, replyToken, text)` を使う（`replyText(replyToken, text)` は旧Bot固定の薄いラッパーとして残置）。**新しいつづもん/一問一答共有ハンドラを書くときはこのパターンに従う。** AIチャット（`aiChat.ts`）も同様に `handleAiChatWith(client, ..., botKind)` へ集約されており、`botKind: 'ichimon' | 'tsudumon'` で `aiChatPrompt.ts` のプロンプトを出し分ける（既定 `'ichimon'`）。一問一答の累計回答数（workbook経由を除く）は `users/{uid}.stats.oneOnOneTotalAnswered` に維持されており（`onAnswerCreated` の既存transactionに相乗り・追加read無し）、つづもん未加入者への累計10問マイルストーン案内に使う。デプロイ手順は `pdf-workbook/docs/つづもん-公式LINE分離-デプロイ手順.md`。

⚠️ 現行 AI プロンプト（`aiChatPrompt.ts`）は「**この公式LINEは全機能無料・有料プランは今はない**」と断言する。**つづもんBotでそのまま使うと自己矛盾する**ので、Bot 別のプロンプト分岐が必要。

**詳細（機能差・共有物・落とし穴の一覧）は `docs/operations/line-bots-comparison.md`（正本）を読む。**
関連: `.steering/20260725-tsudumon-dedicated-line-bot/`（Bot分離・実装中）/ `.steering/20260725-ai-personal-support/`（つづもん向けAI個別サポート・未実装）

## 技術スタック

- 開発環境: devcontainer
- Node.js v24.11.0
- TypeScript 5.x
- パッケージマネージャー: npm

## ⚠️ Firestore 読み取りコストの規律（必読・コード生成時に守る）

Firestore の課金は**ドキュメント1件読むごとに1 read**で、クエリは「ヒット件数ぶん」消費する（クエリ1回＝1 read ではない）。**「本番 webhook 由来の read は極小」という思い込みは禁物**——分析スクリプト・管理画面・LIFF/Web の一覧取得がコレクションを丸ごと舐めて膨れるのに加え、**毎日配信や reply など高頻度の本番ホットパスが「1件選ぶためにコレクションを全件読む」と、1日数十万 read に達する**（実績: ① 分析系で1日23万 read。② 2026-06、出題のたびに `questions` を学年全件 read していて1日20〜40万 read＝後述の規則6）。クエリを書くときは必ず次を守る:

1. **コレクション全件取得（`.get()` だけ）を書かない。** 必ず `.where()` で絞り、`.limit(N)` を付ける。とくに `users` / `answers` は件数が大きい。
2. **件数だけ欲しいときは全件 `.get()` せず `count()` 集計クエリを使う**（1000件ごとに1 read 相当で激安）。
3. **同じドキュメントをループ内で繰り返し読まない。** 一度読んだら変数 / Map にキャッシュして使い回す。
4. **使い捨ての分析スクリプト（`scripts/_*.ts` 等）でも `limit()` 必須。** 全ユーザー走査が要るときは「件数を log で示す」「ページング」「サンプリング」を入れ、無制限スキャンを避ける。実行頻度も最小限に。
5. **管理画面・LIFF の一覧表示はページング前提**で、初期ロードで全件読まない。
6. **「N件のうち1件をランダム/条件で選ぶ」ために全件 `.get()` しない（webhook / cron のホットパスでも）。** 候補集合を毎回読むと `read = 候補件数 × 呼び出し回数` で爆発する。次のいずれかにする: (a) 呼び出しをまたいで再利用できる集合は**モジュールレベルのインメモリ TTL キャッシュ**に載せる（Cloud Functions のインスタンス再利用が効く。例: `functions/src/lineWebhook.ts` の `getGradeQuestionDocs` — subject×grade の questions を TTL 10分でキャッシュし、出題のたびの全件 read を解消）。(b) ビルド時生成の ID インデックス（例: `line-scope-index.generated.ts` 方式）から候補 ID を選び、**該当1件だけ `doc().get()`** する。出題ロジック自体は変えずに read だけ落とせる。

> 新しい Firestore クエリ（webhook / cron / scripts / 管理UI / LIFF いずれも）を書くときは、`.limit()` か `count()` を付けたか・全件スキャンになっていないか・**「1件選ぶために集合を毎回読んでいないか」**を必ず自己チェックしてから出すこと。詳細な事例はメモリ `firestore-read-spike-question-scan` 参照。

## 保存済みログ・データスナップショット（再取得しない）

`firebase functions:log` はページングが壊れていて過去日時を確実に再取得できず、Cloud Functions のログ保持期間も限られる。そのため**調査に使った過去ログは取得時にファイルへ固定保存**してある。**既に保存済みの期間は再フェッチしないこと**（CLI では取れない／時間とコストの無駄）。分析時は下記ファイルを読む。

| 期間 | 保存先 | 内容 |
|---|---|---|
| 2026-06-01 / 06-02 lineWebhook | `docs/operations/log-snapshots/2026-06-01_02-lineWebhook-snapshot.md`（サマリ＋メトリクス）<br>`docs/operations/log-snapshots/lineWebhook-events-2026-06-01_02.log`（生イベント256行） | 無反応調査の生データ。reply失敗0件／topic undefined書込失敗／duplicate 等。結論: 無反応はハード障害でなく応答モード=チャット由来 |
| 2026-06-04 trial×ブロック分析 | `docs/operations/log-snapshots/2026-06-04-trial-block-analysis.md`（分析: `scripts/_analyze-trial-block.ts`） | 全体ブロック15%。trial vs なし比較は付与除外で**無効**、ドリップ多=低ブロックは**生存バイアス**。確定: ブロックは**trial開始〜48hに集中**、06-01一括付与直後に山。強制trialの是非は対照群なしで**判定不能**→今後A/B要 |
| 使用状況スナップショット（追記式） | `docs/operations/log-snapshots/usage-snapshots.md`（取得: `scripts/_usage-scope-snapshot.ts` ほか `_status-verify*.ts`、count集計+limitのみ） | 定点観測。**06-08**: 総435/DAU≈149・24h235回答・正答率54%。当日登録9人はオンボ完了100%だが**範囲設定11%**（動線強化は任意課題）。**status=active 99.8%はトライアル一括満了ウェーブによる一過性で recalc は正常（検証済・修正不要）**。06-09以降 at-risk へ正常化＋Win-back一時増の見込み。新規取得時はこのファイル先頭に追記 |
| タイプでスタディ 利用状況 | `docs/operations/log-snapshots/2026-06-29-typing-game-usage.md`（取得: `scripts/_typing-usage-snapshot.mjs`、別プロジェクト `type-study-88ced`、count集計+全件limit） | タイピングゲームの利用実数。**06-29**: 実質4端末・総37プレイ（06-26 全友だち告知後も伸びず＝少人数の繰り返し）。離脱要因はPC専用制約と推定。暗記/テスト内訳はログ未保存（要 `hide` 追加＋rules再デプロイ） |
| 2026-07-16 D7 anytime リテンション | `docs/operations/log-snapshots/2026-07-16-d7-anytime-retention.md`（取得: `scripts/_d7-anytime-retention.ts`、answers 全件スキャン済み・再取得不要） | つづもんLP実績表記用。1問以上回答者のうち初回から7日後以降にも回答=**64.8% (1,548/2,388)**。同日: D7ピンポイント33.5%・D7生存60.7% |
| 2026-07-19 実会話スナップショット（AIチャット/問い合わせ） | `docs/operations/log-snapshots/2026-07-19-line-conversation-analysis.md`（分析）＋`…-snapshot-raw.md`（生データ。取得: `scripts/_line-conversation-snapshot.ts`、156 reads・再取得不要） | メッセージ一貫性監査用。判明: 「これで決定」手入力にAIが偽の完了確認／「せっていへんこう」等の表記ゆれ取りこぼし→AIが「変更したよ」と虚偽実行／復帰キーワード「再会/さいかい」漏れ／メニュー名誤案内（テスト範囲設定→正は出題範囲設定）／略称「ちゃすた」捏造。**全て2026-07-19に修正済み**（.steering/20260718-line-message-consistency/） |
| 2026-07 月次 利用状況（一問一答） | `docs/operations/log-snapshots/2026-08-01-july-2026-usage.md`（取得: `scripts/_july-2026-usage{,2,3}.mjs` / `_july-2026-daily.mjs`、count集計中心・**再取得不要**） | 7月確定値。登録 3,638（月内新規1,745＝ほぼ倍増）／回答 **68,720問**（6月比+47%・累計116,359）／回答UU≈2,716（74.7%）／正答率61.2%。**push 29,952通=上限30,000の99.8%＝実質上限到達**（dailyQuiz65% winback23%＝6月比3.8倍）。**7/26 push停止で回答が 2,478→1,322問/日（−47%）**・status active 67.1%→20.0%。学習の**76.6%は reply の「もう1問」**＝枠は起点配布に消費。範囲設定76.7%（弱点解消）／数学は依然0% |
| 2026-08-03 「おためし1問」効果測定 | `docs/operations/log-snapshots/2026-08-03-sample-question-impact.md`（取得: **`scripts/_sample-question-impact3.mjs` が正**。`_2.mjs` の結果は誤りなので使わない・**再取得不要**） | 導入 2026-07-03・回答775件・正答率77%・7月新規の約42%がタップ。経過日数をそろえた比較で **登録7日以内ブロック 6.6%→6.2%／7日以内の初回回答 91.5%→91.2%＝どちらもほぼ不変**。動いたのは**初日だけ**（24h以内の初回回答 82.3%→85.5%・+3.2pt）。**もともと9割が初週に解いており伸びしろが無かった**。⚠️**測定の教訓: 「◯日以内に解いたか」を `users.lastAnsweredAt`（＝最後の回答日）で測ってはいけない**——継続中の人が全部こぼれ、「早く始めて早くやめた人」だけを数えてしまう（これで+11ptの偽の改善が見えた）。初回接触は `answers` を見る（既存index は `answers(uid ASC, answeredAt DESC)` のみ） |
| 2026-08-03 配信再開直後の status 崩壊 | `docs/operations/log-snapshots/2026-08-03-post-suspension-status-collapse.md`（取得: `scripts/_delivery-gap-check.mjs` count集計 ＋ `restore-status-after-suspension.ts` dry-run。**再取得不要**＝復旧済みで同じ数字は取れない） | 7月の配信停止で**解く機会が無かった**人まで dormant/churned に落ち、8/1 に配信が自動再開しても **64.5%（2,395人）が対象外**だった。朝6時設定486人中active145・朝7時524人中165＝**約7割に今日の1問が届かず**指摘で発覚。対策=`userStatus.effectiveLastAnsweredAt`（停止前30日以内に回答があった人だけ起点を8/3へ繰上げ・自己終了する）＋ **1,710件を active へ復旧**。教訓: **push を止めるときは status 判定側にも停止期間の除外を同時に入れる** |
| 2026-08-10 単元別 正答率 | `docs/operations/log-snapshots/2026-08-10-topic-accuracy.md`（取得: `scripts/_topic-accuracy.ts`、`users` 全走査 約4,150 read・**再取得不要**） | **教材をどの単元から作るかの判断はまずこれを見る。** ワースト15のうち歴史9・英語4。最下位は**英語**（間接疑問文 24.6% / 仮定法 28.1%）で歴史のどれより低い。人数×低正答率で効くのは 平安京と新しい仏教(125人)/フランス革命(124人)/間接疑問文(112人)。⚠️ 8/6 にも同じ集計を取ったが**保存しなかったため全走査をやり直した**——以後はこのファイルへ追記する |
| 2026-08-15 AIチャット 全会話分析 | `docs/operations/log-snapshots/2026-08-15-ai-chat-full-conversation-analysis.md`（取得: `collectionGroup('segments')` 全件 約500 read＋`aiCostStats`・**再取得不要**。⚠️ **原文は保存していない**＝悩み相談を含むため集計と抜粋のみ） | **AIチャットを改善するときは、まずこれを見る。** 8/6〜8/15 で 477人・1,796往復。利用は5日で **+60%**、1往復で終わる会話が **52%**。最大の損失は「**AI が操作を案内して終わる返信 531件（29.6%）**」で、1往復離脱の **62%** がこれ。原因は `aiChatQuickReply` の2つの穴（教科名の直指定 **0/56**／AI が書く実ラベル「学年・教科を変更」を拾えない）＝**8/15 修正済み・51/56 へ改善**。⚠️ **費用**: 無料ティア実測 **¥62.7/日**（最大¥92.6）に対し日次上限 ¥300＝余裕3.2倍。`aiCostCore` のコメント「実測 約¥18.5/日」は**実態と3〜5倍ずれている**（上限見直しは未対応） |
| 2026-08-17 ユーザーランキング（連続記録ほか） | `docs/operations/log-snapshots/2026-08-17-user-rankings.md`（取得: `scripts/_user-rankings.mjs`、`users` 全走査 5,363件・**再取得不要**。再実行すれば最新値は取れる） | 連続学習・連続正解・累計・正答率・AI利用の上位10＋分布。**連続30日以上は0人・歴代最長21日**（2日あくと切れる仕様）。いまの連続上位は8/4開始＝**週1配信化(8/11)後も伸ばせているのは「1問解く」を自力で押している人だけ**。⚠️ `recalculateUserStatuses` の streak リセットは **`dayStreak`（誰も読まないトップレベル項目）に書いていて効いていない**（実害は無い＝`streakState` が日付の空きで切る。ただし下表の「dormant→streakリセット」は実際には起きていない）。⚠️ 連続正解は**現在値のみ**で歴代最高を保存していない |
| 2026-08 月次 利用状況（一問一答） | `docs/operations/log-snapshots/2026-08-30-august-2026-usage.md`（取得: `scripts/_aug-2026-usage{,2,3}.mjs`、count集計＋サンプル2,000件・**8月ぶんは再取得不要**） | 8月確定値。登録 **6,302**（月内新規2,687＝7月の1.54倍・8/12だけで451人／中3が9割）／回答 **82,374問**（+19.9%・累計197,958）／正答率64.2%。**push 29,814=上限の99.4%で2か月連続の枠切れ**——主因は一斉配信2本（tsudumonIntroNudge 3,289＋augNotice 3,281＝枠の22%）。**8/17に登録3日以内のみへ緊急停止 → 回答が 4,067→1,844問/日（−55%）**。学習の**87.6%がreplyの「もう1問」**（7月76.6%からさらに上昇）。⚠️ **status は 8/17 の救済ウィンドウ（baseline=9/7）で active/churned の2値に固定＝9/7まで活性指標として読めない**。配信ベース離脱判定（8/12導入）で **自動配信停止 1,812人＝28.8%**。AI: 利用UU 1,008・4,887回・¥1,553（無料枠¥3,000の50%） |
| KPIダッシュボード（週次・定点） | `docs/operations/line-kpi-dashboard.md`（取得: `scripts/report-user-stats.ts` / `report-funnel-stats.ts` / `report-kpi-gaps.ts`） | 獲得→活性化→継続→学習→収益化の目標vs実測。**06-15 ベースライン**: 登録784・週1学習UU514(北極星)・ブロック率15.1%(無回答層28.7%/48h以内46%)・範囲設定≈25%(新規初日11%=最大の弱点)・D1継続70.6%/D7 54.9%・追加学習率19.1%・正答率53.3%。**誤答後解説閲覧率は計測不能=解説は回答ごと自動同梱で構造上ほぼ100%**。登録日時の実フィールドは `onboardingStartedAt`（`createdAt` は無い）。週次で実測列を追記 |

> 新しく過去ログ／Firestore集計を調査目的で取得したら、同様に `docs/operations/log-snapshots/` 等へ保存し、この表に1行追記してから「再取得不要」と明記すること。

## Firebase Functions デプロイ時の重要メモ

Cloud Functions の discovery は `functions/lib/index.js` をロードして backend spec を解析する。2026-05-19 時点で、この repo は `node -e "require('./lib/index.js')"` が約66秒かかり、Firebase CLI 側の解析時間も乗るため `FUNCTIONS_DISCOVERY_TIMEOUT=120` でも `Cannot determine backend specification. Timeout after 120000.` で失敗することがある。

Functions 全体をデプロイするときは、まず以下を使う:

```bash
FUNCTIONS_DISCOVERY_TIMEOUT=600 firebase deploy --only functions
```

タイムアウトした場合に疑う順番:

1. `cd functions && npm run build`
2. `cd functions && timeout 150s node -e "const t=Date.now(); require('./lib/index.js'); console.log('index loaded '+(Date.now()-t)+'ms')"`
3. `firebase-functions/v1` や `firebase-admin/auth` のトップレベルロードが重い可能性を確認

根本対策は Functions の v2 個別 import 化、または codebase 分割。詳細は `docs/operations/line-webhook-deploy.md` の「Functions discovery timeout 対応」を参照。

### 全体デプロイと Instagram Webhook（2026-09-08 に削除）

以前は `instagramWebhook` が要求する Meta 系シークレット（`META_APP_SECRET` ほか3つ）が
Secret Manager に未登録のため `firebase deploy --only functions` が検証段階で止まっていた。
**2026-09-08 に `instagramWebhook.ts` / `instagramApi.ts` とそのテストを削除し、`index.ts` の export も外した**
（本番には一度もデプロイされていなかった関数）。これで全体デプロイの検証は通るはずだが、
削除後の全体デプロイは**未実施**。念のため対象を絞る書き方も残す:

```bash
FUNCTIONS_DISCOVERY_TIMEOUT=600 firebase deploy   --only functions:lineWebhook,functions:recalculateUserStatuses,functions:sendWinbackMessages
```

Instagram の DM 自動送信フローを復活させる場合は git 履歴から復元し、先に
`firebase functions:secrets:set META_PAGE_ACCESS_TOKEN`（ほか3つ）でシークレットを登録する。
`igCampaigns` の管理 UI と `igCampaignMatcher.ts` / `igTypes.ts` は残している。

## スペック駆動開発の基本原則

### 基本フロー

1. **ドキュメント作成**: 永続ドキュメント(`docs/`)で「何を作るか」を定義
2. **作業計画**: ステアリングファイル(`.steering/`)で「今回何をするか」を計画
3. **実装**: tasklist.mdに従って実装し、進捗を随時更新
4. **検証**: テストと動作確認
5. **更新**: 必要に応じてドキュメント更新

### 重要なルール

#### ドキュメント作成時

**1ファイルずつ作成し、必ずユーザーの承認を得てから次に進む**

承認待ちの際は、明確に伝える:
```
「[ドキュメント名]の作成が完了しました。内容を確認してください。
承認いただけたら次のドキュメントに進みます。」
```

#### 実装前の確認

新しい実装を始める前に、必ず以下を確認:

1. CLAUDE.mdを読む
2. 関連する永続ドキュメント(`docs/`)を読む
3. Grepで既存の類似実装を検索
4. 既存パターンを理解してから実装開始

#### ステアリングファイル管理

作業ごとに `.steering/[YYYYMMDD]-[タスク名]/` を作成:

- `requirements.md`: 今回の要求内容
- `design.md`: 実装アプローチ
- `tasklist.md`: 具体的なタスクリスト

命名規則: `20250115-add-user-profile` 形式

#### ステアリングファイルの管理

**作業計画・実装・検証時は`steering`スキルを使用してください。**

- **作業計画時**: `Skill('steering')`でモード1(ステアリングファイル作成)
- **実装時**: `Skill('steering')`でモード2(実装とtasklist.md更新管理)
- **検証時**: `Skill('steering')`でモード3(振り返り)

詳細な手順と更新管理のルールはsteeringスキル内に定義されています。

## サイトマップ（ページ構成）

| パス | ページ | コンポーネント | 説明 |
|------|--------|---------------|------|
| `/` | トップページ | `TopPage` | 教科選択・学習ダッシュボード・トピック検索 |
| `/subjects/:subjectId` | 学年・時代選択 | `EraSelectPage` | 学年タブ付きの時代/単元一覧 |
| `/subjects/:subjectId/random-quiz` | ランダムクイズ | `RandomQuizPage` | 教科横断のミックスクイズ |
| `/subjects/:subjectId/eras/:eraId` | トピック選択 | `TopicSelectPage` | 時代/単元内のトピック一覧 |
| `/subjects/:subjectId/eras/:eraId/topics/:topicId` | 学習ページ | `LearningPage` | メイン学習画面（タブ切替） |
| `/chat/:chatId` | 歴史チャット | `HistoryChatPage` | 対話形式の歴史学習 |
| `/premium` | プレミアム LP | `PremiumLandingPage` | 有料「プレミアムコース」（**月額480円・税込／登録した時間に毎日1問とどく**）の案内LP（公開）。本体は LIFF `/liff/premium-info` と共有する `src/components/premium/PremiumLanding.tsx`。**募集はまだ開いていない**（`SIGNUP_OPEN=false` のあいだ CTA は「はじまったらLINEでお知らせ」。true にすると `https://line.chatstudy.jp/liff/premium-apply` へ） |
| `/for-parents` | 保護者向け LP | `ParentsLandingPage` | 保護者向け説明ページ（公開） |
| `*` | 404ページ | `NotFoundPage` | 存在しないURLのフォールバック |

### 全体構成の補足

- **ErrorBoundary** (`src/components/common/ErrorBoundary.tsx`): App全体をラップ。レンダリングエラー時にフォールバックUIを表示
- **非同期エラーハンドリング**: LearningPage・HistoryChatPageはデータロード失敗時にエラーUI+再試行ボタンを表示
- **トピック検索**: TopPageに全263トピックを対象としたクライアントサイド検索（debounce 300ms、最大10件表示）

### 学習ページのタブ構成

LearningPage内で以下のタブを切り替え（トピックのコンテンツ有無で表示/非表示）:

| タブ | コンポーネント | 説明 |
|------|---------------|------|
| チャット | `ChatContainer` | 対話形式の解説（歴史・地理） |
| フラッシュカード | `FlashcardDeck` | スワイプ式の暗記カード |
| クイズ | `QuizView` | 4択・語順並べ替え問題 |
| 動画 | `VideoPlayer` | YouTube動画（横型・縦型） |

### 教科構成

| 教科ID | 教科名 | 学年 | コンテンツ形式 |
|--------|--------|------|---------------|
| `history` | 歴史 | 1-3年 | チャット, フラッシュカード, クイズ |
| `english` | 英語 | 1-3年 | 解説, フラッシュカード, クイズ |
| `math` | 数学 | 1-3年 | 解説, 例題, フラッシュカード, クイズ |
| `science` | 理科 | 1-3年 | 解説/スライド, フラッシュカード, クイズ |
| `geography` | 地理 | 1-2年 | チャット, フラッシュカード, クイズ |

## ディレクトリ構造

### 永続的ドキュメント(`docs/`)

アプリケーション全体の「何を作るか」「どう作るか」を定義:

#### 下書き・アイデア（`docs/ideas/`）
- 壁打ち・ブレインストーミングの成果物
- 技術調査メモ
- 自由形式（構造化は最小限）
- `/setup-project`実行時に自動的に読み込まれる

#### 正式版ドキュメント
- **product-requirements.md** - プロダクト要求定義書
- **functional-design.md** - 機能設計書
- **architecture.md** - 技術仕様書
- **repository-structure.md** - リポジトリ構造定義書
- **development-guidelines.md** - 開発ガイドライン
- **design-guide.md** - デザインガイド（色・ボタン・タイポグラフィ規約）
- **glossary.md** - ユビキタス言語定義

## デザイン規約（必読）

UIを実装・変更する際は必ず `docs/design-guide.md` を参照すること。

- **禁止色**: indigo, purple, violet 系統は使用禁止
- **アクセント色**: amber-500 (`#F59E0B`) を統一アクセントに使用
- **ボタン**: グラデーション(`from-* to-*`)禁止。ソリッドカラーのみ
- **背景**: ページ背景は `#FAF9F7`（ウォームホワイト）
- **影**: `shadow-md`, `shadow-lg` 禁止。`shadow-sm` のみ許可

### 作業単位のドキュメント(`.steering/`)

特定の開発作業における「今回何をするか」を定義:

- `requirements.md`: 今回の作業の要求内容
- `design.md`: 変更内容の設計
- `tasklist.md`: タスクリスト

## 2つのアプリ構成（Web版 / LINE版）

このリポジトリは1つの React コードベースから **2 種類の Web アプリ**をビルドして、それぞれ別ドメインで配信する。

| アプリ | エントリ | ビルド | 出力先 | デプロイ先 | 役割 |
|--------|---------|--------|--------|-----------|------|
| **Web版**（フル学習サイト） | `index.html` → `src/main.tsx` → `src/App.tsx` | `npm run build` | `dist/` | `https://www.chatstudy.jp/` | 263トピックの学習体験全部（TopPage / EraSelect / TopicSelect / LearningPage / RandomQuiz / HistoryChat / Settings / Admin） |
| **LINE版**（公式LINE誘導 + LIFF） | `index.line.html` → `src/main.line.tsx` → `src/line/App.line.tsx` | `npm run build:line` | `dist-line/` | `https://line.chatstudy.jp/` | WelcomePage / LiffUnitsPage / LineCallbackPage の slim ビルド（学習データは含まない） |

**共有モジュール**: `src/contexts/AuthContext.tsx` / `src/firebase/config.ts` / `src/utils/authGuard.ts` / `src/pages/{WelcomePage,LiffUnitsPage,LineCallbackPage,NotFoundPage}.tsx` / `src/components/common/ErrorBoundary.tsx`

**LINE版にだけ含まれないもの**: 学習体験ページ（LearningPage / TopPage / 263トピックデータ / Flashcard / Quiz / VideoPlayer / ChatContainer / katex / theme / SSR/prerender）

**運用上の重要点**:
- Web版に変更を入れる場合: `src/App.tsx` 配下、`src/pages/` の Web 用ページ、`src/data/subjects/` などを編集
- LINE版に変更を入れる場合: `src/line/App.line.tsx`、`src/pages/Welcome*`/`Liff*`/`LineCallback*`、共有 AuthContext を編集
- LIFF endpoint URL（LINE Developers Console で管理）:
  - `https://line.chatstudy.jp/liff/units` (premium「じっくり学ぶ」)
  - ~~`/liff/scope`~~ → **廃止。出題範囲設定は LIFF をやめ通常ブラウザページ `https://line.chatstudy.jp/scope`（`TestRangePage`）に置き換え（2026-06-08）。** 認証は LIFF SDK ではなく既存の LINE Login OAuth（`/welcome?next=/scope` → `/auth/line/callback`）。旧 `/liff/scope` は `/scope` へリダイレクトする後方互換ルートのみ残置。webhook/relaunch の「範囲を設定する」ボタンはこの URL を指す（`TEST_RANGE_SCOPE_URL` / env `LINE_SCOPE_URL` で上書き可）。
  - `https://line.chatstudy.jp/liff/report` (premium 成績・記録 flex の「詳しく見る」)
  - `https://line.chatstudy.jp/liff/settings` (premium 設定・サポート flex の「設定画面を開く」)
  - `https://line.chatstudy.jp/liff/premium-info` (LIFF ID `2009587166-k51bH4LC`。**リッチメニュー左下「プレミアム」**〔2026-09-09〜・`?src=richmenu`〕と、無料版「もっと解く」flex の「詳細を見る」から開く。Web の `/premium` と同じ `PremiumLanding` を描画する)
  - `https://line.chatstudy.jp/liff/premium-apply` (LIFF /premium-info の「申込フォームを開く」CTA、および webhook の各 premium-nudge flex の主CTA。申込内容は Firestore `premiumApplications` collection に保存される)
  - `https://line.chatstudy.jp/liff/help` (無料版「使い方」flex の「使い方を詳しく見る」)
  - `https://line.chatstudy.jp/liff/nickname` (旧: 1問目回答後の「ニックネーム教えて」flex から開かれるニックネーム登録ページ。**2026-06 ニックネーム廃止に伴い、この flex を送る経路は webhook に存在しない＝実質廃止**。ページ自体は残置)
  - `https://line.chatstudy.jp/liff/contact` (設定・サポートからのお問い合わせフォーム。送信は `submitContactForm` Cloud Function 経由で Firestore `contactSubmissions` 保存 + 管理者LINE push + メール送信)
- LIFF 認証フロー: 各 LIFF ページは `useLiffAuth` フック経由で
  `liff.init()` → `liff.login()`（未ログイン時）→ `getIDToken()` →
  Cloud Function `createLiffFirebaseToken` → `signInWithCustomToken` で
  Firebase Auth にサインイン。`/welcome` 経由の手動 OAuth は外部ブラウザ
  fallback として残置。Firebase の永続化は localStorage なので、初回
  OAuth 同意以降は他の LIFF からも認証セッションを共有できる。
- LINE Login OAuth Callback URL: 両ドメイン分（`www.chatstudy.jp` / `line.chatstudy.jp`）の
  `/auth/line/callback` および各 LIFF endpoint URL（`/liff/units` / `/liff/scope` /
  `/liff/report` / `/liff/settings` / `/liff/help` / `/liff/premium-info` /
  `/liff/premium-apply` / `/liff/contact`）を LINE Developers Console に登録
- **bundle に学習データが混入していないか**は `grep -r LearningPage dist-line/` などで確認。混入していたら `src/line/App.line.tsx` の import チェーンに不要な依存が紛れた合図

詳細: `docs/operations/line-app-deploy.md`、`.steering/20260510-line-app-split/`

## 公式LINE 運用コマンド

公式LINE の **無料 ↔ 有料 リッチメニュー切替** は短い指示でリクエスト可能:

- 「`U429b1d951fc7236c9e8e85e5ca96b910` をプレミアムに切り替えて（来月末まで）」
- 「`U429...` を解約」「`U429...` を無料に戻して」

→ Claude は `switch-line-plan` スキルを呼び出し、`scripts/manage-line-richmenu.ts sync-plan ...` を実行する（LINE 側のメニューリンクと Firestore の `plan/premiumUntil/richMenuType/lastRichMenuUpdatedAt` を一括更新）。

詳細は `docs/operations/line-richmenu.md` §6 を参照。

## Instagram キャンペーン運用

Instagram 投稿の特定キーワードコメントに対する DM 自動送信 → 公式LINE 誘導フローを `instagramWebhook` Cloud Function で運用していた（**2026-09-08 に関数を削除・未デプロイだった**。キャンペーン設定 UI と matcher は残置）。

- 管理 UI: ローカル `npm run dev` → `/admin/dashboard` →「インスタ」タブで Firestore `igCampaigns` を CRUD
- DM 内 URL: `https://liff.line.me/<LIFF_ID>?ig_ref=ig_<campaignId>` の形式で発行（`?lin.ee/xxx?...` 形式はクエリが消えるため計測不可）
- 流入計測: LIFF 起動時に `useLiffAuth` が `?ig_ref` を拾って `users/{uid}.referrer` に初回のみ書き込み
- Page Access Token は **60日で失効** するため、Cloud Logging の `code: 190` を見たら再発行 → `firebase functions:secrets:set META_PAGE_ACCESS_TOKEN` で更新

セットアップとトラブルシュートは `docs/operations/instagram-comment-to-line.md` を参照。

## 公式LINE 休眠ユーザー除外 + Win-back システム

公式LINE の送信枠（月次プラン上限）を超過しないよう、無回答ユーザーへの配信を段階的に停止し、節目に Win-back メッセージを送る仕組みが組み込まれている。

**ユーザーステータス**（`users/{uid}.status` フィールド、JST 02:00 の `recalculateUserStatuses` cron が毎日再計算）:

| status | 判定（最終回答日からの JST 暦日） | 配信内容 |
|---|---|---|
| `active` | 0〜3日 | 通常の毎日1問配信 + マイルストーンナッジ |
| `at-risk` | 4〜7日 | 通常配信停止、Win-back（**4日目=day3 / 6日目=day5**）のみ（JST 19:00） |
| `dormant` | 8〜14日 | 通常配信停止、Win-back（**8日目=day7 / 11日目=day10**）のみ。streak リセット |
| `churned` | 15日以上 | **15日目=day14 Win-back（最終）** 送信後は完全静観 |

※ プレミアム会員（有効期限内）は常に `active`。trial 切れ後は free と同じ判定。

**Win-back の送信タイミング（2026-06 改修）**: `sendWinbackMessages`（JST 19:00 cron）は **status クエリ（at-risk/dormant/churned）で対象を絞り、最終回答からの経過日数（JST 暦日）が `WINBACK_SCHEDULE` に一致する日だけ送る**。スケジュールは **4 / 6 / 8 / 11 / 15 日目**（touchpoint: day3 / day5 / day7 / day10 / day14）。以前は「status が変わった当日（statusChangedAt==today）」のみ送信で生涯 3 回（day4/8/15）だったが、効いているワンタップ復帰 CTA を **churned 化(15日)の前に厚く当てる**ため、回復可能な at-risk / dormant ウィンドウ内に追撃（day5 / day10）を足して計 5 回にした。**status のしきい値（3/7/14, `userStatus.ts`）は据え置き＝毎日配信が止まるタイミングは不変**（休眠除外と Win-back の連動は変えていない）。day5 / day10 のバリエーションは `winbackVariations.ts` の `DAY_5_/DAY_10_WINBACK_VARIATIONS`。

**復帰トリガー**: ① 復帰キーワード経路 — ユーザーが「再開」「久しぶり」「もう一度」等の幅広い復帰キーワードを送ると `keywordMatcher.detectRestartIntent` が検知、`isEligibleForRestartWelcome`（最終回答から8日以上）を満たせば status を `active` に戻して即座に「おかえり」 reply + 1 問送信。② ワンタップCTA経路（2026-06-15 追加）— Win-back メッセージの quickReply「今日の1問に挑戦」（postback `type=restart&src=winback`）→ `handleRestartPostback` → `handleRestartIntent(source='winback_cta')`。**明示タップは誤爆リスクがないため8日ゲートをバイパス**し、Day-3=at-risk(4〜7日)の受信者も1タップで復帰できる。実復帰の主経路はキーワード入力より②の「直接もう一度解く」（計測で確認）。

**復帰・状態遷移の計測（2026-06-15 修正）**: `restart_intent_detected`（context: `previousStatus` / `source`）を `handleRestartIntent` で、`status_transition`（context: `from` / `to`）を `recalculateUserStatuses` cron で `logServerFunnelEvent` する。以前はどちらも型定義のみで**未記録**だったため、ファネル上は復帰0件に見えていた（実際は Win-back 受信者の約28%が再回答＝機能していた。実復帰率は `winback_sent` の送信時刻と `users.lastAnsweredAt` の結合で算出）。Win-back 効果の定点指標は `scripts/report-funnel-stats.ts` の「Win-back 効果」セクションで確認（restart の source 別 / 回復遷移 `*→active` の from 別 UU）。

**Win-back バリエーション**: メインの day3 / day7 / day14 は各 10 種以上、追撃の day5 / day10 は各 6 種。Firestore 履歴（過去 90 日）と照合して touchpoint ごとに重複回避（`functions/src/winbackVariations.ts`）。

**⚠️ プレミアム/トライアルは廃止済み（2026-06）**: 全機能無料化（コミット `da2ab58`）。trial 付与は `TRIAL_FLOW_ENABLED`/`TRIAL_GRANT_ENABLED=false` で停止済みだったが、**reply 経路のプレミアム訴求 CTA と Stripe Checkout が残置**していたため、廃止後もユーザーを申込・課金へ導き得た。2026-06 にこれらを `PREMIUM_FLOW_ENABLED=false` で無効化:
- webhook（`lineWebhook.ts`）の訴求接点 4 つ: 「もう1問」ナッジ flex（既配信時）/ 使い方 flex CTA / 成績・記録 flex CTA / `premium_info` postback。フラグ false で全て出さない。
- 課金: `createStripeCheckoutSession`（`PREMIUM_FLOW_ENABLED=false` で 410 を返しバックストップ）。
- 旧 trial drip/reminder/expire cron は `index.ts` から export 撤去済み（dormant 残置・本体は未削除）。
- 再開する場合は各 `PREMIUM_FLOW_ENABLED` を true に戻す。`winbackVariations.ts` 等に残る価格ロック（¥680/¥980）文言・`createStripeCheckoutSession` 本体は撤去せず温存。**休眠資産の全一覧と再開チェックリストは `docs/operations/premium-dormant-inventory.md`（2026-07-19 作成）。現在は AI チャットが「公式LINEは無料」と断言するため、フラグ復活だけ行うと正面衝突する — 必ずチェックリストに従うこと。**

**⚠️ 2026-07 配信枠ひっ迫による push 一時停止（`functions/src/pushSuspension.ts`）**: 7月分の配信枠がほぼ尽きたため、**JST 2026-08-01 00:00 まで cron / トリガ由来の push を停止**中（ユーザー指示 2026-07-26）。例外は**登録3日以内のユーザー**（`NEW_USER_PUSH_DAYS=3`）だけで、新規のオンボ体験は守る。止まるのは dailyQuiz / Win-back / オンボ未完了リマインド day7 / 回答後ナッジ / 月末レポート招待。**reply 経路（1問解く・苦手復習・範囲設定・AIチャット）とつづもんBot（別チャネル＝別枠）は無関係**。期間を過ぎれば自動で通常配信に戻る。「問題が届かない」と聞かれたら「たくさん使ってもらえたおかげで枠がなくなった → 『1問解く』でいつでも解ける」と案内する（定型応答＋AIプロンプト両方に実装済み）。詳細は `docs/operations/line-message-system.md` §2.7。**新しい push を追加するときは `shouldSuppressPush(userData, now)` を通すこと。**

**⚠️ 配信を止めるときの必須手順（2026-08-08 一般化）**: 配信が止まっている間は生徒に**解く機会が無い**ので、それを無回答として数えると離れていない人まで dormant/churned に落ちる（7月の停止で **64.5%＝2,395人が配信対象外**になった）。停止期間の正本は **`functions/src/pushSuspensionWindows.ts` の `PUSH_SUSPENSION_WINDOWS`**。

```ts
{ label: '2026-07 配信枠ひっ迫',
  start: 停止開始, end: 配信が戻る時刻,
  baseline: 再開のおしらせを送った日,   // 判定の起点をここへ繰り上げる
  activeWindowDays: 30 }               // 停止前N日以内に回答があった人だけ救済
```

**次に配信を止めるときは、この配列に1行足すだけでよい。** `userStatus.effectiveLastAnsweredAt`（status 判定）と `lineWebhook.isEligibleForRestartWelcome`（「おかえり」フロー）の両方に自動で効く。
- ⚠️ 2026-08-08 まで、この救済は 2026-07 の期間が `userStatus.ts` に**直書き**された一度きりの対応で、**次に止めると同じ崩壊が再発する**状態だった。
- ⚠️ `pushSuspension.ts` は `userStatus.ts` を import しているため、逆向きの import は循環参照になる。だから定義は**何も import しない** `pushSuspensionWindows.ts` に置く。
- 救済の上限を停止**終了**にしているのは、停止中に自分から「1問解く」で解いた人を取りこぼさないため（実測211人が該当）。

**「おかえり」フロー（復帰キーワード）の注意（2026-08-08 修正）**: `keywordMatcher.detectRestartIntent` が誤検知すると、**生徒の本文が AI に届かず**「おかえり！今日の1問」に置き換わる。実会話で `'また'` の部分一致により、相談が4回連続で握りつぶされた（生徒は「話聞いてよ」と訴えていた）。
- キーワードは**2段階**: 明確な語（再開・久しぶり等）は文中でも検知、日常語（また・ごめん・戻る等）は **10文字以内の短い一言**のときだけ（`WEAK_RESTART_MAX_LENGTH`）。
- **24時間のクールダウン**（`lastRestartWelcomeAt`）。「おかえり＋1問」を送っても生徒が答えなければ `lastAnsweredAt` は動かず、日数ゲートは通り続けて**何度でも再発火**するため。
- 日数ゲートは **8日 → 11日**（`RESTART_WELCOME_MIN_INACTIVE_DAYS`・env調整可）。8日は**毎日配信時代**の値で、週2（月・木）では「1回解き逃しただけ」に相当した。**配信頻度を変えたら見直す。**
- 誤って出したときの損失は非対称（出さなくても AI が応答するだけ／出すと本文が消える）。**迷ったら出さない側に倒す。**

**送信枠モニタリング**: `deliveryStats/{YYYY-MM}` collection に push 種別ごとの月次カウントを記録。`monthlyDeliveryReport` cron が毎月 1 日 09:00 JST に前月分を Cloud Logging へ出力（仮上限 30,000 通の 80% 超過時は WARNING）。

詳細は `.steering/20260519-line-message-retention-overhaul/` 配下を参照。

**初期セットアップ（デプロイ時 1 回限り）**:
```bash
# users コレクションに status / lockedMonthlyPrice 初期値を書き込む
gcloud auth application-default login
npx tsx scripts/migrate-user-status.ts --dry-run    # 差分確認
npx tsx scripts/migrate-user-status.ts              # 実書き込み
```

## 公式LINE フォールバック AI チャットボット（Gemini）

既存コマンド（設定変更 / ニックネーム / 復帰キーワード等）にマッチしない自由文・画像・音声に、サービス仕様を内蔵した Gemini チャットボットが reply で応答する。**reply 送信なので LINE の月間配信枠は消費しない**（コストは Gemini 側のみ）。

> 📐 **将来構想（第2世代の高精度化）**: RAG（教材接地）・ツール実行（会話でテスト範囲設定/設定変更/成績照会）・ユーザー要約メモリ・安全/カンニング防止のガードレール・eval ループなどで精度を上げる設計と「できること一覧」を **`docs/ideas/ai-chatbot-v2-design.md`** にまとめてある（未実装の構想）。AIチャットの拡張を依頼されたらまずこれを読む。

**関連ファイル**:
- `functions/src/aiChat.ts` — オーケストレーション（**安全分類 → レート制限 → 生成 → reply → 状態書き戻し → コスト計上**）。生成は `llmProvider.generateText` 経由（2026-07-26〜。旧 `callGemini` の fetch 直叩きは撤去）。
- `functions/src/aiChatCore.ts` — 副作用なしの純粋ロジック（レート判定・履歴トリム・JST 日付・`resolveFreeSafety`）。テストは `__tests__/aiChatCore.test.ts`。
- `functions/src/aiChatPrompt.ts` — システムプロンプト。`buildSystemPrompt(userData, botKind, scope)` が学年・教科・**直近の出題問題**を文脈に差し込む。教科を増やすときは `SUBJECT_AVAILABILITY` を更新するだけ。
- `functions/src/aiChatQuickReply.ts` — Quick Reply の組み立て（純粋。URL は `lineWebhook` から引数で受ける）。
- `functions/src/aiCrisisHandler.ts` / `aiProviderAlert.ts` — 深刻な相談の受け止め／プロバイダ停止の運営通知（**両Bot共通**）。
- `functions/src/aiFreeProfile.ts` — 無料Botの軽量プロフィール記憶（20ターンに1回だけ抽出）。
- `functions/src/lineWebhook.ts` の `handleMessage` → `handleMediaMessage`（画像・音声）/ `handleAiChat`（テキスト）。

**コスト管理（多層）**:
1. 全ユーザー共通 **1日40回**上限（`DAILY_LIMIT`）。超過時は API を呼ばず固定文（課金ゼロ）＋ Quick Reply で「1問解く / 苦手を復習 / じっくり学ぶ」へ逃がす。
2. 出力トークン上限（free の会話は `FREE_CHAT_MAX_OUTPUT_TOKENS=700`）＋ 入力履歴ターン制限（**10ターン**）。
3. **プロンプトの話題別ブロック化**（`ICHIMON_OPTIONAL_BLOCKS`）。ふつうの学習質問では入力が平均31%減る。**不変ブロックを先頭に置く並びを崩さないこと**（プロンプトキャッシュの prefix）。
4. Gemini 呼び出し**成功時のみ** count を消費（エラーで枠を無駄にしない）。
5. 支出を `aiCostStats/{YYYY-MM}`（`byTier.free` / `byTierDay.{日}.free`）に計上。**uid には計上しない**（free は回数制でユーザー予算を持たない）。
6. **予算ゲート（2026-08-06〜・`aiCostCore.evaluateFreeGate`）**。生成の直前に ①全体キャップ（月30,000/日2,000円）②**無料ティア専用キャップ**（月3,000/日300円・`AI_FREE_MONTHLY_CAP_JPY` / `AI_FREE_DAILY_CAP_JPY`）③**個人の月次呼び出し上限**（600回・`AI_FREE_USER_MONTHLY_CALL_CAP`・`users/{uid}.aiChat.monthCount`）を判定し、超過なら **LLM を呼ばずに** 固定文＋Quick Reply で返す（count も消費しない）。①②に当たったら運営へ通知（スロットル1時間）。
   - ⚠️ **2026-08-06 以前は「計上はするが判定しない」状態**で、全体キャップは free に効いていなかった。歯止めは「1日40回」だけで、理論上 1人 ¥650/月・上位1%が張り付けば ¥23,000/月 まで伸びうる状態だった（実測は月 ¥560／3,638人）。
   - ⚠️ **集計が読めないとき free は止めない**（paid とは意図的に逆）。最安モデル固定＋1日40回が先に効くので数分の損失は小さく、deny に倒すと3,000人の AI が一斉に沈黙するため（損失が非対称）。
   - 追加 Firestore read は TTL 60秒キャッシュ越しで **最大 1 read/ターン**（多くは 0）。
7. 月の最初の応答に AI 注意書きを1通添える（`lastDisclaimerMonth`）。

**安全（2026-07-26〜）**: `resolveFreeSafety`（正規表現のみ・**LLM 補完分類は呼ばない**）で分類し、
`crisis` は **AI を1回も呼ばず**に固定文（公的窓口つき）を返し、`aiSafetyFlags` へ記録＋運営2人へ通知する。
`concern` はモデルを変えず、末尾に大人へつなげる一文をコード側で付与する。

**モデル**: env `GEMINI_MODEL`（既定 `gemini-3.1-flash-lite`）。API キーは `GEMINI_API_KEY_LINE_AI` → `GEMINI_API_KEY` の順。
⚠️ `free` は既定で**常に最安モデル**。唯一の例外が `LLM_MODEL_FREE_COUNSEL`（悩み相談だけ1段上げる env オプトイン・**既定は未設定**）。

**設計**: `.steering/20260726-free-ai-chat-improvement/`（要求・設計・タスク）

**品質保証（2026-07-19〜）**: プロンプトの正本知識は `functions/src/__tests__/aiChatPrompt.test.ts`（静的・vitest）で検査。プロンプトを変更したら `npx tsx scripts/eval-ai-chat.ts`（Gemini 実応答のライブ評価・13ケース）を必ず回す。ユーザー向け文言全般の統一基準は **`docs/message-copy-guidelines.md`（正本）**。

### ⚠️ 機能を変えたら、同じ作業のうちに AI の知識も直す（2026-08-15 ルール化）

**生徒から見える仕様を足す・変える・やめるときは、`aiChatPrompt.ts` の更新までが1つの作業。** 別作業に回さない。AI は3,000人の窓口なので、**知識が古いまま＝全員に誤案内が続く**。

1. `functions/src/aiChatPrompt.ts` を直す（主な機能 / 操作のしかた / 料金 / 応対例）
2. `functions/src/__tests__/aiChatPrompt.test.ts` に**その事実を固定するテスト**を足す
3. **やめた機能は「消す」だけでなく「いまは無い」と書く**（生徒の記憶のほうが残るため）
4. `npm run ai-qa` を通してから `lineWebhook` をデプロイ

⚠️ つづもんBot（`TSUDUMON_SERVICE_KNOWLEDGE`）と LPチャット（`tsudumonLpChatCore.ts`）も同じ事実を持つ。**片方だけ直すとそこで食い違う。**

実例（2026-08-15 に発見）: つづもんの新規受付を 2026-08-06 に止めたのに、一問一答のプロンプトだけ「月額1,280円。くわしくは tsudumon.jp」と**売り続けていた**。詳細は `docs/message-copy-guidelines.md` §5.1。

**マルチモーダル（画像・音声）**: LINE の image / audio メッセージは実体がイベントに載らないため、`api-data.line.me/v2/bot/message/{id}/content`（外部提供は `originalContentUrl`）からバイナリを取得し base64 で Gemini に渡す（`handleMediaMessage`）。
- 画像 → `image/jpeg`。**flash-lite で確実に動作**。
- 音声 → `audio/mp4`（LINE は m4a）。**60秒超はダウンロード前に断る**（課金ゼロ）。flash-lite の音声対応・MIME は実機検証の上で運用。NG なら full flash 系へ `GEMINI_MODEL` 切替。
- 取得8MB上限。取得・解析失敗時はフォールバック文で webhook（200）を維持。
- メディアもテキストと同じ**1日40回枠**で計上。履歴には base64 を残さず `[画像を送信]` / `[音声を送信]` マーカーのみ保存。

**直近の出題問題の認識**: 問題を送る各経路（`selectAndSendQuestion` / `handleWeakReview`）で `users/{uid}.lastQuestion`（id / topic / text / choices / correctChoiceId / explanation のスナップショット）を保存し、`buildSystemPrompt` が文脈に注入する。これでユーザーが「さっきの問題」「なんで？」と聞くと AI が正解・解説込みで答えられる。**新しい問題の送信経路を増やしたら `buildLastQuestionSnapshot` の書き込みも追加する**こと（`buildQuestionMessage` を呼ぶ箇所が目印）。

**記憶（2026-08-06〜・無料にも開放）**: 「数回前の話を忘れる」がユーザー体感の最大の不満だったため、無料の記憶を2層にした。

| 層 | 実体 | 保持 | コスト |
|---|---|---|---|
| 短期（直近ウィンドウ） | `users/{uid}.aiChat.history` | **20ターン**（10から拡大） | 入力 +約1,500トークン＝**+¥0.06/ターン** |
| 長期（全会話アーカイブ） | `aiThreads/{uid}/segments/{seq}`（`appendTurn`） | **消さずに永続保存** | 1ターン 1read+1write（3,000人ぶんで月¥1未満） |

| 想起（長期記憶の引き出し） | `aiRecallCore` + `aiThreads/{uid}/digests` | **1日1回まで**（`canRecallToday`） | トリガー時のみ・digests は `limit 20` |

> **保存は安く、想起が高い。** だから「覚えておくこと」は無料にも開放し、差をつけるのは「思い出す深さ」。無料は**1日1回**、有料は毎ターン判定。記憶が貯まっていないと将来プレミアムを始めても思い出す中身が無いので、**今から貯め始めること自体に価値がある**。
>
> **想起の流れ**: ①`canRecallToday` で当日未使用か（Firestore を触る前に判定）→ ②`detectRecallIntent` で「前に話した◯◯」等の参照表現を決定論で検出（**当たらなければ Firestore に一切触らない**）→ ③`loadDigests`（要約索引・最大20件）を照合 → ④選ばれた**最大2セグメントだけ** `doc().get()` で原文を引く → ⑤`buildRecallContext` でプロンプトへ。
>
> **要約（索引）の生成**: 返信後に `aiDigest.generatePendingDigests({ tier:'free' })` が走る。セグメントは100メッセージ（＝50ターン）で閉じるので、ふつうの無料ユーザーではめったに発生しない（発生しても最安モデルで1回 約¥0.5）。**これが無いと `aiThreads` に貯めても引き当てられない。** free は `uid` を渡さず全体キャップだけに計上する（ユーザー予算を持たないため）。

**公式LINE（webhook）での学習との連動（2026-08-06〜）**: AI の履歴には**チャットのやり取りしか入らない**ため、ユーザーが今日の1問・もう1問・苦手を復習で解いても、AI は「直近に出した問題1件」しか知らず**解いたのか・合っていたのかすら分からなかった**。`aiLearningContextCore.ts` で2つを文脈へ橋渡しする（**追加 read/write ゼロ**）。

| 何 | 出どころ | 書き込み |
|---|---|---|
| 直近の学習イベント（いつ・どの単元・正誤・最大10件/14日） | `users/{uid}.aiEvents` | `onAnswerCreated` の**既存 transaction の `tx.set` に相乗り**（write 増ゼロ） |
| ニガテ／得意な単元（正答率つき） | `users/{uid}.stats.byTopic`（既存集計） | **書き込み不要** |

> 3問以上解いた単元だけを対象にする（1〜2問の偶然でニガテと決めつけない）。プロンプトでは「ここに無いことは知らない・解いていない問題を解いたことにしない」と明示する（2026-07-19 の“実行したフリ”事故の再発防止）。
> **新しい学習経路（別の解き方・別の教材）を足したら `appendAiEvent` の記録も足す**こと。

**AI チャットの入口（2026-08-06〜）**: AI は「コマンドに当たらなかった自由文」のフォールバックとして実装されているため、**存在に気づかない人が大半**だった（利用 591UU / 3,638人＝**16%**）。学習の 76.6% が始まる**回答後カード**（`buildPostAnswerNextStepFlexMessage`）に「🤖 AIに質問する」ボタンを追加し、postback `type=ai_intro` が `handleAiIntroPostback` で「何ができるか＋質問例チップ」を返す。チップは `message` アクションなので押すとその文が送信され、通常の AI 経路に流れる。**reply なので配信枠もコストも増えず、この時点では LLM も呼ばない。** 効果は funnel `ai_intro_tap`（context: src）で測る。

**会話からの操作（2026-08-06〜・第一段階）**: 実会話の最大の損失は「**AI が正しく操作を案内しても、ユーザーがその操作をしない**」ことだった。従来 Quick Reply は**ユーザーの発話**だけを見ていたため、「テストが近いんだけど何すればいい？」→ AI が『出題範囲設定で決めよう』と案内しても、発話に「範囲」が無くボタンが出なかった。`aiChatQuickReply.buildIntentQuickReply(userText, urls, modelText)` が **AI の応答も見て**、実在するボタン名（`MODEL_ACTION_RULES`）が書かれていればそのボタンを出す（AI 由来を先頭に、最大3件）。
- ⚠️ **AI 応答側は「実在するボタン名をそのまま書いたとき」だけ拾う。** 発話と同じ緩い正規表現をかけると、説明文の「問題」などで誤爆する（テストで固定）。ボタン名は `aiChatPrompt` のサービス知識の表記と揃えること。
- ⚠️ 実行するのは**既存の postback ハンドラ**。AI が直接 Firestore を書くことは無いので、「範囲設定は確認タップ必須（誤設定＝配信ゼロ）」という方針を満たしたまま会話から操作へつなげられる。**真の function calling（AI がツールを実行）は未実装。**

**AI 利用の計測（2026-08-06〜）**: `users/{uid}.aiChat.count` は JST 日付が変わるたび 0 に戻る（＝最終利用日ぶんしか残らない）ため、「7月の呼び出し 1,641回」のような集計は**すべて下限値**にしかならず改善効果を測れなかった。リセットされない **`aiChat.totalCount`（通算・`FieldValue.increment`）** と **`aiChat.firstChatAt`（初回利用日）** を追加した（**同じ set に相乗り＝write 増ゼロ**）。⚠️ 2026-08-06 より前から使っている人には `firstChatAt` が付かない（`totalCount` もその時点からの積算）。月次は `monthCount` を見る。

**AI チャットボットの設定ページ（2026-08-06〜）**: 生徒が **AIの名前 / 呼んでほしい名前 / 話し方（4種） / 好きなこと / 目標 / 知っておいてほしいこと** を自分で決められる。

| 項目 | 場所 |
|---|---|
| ページ | `src/pages/AiSettingsPage.tsx`（ルート **`/ai`**・LINE版アプリ） |
| 保存先 | `users/{uid}.aiProfile`（firestore.rules の保護フィールドではないので本人が直接書ける） |
| 認証 | **LIFF ではなく LINE Login OAuth**（`/welcome?next=/ai`）。`/scope` と同方式 |
| 反映 | `aiProfileCore.buildFreeProfilePrompt` → `buildSystemPrompt` |
| URL 定数 | `lineWebhook.AI_SETTINGS_URL`（env `LINE_AI_SETTINGS_URL` で上書き可） |
| 入口 | ①「設定・サポート」flex の「🤖 AIの設定」 ②AI からの**初回応答に1回だけ**付く Quick Reply（`aiChat.personaPromptedAt`） |
| 検証用 | `node scripts/_send-ai-settings-admin.mjs [userId]`（既定は管理人へ push） |

- ⚠️ **`persona` が既定（`friendly`）のときは注入しない。** 設定ページは未選択でも `friendly` を保存するため、弾かないと「何も変えていない人」全員に毎ターン約60トークン載る。
- ⚠️ **2026-08-06 まで無料Botは `persona` / `aiName` を無視していた**（「スタ先生で口調固定」のため）。いまは**明示指定があるときだけ**本体プロンプトの既定を上書きする。
- ⚠️ 検証の正本はサーバー側 `aiProfileCore.validateProfilePatch`。`src/utils/aiProfile.ts` は**ブラウザ用の写し**なので、上限値・禁止語・個人情報フィルタを**必ず一致させる**。
- ⚠️ **ページの反映には `dist-line` のデプロイ（Vercel への push）が必要**。Functions だけデプロイしても `/ai` は 404 のまま。

**公式LINEが送ったものとの「順番」（2026-08-06〜）**: AI の会話履歴には**チャットのやり取りしか入らない**ため、

```
〔生徒の発言①〕→〔公式LINEが問題を配信〕→〔生徒の発言②〕
```

という流れで AI には配信が見えず、**②を①の続きと誤解**していた（実際は②は届いた問題についての発言であることが多い）。`lastQuestion.sentAtMs`（配信時刻）と `aiChat.lastChatAt`（AIの最終返信）を比べ、**配信のほうが後なら**「いまのメッセージはこの問題についての可能性が高い」とプロンプトで明示する（決めつけないよう釘も刺す）。**新しい問題の送信経路を足したら `sentAtMs` の記録も必ず入れる**こと。

**インターネットで調べる（2026-08-07〜・無料にも提供）**: 分からないこと・自分の知識が古いかもしれないことを AI が調べられる（`aiWebSearch.searchWeb` = Gemini の Google 検索グラウンディング）。

| 項目 | 内容 |
|---|---|
| 発火 | 無料に function calling は入れていないので、**AI に応答へ `[[SEARCH: 言葉]]` と書かせ**、コード側が拾って実行する（`aiSearchCore.extractSearchRequest`） |
| 流れ | 生成 → マーカー検出 → 検索(12秒上限) → 検索結果を文脈に足して**もう一度だけ**生成 |
| 上限 | ①1人 **3回/日** ②全体 **3,000回/月**（`AI_SEARCH_USER_DAILY_CAP` / `AI_SEARCH_GLOBAL_MONTHLY_CAP`） |
| ティア切替 | `AI_SEARCH_TIER=free`（既定）/ `premium` / `off` |
| 計上 | `aiCostStats/{YYYY-MM}.searchCount` と `.searchByDay`（`aiCostStore.recordSearch`） |

- **料金**: グラウンディングは **月5,000回まで無料**、超過後 $14/1,000回（約 ¥2.2/回）。出典 https://ai.google.dev/gemini-api/docs/pricing （確認日 2026-08-06）。全体上限3,000はこの無料枠の手前に置いている（**1リクエストが複数クエリを発行しうる**ため 1:1 で見ない）。
- ⚠️ **教科の学習内容そのものは検索させない。** 教材の説明のほうが正確で、生徒の学習と噛み合う（つづもんの実運用で確認済み）。プロンプトで「迷ったら調べない」と明示し、テストで固定している。
- ⚠️ **replyToken は60秒**。生成→検索→再生成で最悪25秒ほど使うので、この経路にさらに外部呼び出しを足さないこと。
- ⚠️ マーカーは**検索する/しないに関わらず必ず本文から取り除く**（生徒に見えると意味不明）。

**記憶の閾値（2026-08-07 修正）**: `aiThreadStore.SEGMENT_MAX_MESSAGES` を 100 → **40**（＝20ターン）に変更。要約索引（digest）は**セグメントが閉じたときだけ**作られるため、100 のままでは 50ターン到達者が必要で、実測 **0人**＝想起が一度も発火していなかった。直近ウィンドウ（20ターン）を押し出された直後から思い出せるようにした。

**`PREMIUM_HISTORY_TURNS`（2026-08-07 修正）**: 10 → **20**。無料だけ 10→20 に広げた結果、一時的に「課金者のほうが記憶が短い」状態になっていた（当時 `plan === 'premium'` は0人で実害なし）。**無料を下回らせない**ことをテストで固定した。

## オンボーディングは「1画面1アクション」（2026-08-08 変更）

```
友だち追加 → あいさつ ＋ 学年選択（カード1枚）
学年を選ぶ → おためし1問（1枚。答える or「あとで」）
           → 教科選択（1枚）
教科を選ぶ → 時刻選択（1枚）→ 完了
```

⚠️ **同じ reply に選択カードを2枚入れない。** 2026-07-03〜08-08 は最初の reply に「おためし1問」と「学年選択」を同時に入れており（登録より先に成功体験を作る狙い）、**片方が見落とされて学年が設定されないまま進む**事故が起きていた。学年は出題に必須なので影響が大きい。

- 並べ替えの根拠（実測 3,952人）: **学年を選んだ人の99.1%が教科まで到達**（離脱3.1%）。おためしを学年の後ろへ動かしても取りこぼしは小さく、「登録より先に成功体験」もほぼ保てる。
- おためし1問には **「あとで（教科をえらぶ）」** を必ず置く（postback `sample_skip`）。これが無いと、答えなかった人がそこで止まる。
- `sample_answer` / `sample_skip` はどちらも `firstMissingStep` で**欠けているステップへ**進む（常に step1 へ戻さない）。
- 効果測定: おためし1問のタップ率は funnel `sample_question_answered`、完了率は上のファネルを再取得して比較する（`scripts/_ai-users-count.mjs` と同じ count 集計の書き方）。

## ⚠️ オンボーディングの完了判定は3つ揃って初めて（2026-08-08 修正）

友だち追加直後の reply では「おためし1問」と「学年選択」を**同時に送る**ため、生徒がおためしだけ触って学年を飛ばすことがある。この前提が崩れたときに**自力で直せない**造りになっていた。

| 場所 | 誤り | 結果 |
|---|---|---|
| `lineWebhook.isInitialSetupComplete` | `preferredHour` **だけ**で完了と判定 | 学年が欠けた人が学年カードを押しても `handleSelectGradePostback` の「設定済みなら拒否」に当たり、**保存されず**「すでに登録済みだよ」と返る（＝二度と設定できない） |
| `remindIncompleteOnboarding` | 同上で `onboardingState: 'complete'` にしてスキップ | **リマインドの対象からも永久に外れる** |

判定は **`functions/src/onboardingSetupCore.ts`（純粋・テスト済み）に集約**した。`isSetupComplete`（学年・教科・時刻が3つとも）と `firstMissingStep`（最初に欠けているステップ）を両方から使う。

- おためし1問の回答後は**欠けているステップから再開**する（常に step1 へ戻すと、教科まで進んだ人を学年選択に引き戻して混乱させる）。
- ⚠️ **教科はホワイトリストで縛らない。** 新教科を足したときに「設定済みなのに未完了扱い」になると、同じ詰まり方が再発する。
- 実害は本番で1人（3,948人中）が「教科と時刻はあるのに学年が無い」まま完了扱いで止まっていた。
- **新しく「設定済みか」を判定する箇所を書くときは、必ず `onboardingSetupCore` を使う**こと。

## 教材画像（2026-08-10）

> 📐 **正本は `docs/material-image-guidelines.md`。教材画像を作る/直すときは必ず先に読む。**
> セットの流れ（問題提起→深める→結論→暗記）・キャラ・デザイン・生成手順・**事故の記録**をまとめてある。

**全教科・全学年（326単元・約1,630枚）へ広げる前提のフォルダ構成（2026-08-10）**:

| 場所 | 中身 | git |
|---|---|---|
| `materials/_shared/` | 共通ルール（STRUCTURE / CAST / DESIGN / 教科別）。**ここだけ直せば次の生成から全単元に効く** | ✅ |
| `materials/<data/content と同じパス>/` | `meta.json` ＋ 本文だけの `01.md〜`。**共通ルールは書かない** | ✅ |
| `out/materials/<同じパス>/NN.png` | 画像（約3.2GBになるので **`.gitignore`**。ブリーフから作り直せる） | ❌ |
| `materials/_archive/` | 試作フェーズの記録（配信には使わない） | ✅ |

```bash
node scripts/material-status.mjs --todo      # 次に作る単元（正答率の低い順）
node scripts/material-build.mjs <単元パス>   # 合成→文字チェック→生成（3回まで再試行）
node scripts/material-index.mjs              # 確認ページを生成（手書き禁止）
node scripts/material-manifest.mjs           # 目録（何がそろっていて何が欠けているか）
node scripts/upload-material-images.mjs      # JPEG化して Storage へ→単元→URL の索引を再生成
```

**配信の入口（2026-08-15）**: 回答後の「つづけて学ぼう」に **「🖼 イラストで流れを確認」**。
**画像が全枚そろっている単元にだけ**出る。**reply なので配信枠を消費しない**。
**無料は1日2つの分野まで**（`users/{uid}.materialView`）・**プレミアムは無制限**。
⚠️ 数えるのは**回数ではなく分野の数**。同じ分野の見直しは何度でもできる（届くのは同じ画像なので、枠を使わせると取り上げているだけになる）。
判定は `functions/src/materialCarouselCore.ts`（純粋・テスト済み）、
索引は `functions/src/generated/material-carousel-index.generated.ts`（生成物）。
⚠️ **画像を作り足したら `upload-material-images.mjs` を再実行するまで配信に出ない。**

- ⚠️ **ブリーフに共通ルールをコピーしない。** 以前はコピー方式で、ルールを直すたびに全ブリーフへ再展開が必要だった（1セッションで6回発生）。いまは `material-build.mjs` が生成時に差し込む。
- ⚠️ **Windows の codex は `codex.cmd`**。子プロセス起動に `shell: true` が要る（無いと ENOENT で毎回失敗する）。

要点だけ再掲:
- **1セット＝問題提起1枚＋深める数枚＋結論1枚＋暗記1枚**（枚数は増減可）。**1枚の中で問題提起→結論を完結させない**（考える前に答えを見てしまう）。
- **1セットに登場するキャラは1人だけ**（メインは単元ごとに変える）。顔の画風をぶらさない。
- **「覚えるのはこれだけ」と言い切らない**→「まずはこの2つから」。絞るのはよいが、言い切ると "これ以外は出ない" と誤解される（`docs/message-copy-guidelines.md` §4）。
- 素材は必ず `data/content/` の問題バンクから取る。単元は `docs/operations/log-snapshots/2026-08-10-topic-accuracy.md` の正答率から選ぶ。
- ⚠️ **生成後は必ず1枚ずつ目で見る。** 実際の誤り（金閣寺／ビッグベン／別言語混入）は全部、目視でしか見つからなかった。

**教材の画像は Flex Message の carousel で送る。画像メッセージ（`type: image`）は使わない。**

| | Flex カルーセル | 画像メッセージ |
|---|---|---|
| 複数枚を1通に | ✅ 最大12バブル | ❌ 1枚ずつ |
| 配信枠の消費 | **1通**（枚数に関係なく） | 枚数ぶん |
| タップで拡大 | ❌ できない | ✅ できる |
| 保存のしやすさ | 標準ビューアを経由しない | ⚠️ **保存ボタンが1タップ** |

- ⚠️ **拡大できないので、1枚に情報を詰めない。** 拡大したくなる密度になったら、それは詰めすぎのサイン＝**枚数を分ける**。
- ⚠️ hero に外部URLの `action` を付けない。Storage の恒久URLを踏ませると、URLの流出・バケット構造の露出を招くわりに、得られるのは画像1枚の表示だけで割に合わない。
- スクリーンショットは防げないと割り切っている。それでも画像メッセージを避けるのは、**原本PNGがそのまま保存・再配布される**のとスクショとでは差があるため。
- **配信枠が効く**: 8月は9日時点で17,025通（月末見込み58,642通）と逼迫。カルーセルなら4枚で1通なので、同じ内容を1/4の枠で届けられる。
- 実装の見本: `scripts/_send-carousel-demo-admin.mjs`（`buildBubble` がページ表示「1/4」・最後のカードだけ行動ボタン・それ以外は「→ スワイプでつぎへ」）。

## 月末ふり返りレポート（AI 学習分析）

その月の `answers`（解いた問題）を集計して、得意・ニガテ・頑張ったことを **Gemini で中学生向けのふり返りメッセージ**にして届ける機能。チャットボットの仕組み（`generateGeminiText` / 口調ルール）を再利用する。

- **フロー**: 月末に招待 push（ボタン付き flex）→ ユーザーがタップ → postback `type=monthly_report&month=YYYY-MM` → `monthlyReport.handleMonthlyReportPostback` が当月 answers を集計（`monthlyReportCore.aggregateMonthlyReport`）→ Gemini → **reply（配信枠ゼロ）**。
- **コスト規律**: answers はその月の範囲＋`limit(500)` の1クエリのみ。同月レポートは `users/{uid}.monthlyReport`（month / text / generatedAt）にキャッシュし、再タップ時は Gemini を呼ばない。回答数が `MIN_ANSWERS_FOR_REPORT`(5) 未満の月は AI を呼ばず案内文。
- **関連ファイル**: `monthlyReportCore.ts`（純粋集計・テスト済み）/ `monthlyReportPrompt.ts`（システムプロンプト）/ `monthlyReport.ts`（postback ハンドラ＋招待 flex ビルダー）/ `sendMonthlyReportInvite.ts`（cron）。postback は `lineWebhook.handlePostback` で dynamic import。
- ⚠️ **cron `sendMonthlyReportInvite` は未デプロイ（2026-06-19 時点）**。本体・index.ts export は存在するが、本番には出していない（孤児ではない＝一度も作成していない）。本番投入すると **月の最終日 JST 17:00 に「当月回答した全ユーザー」へ招待 push（配信枠を消費）**。アームする前にユーザー承認を取ること。動作確認は管理人だけに手動送信する `scripts/_send-monthly-report-invite-admin.ts` を使用。

## LIFF「じっくり学ぶ」の学習データフロー

LIFF 内インライン学習体験（暗記カード / クイズ）と LINE 公式の毎日配信 / 追加で解く / 苦手復習 は、**同じ source（`data/content/{subject}/{folder}/*.json`）から派生する 2 系統のデータ**を使う:

```
data/content/history/{folder}/{topic}.json   ← source of truth
  ├─ flashcards: 暗記カード本体
  └─ quiz.questions: 4 択問題本体
        │
        ├── generate-line-study-content.ts
        │     → src/data/generated/line-study-history-g{1,2,3}.generated.ts
        │     → LIFF「じっくり学ぶ」が grade 別に動的 import（lazy chunk）
        │
        └── sync-questions-from-content.ts
              → Firestore `questions` collection（topic = topic.name 細かい名前）
              → webhook の毎日配信 / 追加で解く / 苦手復習が利用
              → users/{uid}.testScope.topics と一致比較
```

**重要**: testScope.topics は **`data/content/` 由来の `topic.name`**（細かい日本語、例: "旧石器時代と縄文時代"）であるべき。webhook は Firestore `questions.topic` と完全一致比較するため、**問題を追加・編集したら必ず両方を同期する**。
（範囲設定ページ `TestRangePage`〔ルート `/scope`〕は `data/content` 由来の `line-scope-index.generated.ts` を単元候補に使うので、ここで保存される topic.name は `questions.topic` と一致する。**単元を追加・編集したら scope index も再生成する**。）:

```bash
# JSON を編集したら 4 つ実行（順序重要: sync の後に question-index）
npx tsx scripts/generate-line-study-content.ts          # LIFF「じっくり学ぶ」用 generated TS を更新
npx tsx scripts/generate-line-scope-index.ts            # 出題範囲設定ページの単元候補を更新
npx tsx scripts/sync-questions-from-content.ts          # Firestore questions に反映（要 gcloud ADC）
npx tsx scripts/generate-line-question-index.ts         # 出題用 ID インデックス（read 削減）を再生成。sync の後に実行（要 gcloud ADC）
```

> ⚠️ **出題の read 削減（2026-06-27）**: webhook の出題（`selectAndSendQuestion`）は従来「出題のたびに `questions` を subject×grade で全件 read（1 回 約200〜660 read）」していた（read 課金=レガシー "App Engine" SKU の主因。1 日 20〜50万 read）。現在はビルド時生成の **`functions/src/generated/line-question-index.generated.ts`（`QUESTION_INDEX`= subject×grade 別の `[id, topic]` 一覧）** からメモリで候補を絞り、**選んだ 1 件だけ `doc().get()`** する（1 出題 約1 read）。このインデックスは **ライブ Firestore `questions` から生成**するので、必ず `sync-questions-from-content.ts` の後に `generate-line-question-index.ts` を実行すること。index が未生成/不整合のときは旧フルスキャンに自動フォールバックして必ず 1 問配信する（`selectQuestionByFullScan`）。

短い指示でリクエスト可能:
- 「問題を Firestore に同期して」「クイズを反映」「sync-questions」 → `sync-line-questions` スキルが起動

### 学年フォルダの対応

| 学年 | data/content/history のフォルダ |
|------|------------------------------|
| 中1 | 01-history-basics / 02-ancient-world / 03-japanese-origins / 04-ancient-state / 05-warrior-kamakura / 06-medieval-world |
| 中2 | 07-early-modern / 08-edo-establishment / 09-modern-era / 10-bakumatsu / 11-meiji-early / 12-meiji-late |
| 中3 | 13-ww1-japan / 14-taisho-democracy / 15-showa-crisis / 16-ww2-japan / 17-postwar-japan / 18-cold-war-era / 19-modern-world |

両 generator 側にも同じ対応マップがあるので、新規フォルダを足したらどちらも更新する。

### Firestore `questions` collection の同期 ID 規則

- 新ソース由来（data/content）: `q-history-{topicId}-{questionId}`、`syncSource: "content-history-v1"`
- 旧ソース由来（data/line-questions/*.json）: `q-{subject}-g{grade}-{NNN}`、topic は粗いカテゴリ
- 両方が `questions` collection に共存。testScope を設定すると新ソース側だけがマッチする
- 古いものを掃除する場合は `manage-line-questions.ts` で delete

## 開発プロセス

### 初回セットアップ

1. このテンプレートを使用
2. `/setup-project` で永続的ドキュメント作成(対話的に6つ作成)
3. `/add-feature [機能]` で機能実装

### 日常的な使い方

**基本は普通に会話で依頼してください:**

```bash
# ドキュメントの編集
> PRDに新機能を追加してください
> architecture.mdのパフォーマンス要件を見直して
> glossary.mdに新しいドメイン用語を追加

# 機能追加(定型フローはコマンド)
> /add-feature ユーザープロフィール編集

# 詳細レビュー(詳細なレポートが必要なとき)
> /review-docs docs/product-requirements.md
```

**ポイント**: スペック駆動開発の詳細を意識する必要はありません。Claude Codeが適切なスキルを判断してロードします。

## ドキュメント管理の原則

### 永続的ドキュメント(`docs/`)

- 基本設計を記述
- 頻繁に更新されない
- プロジェクト全体の「北極星」

### 作業単位のドキュメント(`.steering/`)

- 特定の作業に特化
- 作業ごとに新規作成
- 履歴として保持