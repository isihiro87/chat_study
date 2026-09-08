# 休眠プレミアム/トライアル資産の棚卸し（2026-07-19）

2026-06 の全機能無料化（コミット `da2ab58`）で停止したまま温存されている課金関連コードの一覧と、
**再開する場合の必須チェックリスト**。方針: 削除はせず温存（CLAUDE.md 準拠）。削除に切り替える場合は本書の「削除候補」節を使う。

## 1. kill-switch フラグ（すべて false で停止中）

| フラグ | 場所 | 止めているもの |
|---|---|---|
| `PREMIUM_FLOW_ENABLED` | `functions/src/lineWebhook.ts:677` | 訴求CTA 4系統（もう1問ナッジ/使い方/成績・記録/premium_info）※premium_info は 2026-07-19 から「全員無料」案内reply＋1問送信に転用中 |
| `PREMIUM_FLOW_ENABLED` | `functions/src/createStripeCheckoutSession.ts` | Stripe Checkout（410 を返す） |
| `TRIAL_GRANT_ENABLED` | `functions/src/onPremiumApplicationCreated.ts` | 申込→trial 自動開放 |
| `TRIAL_FLOW_ENABLED` | `functions/src/onAnswerCreated.ts` | 自動trial・プレミアムnudge・first_extra followup |
| `TRIAL_DRIP_ENABLED` | `functions/src/trialDripBase.ts` | trial ドリップ（day2/4/5/6/7 系列） |
| `POST_TRIAL_FOLLOWUP_ENABLED` | `functions/src/postTrialFollowup.ts` | trial後追い |
| `ABANDON_REMINDER_ENABLED` | `functions/src/trialFormAbandonReminder.ts` | フォーム離脱リマインド |
| `TRIAL_EXPIRE_ENABLED` | `functions/src/expireTrialUsers.ts` | trial失効処理 |

## 2. 休眠している文言・資産（価格入り）

- **flexビルダー群**（`lineWebhook.ts` 約7700〜8800行）: `buildPremiumInfoFlexMessage` / `buildPriceLockPitchFlex`（¥680ロック）/ `buildTrialStartedFlexMessage`（7日間）/ `buildTrialReminderFlexMessage`（day1/3/6/7）/ `buildTrialExpiredFlexMessage`（¥980・差額¥3,600）/ `buildPaidStartedFlexMessage` / `buildPremiumNudgeFlexMessage` / `NUDGE_COPY`
- **コピーモジュール**: `premiumCopy.ts`（場面別¥680/¥980訴求）/ `parentCopy.ts`（保護者向け価格比較）/ `priceCalculator.ts`（体験中¥680永続ロック/通常¥980）
- **Stripe**: `createStripeCheckoutSession.ts`（`STRIPE_PRICE_TRIAL_680`/`STRIPE_PRICE_NORMAL_980`）/ `stripeWebhook.ts` / `cancelStripeSubscription.ts`
- **cron 本体**（index.ts から export 撤去済み）: trialDrip 系 / trialReminderEveningDay7 / postTrialFollowup / trialFormAbandonReminder / expireTrialUsers
- **リッチメニューJSON**: `data/line-richmenu/{free,trial,premium}-richmenu.json`（**LINE 上の実体は削除済み**・state.json も default のみ。2026-07-19 に Firestore の旧 `richMenuType` 値 364人分も掃除済み）
- **Firestore フィールド**: `plan` / `planSource` / `premiumUntil` / `lockedMonthlyPrice` / `trialStartedAt` 等（既存ユーザーに残存。読み手は上記フラグで全て停止中）

## 3. ⚠️ 再開チェックリスト（フラグを true に戻す前に必ず全部やる）

~~現状は「AIチャットが全ユーザーに『公式LINEは無料』と断言する」構成のため、**フラグ復活だけ行うと AI と訴求文言が正面衝突**する。~~
✅ **2026-08-18 に解消**。AI は「**いま使える機能は無料**」「いま使えているものは、これからも無料のまま」と言うようになり、
**「全機能無料」と言い切らない**ようテストで固定した（`aiChatPrompt.test.ts`）。
~~プレミアムは「準備中・まだ募集していない／値段と時期は答えない」と案内する。~~
→ **2026-09-08 更新**: 値段（480円/月）と内容（毎日1問届く）は答えてよい。申込受付はまだなので決済リンクは案内せず「始まったらLINEでお知らせ」と言う（`aiChatPrompt.ts`）。旧プレミアムの特典（記述採点・AI強化・イラスト見放題）は**公開されなかった**ので案内しない。

✅ **2026-09-08 決定「プレミアムは 月額480円・毎日配信のみ。有料AIは付けない」**（ユーザー指示）。
`functions/src/aiTier.ts` の **道②（`plan==='premium'` かつ期限内なら AI が `paid`）を削除**した。
理由は **有料AI（個別サポート）の原価が 1人あたり月300〜400円**で、**480円の価格をほぼ食い潰す**ため。
- **プレミアム会員の AI は、無料の3,000人とまったく同じ `free`**（`freeReason:'bot'`）。
- 有料AIの入口は**つづもんのライセンス/体験（道①）だけ**に戻った（道①は無傷）。
- **フラグ無効化ではなくコード削除**。`TierInput` から `plan` / `premiumUntil` も外したので、
  呼び出し側が値を渡すこと自体できない（env ひとつで静かに復活し、請求書で気づく事故を防ぐ）。
- ⚠️ **この再開チェックリストに「aiTier に premium の entitlement を足す」手順は不要**（そもそも項目として存在せず、
  今後も足さない）。再び有料AIを付ける方針に戻すときは、**価格と原価を決め直してから**
  `aiTier.ts` と `functions/src/__tests__/aiTier.test.ts` を書き直すこと。
- ⚠️ **やり残し（未対応・別判断）**: AIチャットの「1日の回数上限」と「履歴ターン数」は
  `aiTier` とは**別経路**で `plan==='premium'` を見ており、プレミアムだと今も緩む
  （`aiChatCore.getDailyLimit` / `getHistoryTurns` ← `aiChat.ts` / `referenceChat.ts` /
  `gradeWritten.ts` / `lineWebhook.ts` の画像・音声経路）。モデルは最安のままなので
  原価インパクトは小さいが、「480円で AI は無料と同じ」を厳密にするなら要判断。

1. [x] `aiChatPrompt.ts` の「# 料金について」「# 仕組みが新しくなったこと」を有料プラン前提に書き直す（2026-08-18）
2. [x] `scripts/eval-ai-chat.ts` の料金系ケースを更新（つづもん終了・プレミアム準備中の2ケースに置換）
3. [x] `functions/src/__tests__/aiChatPrompt.test.ts` の料金アサーションを更新
4. [ ] `premium_info` postback の「全員無料になった」案内reply（`lineWebhook.ts` handlePostback 内）を撤去
5. [ ] 価格を変える場合: `premiumCopy.ts` / `priceCalculator.ts` / flexビルダー / Stripe price env / `winbackVariations.ts` の価格ロック文言を一括更新（¥680/¥980 が分散している）

### Stripe の商品（2026-08-18 確認・そのまま使える）

旧プレミアムで作った商品は**廃止しておらず、本番（live）で有効**。作り直し不要。

| env（2026-08-18 に改名） | 価格 | 状態 |
|---|---|---|
| `STRIPE_PREMIUM_PRICE_680` | ¥680 / 月 | ✅ 新プレミアムはこれ一本 |
| `STRIPE_PREMIUM_PRICE_980` | ¥980 / 月 | 値上げ時の受け皿として残置 |

商品名はどちらも「チャットでスタディ 月額プラン」。秘密鍵 `STRIPE_SECRET_KEY` /
Webhook `STRIPE_WEBHOOK_SECRET` も設定済み（つづもん用 `STRIPE_TSUDUMON_*` とは別系統）。

- ⚠️ 旧名は `STRIPE_PRICE_TRIAL_680` / `STRIPE_PRICE_NORMAL_980`。
  「早期登録価格 / 通常価格」という**旧設計の名残**で実態とずれていたため改名した。
  読むのは `createStripeCheckoutSession.ts` の2か所だけ（改名・デプロイ済み）。
- ⚠️ **本番モード**なので、フラグを開けた瞬間に実際の課金が発生する。
6. [ ] リッチメニュー: free/trial/premium を create/upload/set-default し直す（LINE 上に実体なし）
7. [ ] トライアル日数を変える場合: `trialDuration.ts` と全文言（「7日間」多数）を同期
8. [ ] 配信頻度文言（「はじめは毎日→週1回（月曜）」）と有料特典の整合を確認
9. [ ] `docs/message-copy-guidelines.md` に有料訴求のトーン規定を追記
10. [x] ~~**`stripeWebhook.ts` の `current_period_end` 参照を現行 Stripe API 形に直す（2026-07-25 発見）**~~
    → **2026-09-08 修正済み。**
    旧状態: `customer.subscription.created` / `.updated` ハンドラが `obj.current_period_end` を
    直読みしていたが、Stripe の 2025-04-30.basil 以降このフィールドはトップレベルから
    **`items.data[].current_period_end` へ移動**しており、現行の配信 API バージョン
    （`2026-04-22.dahlia`）では常に `undefined`。このため `markPaid()` に `currentPeriodEnd` が渡らず、
    **`premiumUntil` の Stripe 同期が効かない**状態だった。
    修正: 新規の純粋関数 `functions/src/stripeSubscriptionFields.ts` の
    `extractSubscriptionPeriodFields()`（内部で `stripeInvoiceFields.getSubscriptionPeriodEnd()` を使い、
    0 は `undefined` にマップ）へ集約し、`stripeWebhook.ts` の `customer.subscription.*` と
    `cancelStripeSubscription.ts` を差し替え。あわせて `checkout.session.completed` では
    subscription を1回 retrieve して**初回購入時にも `premiumUntil` を書く**ようにした（失敗時は warn のみ）。
    テストは `functions/src/__tests__/stripeWebhookPeriodEnd.test.ts`。詳細は
    `docs/operations/stripe-premium-480-setup.md` §7.2。
    将来 `invoice.*` イベントを購読するなら `getInvoiceSubscriptionId` / `resolvePeriodEnd` も併用すること
    （Invoice の `subscription` も `parent.subscription_details.subscription` へ移動している）。

## 4. 削除候補（方針転換して削除する場合の対象）

上記 §1・§2 の全ファイル/関数＋ `syncRichMenuToPlan.ts` の trial 分岐、`userDocTypes.ts` の plan 系フィールド定義。
削除時は `switch-line-plan` スキル（sync-plan 前提）と `docs/operations/line-richmenu.md` §6 も同時改訂すること。
