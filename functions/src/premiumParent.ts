/**
 * プレミアムコースの保護者導線（カード発行 → 保護者ページ → 保護者が決済）。
 *
 * ## なぜ必要か
 * **中学生本人は決済できない。** そして保護者が自分のスマホで普通に登録すると、
 * 保護者自身の uid にサブスクが付いて**子のプレミアムが開かない**。
 * 「保護者に払ってもらう」経路は、作らないと構造的に存在しない。
 * つづもんで同じ問題を解いた設計（`tsudumonParent.ts`）をプレミアムへ持ち込む。
 *
 * ## つづもん版との違い（重要）
 * - Stripe は**旧プレミアム系**（`STRIPE_SECRET_KEY` / `STRIPE_PREMIUM_PRICE_480`）を使う。
 *   つづもん系（`STRIPE_TSUDUMON_*`）ではない。
 *   2026-09 再開の現行プランは **月額480円（税込）・「毎日1問が届く」だけ**。
 *   680 / 980 の price は旧プレミアムのもので、この経路では使わない
 *   （作成手順は `docs/operations/stripe-premium-480-setup.md`）。
 * - Checkout には `metadata.product=chatstudy_premium` を Session / Subscription の
 *   両方に載せる（つづもんと同じ防御的タグ付け。`stripeProductTag.ts`）。
 * - **権利の書き込みは何も足していない。** `client_reference_id` に子の uid を載せれば、
 *   既存の `stripeWebhook.ts` が `plan:'premium'` / `premiumUntil` を書き、
 *   リッチメニューまで切り替えてくれる。**付与ロジックを2つ持たない**
 *   （同じ事実が2か所にあると必ず食い違う、というのがこのリポジトリの教訓）。
 *
 * ## 設計の要点
 * - **決済に LINE 連携を必須にしない。** 保護者は「払う」だけで終われる。
 * - トークンは HMAC 付きのランダムID（`tsudumonInviteCore` を流用）。
 *   ⚠️ **URL に子の uid を載せない。**
 * - read 規律: すべて `doc().get()` のみ。カード閲覧 = invite 1 read + 子 1 read。
 */
import * as functions from 'firebase-functions/v1';

import { evaluateInvite, verifyInviteToken } from './tsudumonInviteCore';
import { isPremiumActive } from './premiumAccess';
import { CHATSTUDY_PREMIUM_PRODUCT_TAG } from './stripeProductTag';
import type { LockedMonthlyPrice } from './userDocTypes';
import {
  PREMIUM_INVITES as INVITES,
  PREMIUM_PARENT_PAGE as PARENT_PAGE,
  PREMIUM_SIGNUP_OPEN,
  createPremiumInvite,
  premiumInviteSecret,
} from './premiumInvite';

// 受付スイッチは premiumInvite.ts が正本（lineWebhook からも読むため）。
export { PREMIUM_SIGNUP_OPEN };

const REGION = 'asia-northeast1';

/** 決済完了ページ。 */
const PARENT_THANKS_PAGE = 'https://www.chatstudy.jp/parents/thanks/';

/**
 * 現行プレミアムコースの月額（税込）。表示用ではなく **metadata.lockedMonthlyPrice**
 * として Stripe に載せ、webhook が `users/{uid}.lockedMonthlyPrice` と
 * 登録完了 flex（`buildPaidStartedFlexMessage`）の金額表示に使う。
 * ⚠️ 実際の請求額は Stripe の price（`STRIPE_PREMIUM_PRICE_480`）が決める。
 *    ここと price を食い違わせないこと（LP `PremiumLandingPage.PRICE_YEN` も同値）。
 */
export const PREMIUM_MONTHLY_PRICE_YEN: LockedMonthlyPrice = 480;

export interface PremiumParentCheckoutParamsInput {
  /** 課金先。**必ず子の uid**。保護者が払っても子の uid を入れる。 */
  childUid: string;
  /** Stripe price ID（`STRIPE_PREMIUM_PRICE_480`）。 */
  priceId: string;
  /** 招待トークン（URL エンコード済み）。戻り先 URL に載せる。 */
  encodedToken: string;
}

/**
 * Checkout の申込みボタンの上に出す注意書き（改正特商法の最終確認画面対応）。
 * 金額と請求サイクルは Stripe 自身が表示するので **金額は書かない**（二重管理を避ける）。
 * 上限 500 文字（Stripe の custom_text の制限）。
 */
export const PREMIUM_CHECKOUT_NOTICE =
  'お申し込み日を起算日として、表示の金額で毎月自動更新されます。' +
  '決済が完了すると、お子さまの公式LINEに毎日1問が届くようになります。' +
  '解約はいつでもお手続きいただけます。違約金はいただきません。';

/**
 * 保護者決済の Checkout Session パラメータを組み立てる（純粋関数・テスト対象）。
 *
 * - `client_reference_id` / `metadata.uid` / `subscription_data.metadata.uid` は**子の uid**。
 *   既存 `stripeWebhook.ts` はこれを見て子に `plan:'premium'` を書く。
 * - `metadata.product` / `subscription_data.metadata.product` = `chatstudy_premium`。
 *   同一 Stripe アカウントに相乗りするつづもん側 webhook（opt-in）が誤処理しないための
 *   防御タグ。Session と Subscription の両方に載せるのは、checkout.session.* /
 *   customer.subscription.* / invoice.* のどのイベントからも引けるようにするため。
 * - `metadata.lockedMonthlyPrice` = 480。webhook が登録完了 flex の金額に使う。
 */
export function buildPremiumParentCheckoutParams(
  input: PremiumParentCheckoutParamsInput
): URLSearchParams {
  const { childUid, priceId, encodedToken } = input;
  const price = String(PREMIUM_MONTHLY_PRICE_YEN);

  const params = new URLSearchParams();
  params.append('mode', 'subscription');
  params.append('line_items[0][price]', priceId);
  params.append('line_items[0][quantity]', '1');
  // ⚠️ ここが要。webhook はこれを見て**子**にプレミアムを付ける。
  params.append('client_reference_id', childUid);
  params.append('metadata[uid]', childUid);
  params.append('metadata[paidBy]', 'parent');
  params.append('metadata[product]', CHATSTUDY_PREMIUM_PRODUCT_TAG);
  params.append('metadata[lockedMonthlyPrice]', price);
  params.append('subscription_data[metadata][uid]', childUid);
  params.append('subscription_data[metadata][paidBy]', 'parent');
  params.append(
    'subscription_data[metadata][product]',
    CHATSTUDY_PREMIUM_PRODUCT_TAG
  );
  params.append('subscription_data[metadata][lockedMonthlyPrice]', price);
  params.append('success_url', `${PARENT_THANKS_PAGE}?t=${encodedToken}`);
  params.append('cancel_url', `${PARENT_PAGE}?t=${encodedToken}`);
  params.append('locale', 'ja');
  params.append('custom_text[submit][message]', PREMIUM_CHECKOUT_NOTICE);
  return params;
}

function setCors(res: functions.Response): void {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');
}

async function getDb() {
  const { initializeApp, getApps } = await import('firebase-admin/app');
  const { getFirestore } = await import('firebase-admin/firestore');
  if (getApps().length === 0) initializeApp();
  return getFirestore();
}

/**
 * 招待トークンの署名鍵（env `PREMIUM_INVITE_SECRET`）。
 *
 * ⚠️ **決済の秘密鍵で代用しない。** 用途の違う鍵を流用すると、
 *    片方を回したときにもう片方が黙って壊れる。
 * ⚠️ 未設定なら**発行も決済もさせない**（`requireSecret`）。
 *    署名なしで通すと、URLを推測されたときに他人の子の情報が見える。
 */
const inviteSecret = premiumInviteSecret;

/** 鍵が無ければ 503 を返して終わる（安全側に倒す）。 */
function requireSecret(res: functions.Response): boolean {
  if (inviteSecret()) return true;
  console.error('[premiumParent] PREMIUM_INVITE_SECRET is not set');
  res.status(503).json({ ok: false, reason: 'not_configured' });
  return false;
}

/** LINE の idToken から uid を取り出す（失敗したら null）。 */
async function verifyLineUidOrNull(idToken: unknown): Promise<string> {
  if (typeof idToken !== 'string' || !idToken) return '';
  try {
    const { getAuth } = await import('firebase-admin/auth');
    const { initializeApp, getApps } = await import('firebase-admin/app');
    if (getApps().length === 0) initializeApp();
    const decoded = await getAuth().verifyIdToken(idToken);
    return decoded.uid || '';
  } catch {
    return '';
  }
}

interface LookupOk {
  ok: true;
  value: { childUid: string; childData: Record<string, unknown> | null };
}
interface LookupNg {
  ok: false;
  reason: 'invalid' | 'expired';
}

/** トークン → 子の uid（invite 1 read + 子 1 read）。 */
async function lookupInvite(token: unknown): Promise<LookupOk | LookupNg> {
  const inviteId = verifyInviteToken(token, inviteSecret());
  if (!inviteId) return { ok: false, reason: 'invalid' };

  const db = await getDb();
  const snap = await db.doc(`${INVITES}/${inviteId}`).get();
  const { result, snapshot } = evaluateInvite(snap.data(), Date.now());
  if (result !== 'ok' || !snapshot) {
    return { ok: false, reason: result === 'expired' ? 'expired' : 'invalid' };
  }
  const childSnap = await db.doc(`users/${snapshot.childUid}`).get();
  return {
    ok: true,
    value: {
      childUid: snapshot.childUid,
      childData: childSnap.exists
        ? (childSnap.data() as Record<string, unknown>)
        : null,
    },
  };
}

/** 保護者に見せる子の要約（⚠️ 個人情報は載せない）。 */
function buildChildSummary(data: Record<string, unknown> | null): {
  grade: string;
  subject: string;
  totalAnswered: number;
  streak: number;
} {
  const stats = (data?.stats ?? {}) as Record<string, unknown>;
  const streak = (stats.streak ?? {}) as Record<string, unknown>;
  const SUBJECT_JA: Record<string, string> = {
    history: '歴史',
    english: '英語',
    science: '理科',
    geography: '地理',
    math: '数学',
  };
  return {
    grade: typeof data?.grade === 'string' ? data.grade : '',
    subject:
      typeof data?.subject === 'string' ? (SUBJECT_JA[data.subject] ?? '') : '',
    totalAnswered:
      typeof stats.totalAnswered === 'number' ? stats.totalAnswered : 0,
    streak: typeof streak.current === 'number' ? streak.current : 0,
  };
}

/**
 * ① 子が「おうちの人にわたす」カードを発行する。
 * 既に有効なカードがあれば作り直して古いものを消す（URLが増殖しない）。
 */
export const premiumInviteCreate = functions
  .region(REGION)
  .https.onRequest(async (req, res) => {
    setCors(res);
    if (req.method === 'OPTIONS') {
      res.status(204).send('');
      return;
    }
    if (req.method !== 'POST') {
      res.status(405).json({ ok: false, reason: 'method' });
      return;
    }

    if (!requireSecret(res)) return;

    const childUid = await verifyLineUidOrNull(req.body?.idToken);
    if (!childUid.startsWith('line:')) {
      res.status(401).json({ ok: false, reason: 'unauthorized' });
      return;
    }

    // 発行の本体は premiumInvite.ts（webhook 側の「おうちの人にわたす」と共有）。
    const created = await createPremiumInvite(childUid);
    res.status(created.ok ? 200 : 200).json(created);
  });

/** ② 保護者がカードを開いたときに出す情報。 */
export const premiumInviteView = functions
  .region(REGION)
  .https.onRequest(async (req, res) => {
    setCors(res);
    if (req.method === 'OPTIONS') {
      res.status(204).send('');
      return;
    }

    if (!requireSecret(res)) return;

    const found = await lookupInvite(req.query?.t ?? req.body?.t);
    if (!found.ok) {
      res.status(200).json({ ok: false, reason: found.reason });
      return;
    }
    const alreadyPremium = isPremiumActive(
      found.value.childData ?? {},
      Date.now()
    );
    res.status(200).json({
      ok: true,
      signupOpen: PREMIUM_SIGNUP_OPEN,
      alreadyPremium,
      child: buildChildSummary(found.value.childData),
    });
  });

/**
 * ③ 保護者が決済へ進む。
 *
 * ⚠️ **課金先は常に子の uid**（`client_reference_id`）。
 *    ここを保護者の uid にすると、払ったのに子のプレミアムが開かない。
 */
export const premiumParentCheckout = functions
  .region(REGION)
  .https.onRequest(async (req, res) => {
    setCors(res);
    if (req.method === 'OPTIONS') {
      res.status(204).send('');
      return;
    }
    if (req.method !== 'POST') {
      res.status(405).json({ ok: false, reason: 'method' });
      return;
    }

    if (!requireSecret(res)) return;

    if (!PREMIUM_SIGNUP_OPEN) {
      res.status(410).json({
        ok: false,
        reason: 'signup_closed',
        message:
          'プレミアムコースは現在準備中です。開始しましたら公式LINEでお知らせします。',
      });
      return;
    }

    const secretKey = process.env.STRIPE_SECRET_KEY || '';
    // ⚠️ 旧 `STRIPE_PREMIUM_PRICE_680` へフォールバックしない。
    //    480 が未設定のまま 680 で課金すると LP・特商法表記と請求額が食い違う。
    //    未設定なら 503 で止める（安全側）。
    const priceId = process.env.STRIPE_PREMIUM_PRICE_480 || '';
    if (!secretKey || !priceId) {
      console.error(
        '[premiumParentCheckout] Stripe env is not set (STRIPE_SECRET_KEY / STRIPE_PREMIUM_PRICE_480)'
      );
      res.status(503).json({ ok: false, reason: 'not_configured' });
      return;
    }

    try {
      const found = await lookupInvite(req.body?.t);
      if (!found.ok) {
        res.status(200).json({ ok: false, reason: found.reason });
        return;
      }
      const { childUid, childData } = found.value;

      // 二重に払わせない。
      if (isPremiumActive(childData ?? {}, Date.now())) {
        res.status(200).json({
          ok: false,
          reason: 'already_premium',
          message: 'このお子さまはすでにプレミアムコースをご利用中です。',
        });
        return;
      }

      const token = encodeURIComponent(String(req.body?.t ?? ''));
      const params = buildPremiumParentCheckoutParams({
        childUid,
        priceId,
        encodedToken: token,
      });

      const stripeRes = await fetch(
        'https://api.stripe.com/v1/checkout/sessions',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${secretKey}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: params.toString(),
        }
      );
      const data = (await stripeRes.json()) as Record<string, unknown>;
      const url = typeof data.url === 'string' ? data.url : '';
      if (!stripeRes.ok || !url) {
        console.error('[premiumParentCheckout] Stripe session failed', data);
        res.status(502).json({
          ok: false,
          reason: 'stripe_error',
          message: '決済の準備に失敗しました。時間をおいてお試しください。',
        });
        return;
      }

      try {
        const { logServerFunnelEvent } = await import('./funnelEvent');
        await logServerFunnelEvent('parent_checkout_started', childUid);
      } catch (error) {
        console.error('[premiumParentCheckout] funnel log failed:', error);
      }

      res.status(200).json({ ok: true, url });
    } catch (error) {
      console.error('[premiumParentCheckout] failed:', error);
      res.status(500).json({ ok: false, reason: 'internal' });
    }
  });
