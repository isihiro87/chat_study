# Stripe 商品作成手順: チャットでスタディ プレミアムコース（月額480円）

作成日: 2026-09-08。プレミアム再開（「毎日1問が届く」だけのプラン・月額480円税込）のために、
Stripe Dashboard（**本番モード**）で商品と価格を作り、Functions に配線するまでの手順。
根拠にしたコードは各所に `file:line` で示す。**未確認** と書いた項目は Dashboard / 実環境で要確認。

> 前提知識（正本）: `docs/operations/premium-dormant-inventory.md`（休眠資産と再開チェックリスト）、
> `docs/ideas/premium-480-daily-pricing-2026-09.md`（480円の妥当性メモ）、
> `functions/src/stripeProductTag.ts`（同一 Stripe アカウント相乗りの振り分け設計）。

## 0. いまの配線（コードで確認した事実）

| 項目 | 事実 | ソース |
|---|---|---|
| 現行の申込経路 | 子が LINE で「おうちの人にわたす」カードを発行 → 保護者が `https://www.chatstudy.jp/parents/?t=…` を開く → `premiumParentCheckout`（HTTP onRequest・asia-northeast1）が Checkout Session を作る | `src/pages/ParentCheckoutPage.tsx`（`FN_BASE`＋`/premiumParentCheckout`）、`functions/src/premiumParent.ts` |
| 受付スイッチ | env **`PREMIUM_SIGNUP_OPEN=true`** で開く（未設定＝閉）。閉じていると 410 `signup_closed` | `functions/src/premiumInvite.ts:32`、`premiumParent.ts`（`premiumParentCheckout` 冒頭） |
| 使う price env | **`STRIPE_PREMIUM_PRICE_480`**（2026-09-08 に 680 から切替。未設定なら 503 `not_configured` で止まる＝680 へフォールバックしない） | `functions/src/premiumParent.ts`（`premiumParentCheckout`） |
| 旧 LIFF 経路 | `createStripeCheckoutSession` は `PREMIUM_FLOW_ENABLED=false` のまま（410）。通常価格の定数と env だけ 480 に揃えた。**再開の主経路ではない** | `functions/src/createStripeCheckoutSession.ts:25,31-38,112-116` |
| 秘密鍵 | `STRIPE_SECRET_KEY`（プレミアム系）。つづもんは `STRIPE_TSUDUMON_SECRET_KEY`（別変数・同一アカウント） | `functions/.env` の変数名のみ確認 |
| Webhook | `stripeWebhook`（asia-northeast1）。署名は `STRIPE_WEBHOOK_SECRET`。処理するイベント: `checkout.session.completed` / `customer.subscription.created` / `customer.subscription.updated` / `customer.subscription.deleted`。**`invoice.paid` は未処理（`ignored` で 200 を返す）** | `functions/src/stripeWebhook.ts:337-422` |
| 振り分け（プレミアム側） | **opt-out**: `metadata.product === 'tsudumon'` だけ素通し。**タグ無し・その他のタグは全て処理する** | `functions/src/stripeWebhook.ts:315-326` |
| 振り分け（つづもん側） | **opt-in**: `product === 'tsudumon'` 以外（タグ無し含む）は処理しない | `functions/src/tsudumonStripe.ts:758-770` |
| 権利付与で書く Firestore | `users/{uid}`: `plan:'premium'` / `planSource:'paid'` / `richMenuType:'premium'` / `stripeCustomerId` / `stripeSubscriptionId` / `paidStartedAt` / `lockedMonthlyPrice`（metadata にあれば） / `premiumUntil`＋`currentPeriodEnd`（`current_period_end` が取れたときだけ） / `cancelAtPeriodEnd` / `subscriptionStatus`。解約完了で `plan:'free'` / `planSource:null` / `paidEndedAt` | `functions/src/stripeWebhook.ts:192-219, 265-275` |
| uid の決め方 | `metadata.uid` → `client_reference_id` → `metadata.lineUserId` の順。保護者経路は **子の uid** を `client_reference_id` と `metadata.uid` に載せる | `stripeWebhook.ts:91-106`、`premiumParent.ts`（`buildPremiumParentCheckoutParams`） |
| プレミアム有効判定 | `plan==='premium'` かつ `premiumUntil` が未来（**`premiumUntil` が無い場合は有効扱い**） | `functions/src/premiumAccess.ts:36-59` |

✅ **`premiumUntil` の Stripe 同期は 2026-09-08 に修正済み**（旧: 既知バグ）。
以前は `customer.subscription.*` ハンドラがトップレベルの `obj.current_period_end` を直読みしていたが、
現行 API（2025-04-30.basil 以降・このアカウントは `2026-04-22.dahlia`）では `items.data[].current_period_end`
に移っており常に `undefined` で、`premiumUntil` が書かれず「無い＝有効」で通り続ける＝解約予約後も
期末で切れない状態だった。現在は新旧両形を読む純粋関数
`functions/src/stripeSubscriptionFields.ts` の `extractSubscriptionPeriodFields()` に集約している。§7.2 参照。

## 1. 商品（Product）を作る

Dashboard → 商品カタログ → **＋商品を追加**（右上で「本番モード」になっていることを確認）。

| 入力欄 | 入力値（コピペ用） |
|---|---|
| 名前 | `チャットでスタディ プレミアムコース` |
| 説明 | `公式LINEで中学生向けの一問一答が毎日1問届くプレミアムコースです。月額制・いつでも解約できます。` |
| 画像 | 任意（`public/images/premium/` の画像を流用可・未確認） |
| 税コード | **サービス（一般）** — 「General - Services」`txcd_20030000`（Stripe Tax を使わないなら未設定でも可・未確認） |
| 明細書表記（statement descriptor） | `CHATSTUDY PREMIUM`（半角英数・18文字・22文字以内） |
| 単位ラベル | 空欄 |
| **メタデータ**（必須） | キー `product` ／ 値 `chatstudy_premium` |

- 説明文は Checkout 画面・領収書・請求書に出る前提で 1〜2 文にしてある。
- **メタデータ `product=chatstudy_premium` は必須。** コード側の定数
  `CHATSTUDY_PREMIUM_PRODUCT_TAG`（`functions/src/stripeProductTag.ts`）と同じ値。
  Checkout 作成時にも Session / Subscription の metadata に同じタグを載せるので、
  商品側に付けるのは「Dashboard で手作業サブスクを作ったときも同じ振り分けに乗せる」ための保険。
- 旧商品「チャットでスタディ 月額プラン」（680 / 980 円の price）は**触らない**
  （既存サブスクが残っていた場合の継続課金・解約イベントに必要）。
  新プランの誤選択防止として、旧 price を Dashboard で **アーカイブ**しておくとよい（削除はしない）。

## 2. 価格（Price）を作る

同じ商品の「価格を追加」で:

| 入力欄 | 入力値 |
|---|---|
| 価格モデル | 標準の価格設定（Flat rate） |
| 金額 | `480` |
| 通貨 | `JPY` |
| 課金 | **継続（Recurring）** |
| 請求期間 | **月次（Monthly）** |
| 税の扱い（Tax behavior） | **税込（Inclusive）** ← 表示・LP・特商法表記が「480円（税込）」のため |
| 価格の説明 / ニックネーム | `プレミアムコース 月額480円（毎日1問）` |
| ルックアップキー（lookup key） | `premium_daily_480` |
| 無料トライアル | **なし**（現行プランに体験は無い。Checkout 側でも `trial_period_days` を付けない） |

作成後に表示される **`price_…`** を控える（§3）。

## 3. 作成後に控える値と Functions への反映

控える値:

| 値 | 使い先 |
|---|---|
| **price ID**（`price_…`） | `functions/.env` の `STRIPE_PREMIUM_PRICE_480=` |
| product ID（`prod_…`） | 記録用（コードは price ID しか使わない）。本書の末尾か `premium-dormant-inventory.md` の Stripe 表に追記 |

`functions/.env` に 1 行追加（値は貼り付け。`.env.example` はこのリポジトリに存在しない）:

```
STRIPE_PREMIUM_PRICE_480=price_XXXXXXXXXXXXXXXX
```

`STRIPE_PREMIUM_PRICE_680` / `_980` はそのまま残す（旧 LIFF 経路が 680 を必須チェックしている
`createStripeCheckoutSession.ts:116`。消すと 500 になる）。

デプロイ（`firebase login` は不要。gcloud ADC で可）:

```bash
gcloud auth application-default login   # 未実施なら
cd functions && npm run build && cd ..
FUNCTIONS_DISCOVERY_TIMEOUT=600 firebase deploy \
  --only functions:premiumParentCheckout,functions:premiumInviteView,functions:premiumInviteCreate,functions:stripeWebhook,functions:createStripeCheckoutSession,functions:lineWebhook
```

- 全体デプロイ（`--only functions`）は Instagram シークレット未登録で止まる（CLAUDE.md 既知）。対象を絞る。
- `.env` は Firebase CLI が関数ごとに焼き込むため、**env を変えたら対象関数を再デプロイ**しないと反映されない。
- `stripeWebhook` は `lineWebhook.ts` の `buildPaidStartedFlexMessage` を取り込むので、今回の型変更
  （480 対応）を含めて `stripeWebhook` 自体を再デプロイする。

## 4. Webhook の確認

Dashboard → 開発者 → Webhook で、プレミアム用エンドポイントを開く。

- URL: `https://asia-northeast1-chatstudy-63477.cloudfunctions.net/stripeWebhook`
  （`ParentCheckoutPage.tsx` の `FN_BASE` と `index.ts:35` の export から導出。Dashboard の登録値は**未確認**）
- 署名シークレット（`whsec_…`）が `functions/.env` の `STRIPE_WEBHOOK_SECRET` と一致していること（値は見ずに、ローテーションしていないかだけ確認）。

**有効にするイベント**（コードが処理するもの）:

| イベント | 役割 | コード |
|---|---|---|
| `checkout.session.completed` | 初回決済 → `plan:'premium'`・リッチメニュー切替・登録完了 flex 送信 | `stripeWebhook.ts:337-365` |
| `customer.subscription.created` / `updated` | `premiumUntil` / `cancelAtPeriodEnd` / `subscriptionStatus` の同期（2026-09-08 修正済み・`extractSubscriptionPeriodFields` 経由） | `stripeWebhook.ts` の `customer.subscription.*` 分岐 |
| `customer.subscription.deleted` | 解約完了 → `plan:'free'`・リッチメニューを free へ | `:406-420` |
| `invoice.paid` | **現状コードは無視する**（`{received:true, ignored}` で 200）。有効にしても害はないが、更新のたびの `premiumUntil` 延長には使われない。つづもん側は `invoice.paid` で期限延長しているので、将来同じ形へ寄せる（§7） | `:422` |

エンドポイントの API バージョンは「アカウント既定」（=2026-04-22.dahlia）のまま。固定しない
（`stripeInvoiceFields.ts` 冒頭のコメントに実測の構造がある）。

**相互誤反応の確認（つづもんと同一アカウント）**:

1. つづもん側エンドポイント（`tsudumonStripeWebhook`）は `product=tsudumon` 以外を全て `skipped:not_tsudumon` で捨てる（opt-in）。新プランは `product=chatstudy_premium` なので、**つづもん側の誤付与は起きない**。
2. プレミアム側（`stripeWebhook`）は `tsudumon` だけ捨てる opt-out。つづもんは `tsudumon` タグ付きなので、**つづもん課金がプレミアムに化けることも起きない**。
3. 残るリスクは「タグ無しのイベント」＝ Dashboard から手作業で作ったサブスクや、旧 680/980 サブスク。これは**従来どおりプレミアム側が処理する**（意図した挙動）。
4. デプロイ後、Cloud Logging で `[stripeWebhook] process type=… tag=chatstudy_premium` が出ることを確認する（今回追加したログ）。`tag=(none)` が出続けるなら、どこかタグを付け忘れている。
5. 疑似イベントでの検証スクリプト: `scripts/_test-stripe-webhook-routing.ts`（つづもん向け。プレミアム側は「タグ無し」パターンを**意図的に実行しない**設計なので、プレミアムの本番確認は §6 の 1 件テスト決済で行う）。

**opt-in 化（安全側への切替）の条件**: Dashboard の「サブスクリプション」一覧で、旧商品「チャットでスタディ 月額プラン」の
有効サブスクが **0 件**であることを確認できたら、`stripeWebhook.ts:315-326` を
`getStripeProductTag(obj) !== CHATSTUDY_PREMIUM_PRODUCT_TAG → skip` に変える（`isChatstudyPremiumProduct` を用意済み）。
今回は (1) `stripeWebhook.ts` にユニットテストが無い (2) 旧サブスクの件数が未確認、の 2 点で据え置いた。

## 5. カスタマーポータルと特商法ページ

### 5.1 カスタマーポータル（Dashboard → 設定 → Billing → カスタマーポータル）

現状、プレミアムの**ユーザー自身による解約 UI は存在しない**:
`cancelStripeSubscription`（`functions/src/cancelStripeSubscription.ts`・`cancel_at_period_end=true` で予約）は
export されているが（`index.ts:37`）、`src/` からの呼び出し元が **grep で見つからない**（未接続）。
`billing_portal/sessions` を作るのはつづもん側（`tsudumonStripe.ts:1062`）だけ。

したがって公開前に、少なくともポータルを有効化して解約の受け皿を作る:

| 設定 | 推奨値 | 理由 |
|---|---|---|
| 顧客がサブスクをキャンセルできる | **オン** | 特商法表記「次回更新日の前であればいつでも解約」を実際に満たすため |
| キャンセルのタイミング | **請求期間の終了時（期末解約）** | `LegalNoticePage.tsx:70-76`「解約手続き後も次回更新日までは利用可・日割り返金なし」と一致。即時解約にすると「払ったのに残り日数が消える」と返金要求が出る。コード側も `cancel_at_period_end` 前提（`cancelStripeSubscription.ts:3-4`、webhook が `cancelAtPeriodEnd` を保存） |
| プランの変更 | オフ | 480 一本なので不要 |
| 支払い方法の更新 / 請求書履歴 | オン | 領収書は「Stripe の顧客ポータルから PDF」と特商法ページに明記済み（`LegalNoticePage.tsx` 領収書の発行） |
| 既定のリダイレクト URL | `https://www.chatstudy.jp/parents/thanks/`（未確認・任意） | |

⚠️ ポータルへの**導線**（保護者にポータル URL を渡す手段）は未実装。次のいずれかが必要（本書の対象外・残課題）:
(a) `premiumParent.ts` に `billing_portal/sessions` を作る関数を足し、`/parents/thanks` か決済完了メールから開く
(b) 当面は Dashboard の「ポータルログインリンク」（ノーコードのログインページ）を特商法ページと完了メールに載せる。
いずれも **子（LINE 側）からはポータルを開かせない**（つづもんと同じ理由: 保護者のカード下4桁・請求履歴が子に見える。`tsudumonStripe.ts:1030-1046`）。

### 5.2 特商法ページ `/legal` の金額更新

`src/pages/LegalNoticePage.tsx:43-44` が旧価格のまま:

```
<li>プレミアムプラン（早期登録価格）: 月額 680 円（税込）</li>
<li>プレミアムプラン（通常価格）: 月額 980 円（税込）</li>
```

→ `プレミアムコース: 月額 480 円（税込）` の 1 行に置き換え、続く「早期登録価格は…同じ月額料金を維持」の注記を削除する。
あわせて「解約方法」欄（`:77-89`）の「LIFF 設定ページから解約」は現状の実装と一致していないため（§5.1）、
ポータルの導線を決めてから書き直す。「無料トライアルの取扱い」欄も現行プランには体験が無いので見直し対象。
同じ旧価格が `src/pages/TermsPage.tsx:90`（月額 680 円）・`ParentsLandingPage.tsx:5-6`・`ParentCheckoutPage.tsx:29`（`PRICE_YEN = 680`）にも残る（§7）。

## 6. テスト手順

### 6.1 テストモードでの事前確認（任意）

- テストモードで同名の商品・価格を作ると **price ID は本番と別**になる。`functions/.env` は本番用なので、
  テストで使うなら `STRIPE_SECRET_KEY` / `STRIPE_PREMIUM_PRICE_480` / `STRIPE_WEBHOOK_SECRET` を
  **一時的に test 系へ差し替えて別デプロイ**するか、`scripts/_test-stripe-webhook-routing.ts` の方式（署名付き疑似イベントを直接 POST）で webhook だけ検証する。
- テストカード `4242 4242 4242 4242`。webhook はテストモードのエンドポイントを別途登録する必要がある（Dashboard 上で test/live は別）。

### 6.2 本番での開放順序（この順を守る）

1. §1〜§2 を本番モードで作成 → §3 で `.env` に `STRIPE_PREMIUM_PRICE_480` を入れてデプロイ。
   **この時点では `PREMIUM_SIGNUP_OPEN` は未設定のまま**（保護者ページは「準備中」表示・決済は 410）。
2. `/legal` の金額と `ParentCheckoutPage.PRICE_YEN` を 480 に直して Web をデプロイ（Vercel へ push）。
3. `functions/.env` に `PREMIUM_SIGNUP_OPEN=true` を追加し、`premiumParentCheckout` / `premiumInviteView` / `lineWebhook` を再デプロイ
   （3 か所同時: `PremiumLandingPage.tsx:35` の `SIGNUP_OPEN`、`aiChatPrompt.ts` の「まだ募集していない」も同時に切替。`premiumInvite.ts:20-31` の注意書き）。
4. **1 件テスト決済（本番・実カード）**: 管理人の LINE で「おうちの人にわたす」→ 保護者 URL を自分で開く → 決済。
   確認: (a) `users/line:…` に `plan:'premium'` / `planSource:'paid'` / `lockedMonthlyPrice:480` / `stripeSubscriptionId` が書かれる
   (b) LINE に「プレミアム登録完了 月¥480でご利用いただけます」flex が届く (c) リッチメニューが premium に切り替わる
   (d) Cloud Logging に `tag=chatstudy_premium` (e) つづもん側ログに `skipped:not_tsudumon`。
5. **解約テスト**: Dashboard（またはポータル）で期末解約を予約 → `customer.subscription.updated` で `cancelAtPeriodEnd:true` が書かれるか確認。
   続けて Dashboard で「今すぐキャンセル」 → `customer.subscription.deleted` で `plan:'free'`・リッチメニュー free に戻るか確認。
   テスト決済分は Dashboard から返金する。
6. `PREMIUM_FLOW_ENABLED`（`createStripeCheckoutSession.ts:25`）は **開けない**。旧 LIFF 経路は使わない。

## 7. 残課題一覧

### 7.1 680 / 980 の表記が残る場所（`grep -nE '\b(680|980)\b' functions/src` ・generated/tests 除外）

コード上の**価格ロック**文言。旧トライアル系は全て kill-switch で停止中（`premium-dormant-inventory.md` §1）なので、
公開前に直す必要があるのは ★ の 3 か所。残りは休眠資産（削除せず温存の方針）。

| ファイル:行 | 内容 | 対応 |
|---|---|---|
| `functions/src/lineWebhook.ts:9708,9729,9796` | 旧 `buildPriceLockPitchFlex` 系（¥680 ロック／通常¥980） | 休眠（`PREMIUM_FLOW_ENABLED=false`） |
| `functions/src/lineWebhook.ts:10287,10307` | 旧 trial 失効 flex（¥980・差額¥3,600） | 休眠 |
| `functions/src/onAnswerCreated.ts:127,212,449` | 「ずっと月¥680」案内・`lockedMonthlyPrice:680` 書込 | 休眠（`TRIAL_FLOW_ENABLED=false`） |
| `functions/src/onPremiumApplicationCreated.ts:170-194` | trial 申込で 680 ロック確定 | 休眠（`TRIAL_GRANT_ENABLED=false`） |
| `functions/src/parentCopy.ts:19` | 「月¥680 = 塾の授業1回分以下」 | 休眠（呼び出し元は trial drip） |
| `functions/src/postTrialFollowup.ts:5,138` | `getPriceAnchorText(scene, 980)` | 休眠 |
| `functions/src/trialReminderEveningDay7.ts:25` | `getPriceAnchorText("day7-evening", 680)` | 休眠（index.ts から export 撤去済） |
| `functions/src/premiumCopy.ts:10,40,146` ほか関数本体 | 場面別 ¥680/¥980 コピー（`premiumCopy.test.ts` が 680/980 を固定） | 休眠。書き換えるならテストも同時に |
| `functions/src/priceCalculator.ts:5-7,62-64,73,84,88` | 680/980 判定（`priceCalculator.test.ts` あり） | 休眠 |
| `functions/src/sendWinbackMessages.ts:224` | コメントのみ（Day7 の ¥680 ロックは停止済） | 対応不要 |
| `functions/src/winbackVariations.ts` | **価格表記なし**（grep 0 件。メモリの「価格ロック文言」は `sendWinbackMessages.ts:224` の停止済み分岐を指す） | 対応不要 |
| `functions/src/createStripeCheckoutSession.ts:26-40` | `TRIAL_PRICE_YEN=680` 温存・`NORMAL_PRICE_YEN=480` に変更済 | 済 |
| ★ `src/pages/LegalNoticePage.tsx:43-44` | 特商法の販売価格 680/980 | **公開前に 480 へ**（§5.2） |
| ★ `src/pages/ParentCheckoutPage.tsx:29` | `PRICE_YEN = 680`（保護者が見る決済前画面） | **公開前に 480 へ** |
| ★ `src/pages/TermsPage.tsx:90` | 「月額 680 円（プロモーション価格）」 | **公開前に 480 へ** |
| `src/pages/ParentsLandingPage.tsx:5-6` / `LiffPremiumApplyPage.tsx:70,313` / `LiffPremiumInfoPage.tsx:21,176-177` | 旧 LP・LIFF の 680/980 | 旧経路（導線は閉じている）。公開前に到達可能か確認して直すか非公開化 |

`src/pages/PremiumLandingPage.tsx:48` は既に `PRICE_YEN = 480`。

### 7.2 `current_period_end` バグ → **2026-09-08 修正済み**

- 現象（修正前）: `premiumUntil` が Stripe から同期されなかった。`isPremiumActive` は `premiumUntil` 無しを有効扱いにするため、
  **解約予約→期末到来** の経路で切れず、`customer.subscription.deleted` が届いてはじめて free に戻っていた
  （Stripe は期末に `deleted` を送るので実害は小さいが、Dashboard の「期末で解約」以外の経路や webhook 取りこぼし時に権利が残り続ける）。
- 理由: 現行 Stripe API では Subscription のトップレベル `current_period_end` が廃止され `items.data[].current_period_end` へ移動したのに、
  `stripeWebhook.ts` が旧位置を直読みしていたため常に `undefined` になっていた。
- 修正（2026-09-08）:
  1. **`functions/src/stripeSubscriptionFields.ts`（新規）** に純粋関数 `extractSubscriptionPeriodFields(subscription)` を追加。
     `stripeInvoiceFields.getSubscriptionPeriodEnd()`（新旧両形対応）で期末を取り、**0 は `undefined` にマップ**して
     `markPaid` が書き込みをスキップする従来挙動を保つ。`cancel_at_period_end` は boolean のときだけ通す。
  2. `stripeWebhook.ts` の `customer.subscription.created/updated` 分岐をこの関数に差し替え。
  3. `stripeWebhook.ts` の `checkout.session.completed` 分岐は Session に期末が載らないため、
     つづもん側 `tsudumonStripe.retrieveSubscriptionInfo` と同じ最小構成で
     `GET /v1/subscriptions/{id}`（`STRIPE_SECRET_KEY`）を1回だけ引き、**初回購入時にも `premiumUntil` が入る**ようにした。
     取得失敗・キー未設定は **throw せず warn ログのみ**で書き込みスキップ（課金処理は成功扱い）。
  4. `cancelStripeSubscription.ts` も同じ直読みをしていた（解約直後の UI 先回り書き込みで `premiumUntil` が入らない）ので同じ関数へ差し替え。
- テスト: `functions/src/__tests__/stripeWebhookPeriodEnd.test.ts`（新旧両形・複数明細の最大値・両方無し→undefined・`cancel_at_period_end` の通し方・不正入力）。
- 残タスク: `invoice.paid` を購読して毎月の更新で `premiumUntil` を延ばす形に寄せる場合は
  `getInvoiceSubscriptionId` / `resolvePeriodEnd` を使う（`premium-dormant-inventory.md` §3-10）。

### 7.3 その他

- `stripeWebhook.ts` の opt-in 化（§4 末尾）。
- カスタマーポータルへの導線（§5.1）。
- 登録完了 flex（`lineWebhook.ts:10006`）の本文「毎日の1問に加えて、追加問題・苦手復習・じっくり学ぶを…」は旧プレミアムの特典説明。480 プランは「毎日1問が届く」だけなので文言を直す。
- `docs/operations/premium-dormant-inventory.md` §3 の Stripe 表に 480 の price / product ID を追記する。
- `premium-480-daily-pricing-2026-09.md` §4（`plan==='premium'` で paid AI ティアが自動付与される問題）は別担当（`aiTier.ts` / `premiumAccess.ts`）が対応中。本書の対象外。

## 付録: 2026-09-08 のコード変更（本書と同時）

| ファイル | 変更 |
|---|---|
| `functions/src/stripeProductTag.ts` | `CHATSTUDY_PREMIUM_PRODUCT_TAG = 'chatstudy_premium'` / `isChatstudyPremiumProduct` を追加 |
| `functions/src/premiumParent.ts` | price env を `STRIPE_PREMIUM_PRICE_480` に変更（フォールバック無し）。Checkout パラメータを純粋関数 `buildPremiumParentCheckoutParams` に切り出し、`metadata.product` / `subscription_data.metadata.product` / `lockedMonthlyPrice=480` / 特商法の注意書き（`custom_text`）を追加 |
| `functions/src/createStripeCheckoutSession.ts` | `NORMAL_PRICE_YEN` 980→480、通常 price を `STRIPE_PREMIUM_PRICE_480` に、商品タグを追加（`PREMIUM_FLOW_ENABLED=false` は不変） |
| `functions/src/stripeWebhook.ts` | `lockedMonthlyPrice` に 480 を許容、処理するイベントのタグをログ出力。**振り分けは不変**。加えて `current_period_end` バグ修正（§7.2）: `customer.subscription.*` を `extractSubscriptionPeriodFields` 経由に、`checkout.session.completed` で subscription を1回 retrieve |
| `functions/src/stripeSubscriptionFields.ts`（新規） | `extractSubscriptionPeriodFields()`（Subscription → `{currentPeriodEnd, cancelAtPeriodEnd}`・0 は undefined） |
| `functions/src/cancelStripeSubscription.ts` | 同じ `current_period_end` 直読みを `extractSubscriptionPeriodFields` へ差し替え |
| `functions/src/__tests__/stripeWebhookPeriodEnd.test.ts`（新規） | §7.2 の回帰テスト |
| `functions/src/userDocTypes.ts` / `lineWebhook.ts:10006` | `LockedMonthlyPrice` に 480 を追加（型のみ） |
| `functions/src/__tests__/premiumCheckoutParams.test.ts`（新規）/ `stripeProductTag.test.ts` | タグ・uid・価格・戻り先のテスト |
