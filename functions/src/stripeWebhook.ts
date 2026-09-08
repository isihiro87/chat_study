import * as crypto from 'crypto';
import * as functions from 'firebase-functions/v1';

import { logServerFunnelEvent } from './funnelEvent';
import { buildPaidStartedFlexMessage, getLineClient } from './lineWebhook';
import {
  LineRichMenuApiError,
  LineRichMenuConfigError,
  linkRichMenuForUser,
} from './lineRichMenu';
import { recordPushDelivery } from './deliveryStats';
import { TSUDUMON_PRODUCT_TAG, getStripeProductTag } from './stripeProductTag';
import {
  extractSubscriptionPeriodFields,
  type SubscriptionPeriodFields,
} from './stripeSubscriptionFields';
import type { LockedMonthlyPrice } from './userDocTypes';

type StripeEventType =
  | 'checkout.session.completed'
  | 'customer.subscription.created'
  | 'customer.subscription.updated'
  | 'customer.subscription.deleted';

interface StripeEvent {
  id?: string;
  type?: StripeEventType | string;
  data?: {
    object?: Record<string, unknown>;
  };
}

function timingSafeEqual(a: string, b: string): boolean {
  const aBuffer = Buffer.from(a);
  const bBuffer = Buffer.from(b);
  if (aBuffer.length !== bBuffer.length) return false;
  return crypto.timingSafeEqual(aBuffer, bBuffer);
}

function verifyStripeSignature(
  rawBody: Buffer,
  signatureHeader: string,
  secret: string
): boolean {
  const parts = signatureHeader.split(',').map((part) => part.trim());
  const timestamp = parts
    .find((part) => part.startsWith('t='))
    ?.slice('t='.length);
  const signatures = parts
    .filter((part) => part.startsWith('v1='))
    .map((part) => part.slice('v1='.length));
  if (!timestamp || signatures.length === 0) return false;

  const timestampMs = Number(timestamp) * 1000;
  if (!Number.isFinite(timestampMs)) return false;
  const toleranceMs = 5 * 60 * 1000;
  if (Math.abs(Date.now() - timestampMs) > toleranceMs) return false;

  const signedPayload = `${timestamp}.${rawBody.toString('utf8')}`;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(signedPayload)
    .digest('hex');

  return signatures.some((sig) => timingSafeEqual(sig, expected));
}

function getString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function getMetadata(obj: Record<string, unknown>): Record<string, unknown> {
  const metadata = obj.metadata;
  return metadata && typeof metadata === 'object'
    ? (metadata as Record<string, unknown>)
    : {};
}

function getLockedMonthlyPrice(
  obj: Record<string, unknown>
): LockedMonthlyPrice | undefined {
  const metadata = getMetadata(obj);
  const value = getString(metadata.lockedMonthlyPrice);
  if (value === '480') return 480;
  if (value === '680') return 680;
  if (value === '980') return 980;
  return undefined;
}

function normalizeUid(value: string): string {
  if (!value) return '';
  return value.startsWith('line:') ? value : `line:${value}`;
}

function resolveUidFromStripeObject(obj: Record<string, unknown>): {
  uid: string;
  lineUserId: string;
} {
  const metadata = getMetadata(obj);
  const clientReferenceId = getString(obj.client_reference_id);
  const metadataUid = getString(metadata.uid);
  const metadataLineUserId = getString(metadata.lineUserId);
  const urlLineUserId = getString(obj.line_user_id);

  const uid = normalizeUid(
    metadataUid || clientReferenceId || metadataLineUserId || urlLineUserId
  );
  const lineUserId = uid.startsWith('line:') ? uid.slice('line:'.length) : '';
  return { uid, lineUserId };
}

async function findUidByStripeIdentifiers(input: {
  customerId: string;
  subscriptionId: string;
}): Promise<{ uid: string; lineUserId: string } | null> {
  const { initializeApp, getApps } = await import('firebase-admin/app');
  const { getFirestore } = await import('firebase-admin/firestore');
  if (getApps().length === 0) {
    initializeApp();
  }
  const db = getFirestore();

  if (input.subscriptionId) {
    const bySubscription = await db
      .collection('users')
      .where('stripeSubscriptionId', '==', input.subscriptionId)
      .limit(1)
      .get();
    if (!bySubscription.empty) {
      const doc = bySubscription.docs[0];
      const lineUserId = doc.id.startsWith('line:')
        ? doc.id.slice('line:'.length)
        : getString(doc.data().lineUserId);
      return { uid: doc.id, lineUserId };
    }
  }

  if (input.customerId) {
    const byCustomer = await db
      .collection('users')
      .where('stripeCustomerId', '==', input.customerId)
      .limit(1)
      .get();
    if (!byCustomer.empty) {
      const doc = byCustomer.docs[0];
      const lineUserId = doc.id.startsWith('line:')
        ? doc.id.slice('line:'.length)
        : getString(doc.data().lineUserId);
      return { uid: doc.id, lineUserId };
    }
  }

  return null;
}

/**
 * Subscription を retrieve して次回請求日 / 解約予約を取り出す。
 *
 * 2026-09-08 追加。`checkout.session.completed` の Session には
 * `current_period_end` が載らないため、初回購入時は `premiumUntil` が
 * 書かれないままだった（`customer.subscription.created` が来れば埋まるが、
 * 到達順・取りこぼしに依存する）。つづもん側 `tsudumonStripe.retrieveSubscriptionInfo`
 * と同じ最小構成で subscription を1回だけ引く。
 *
 * **絶対に throw しない**。取れなければ空オブジェクトを返し、呼び出し側は
 * 従来どおり書き込みをスキップする（課金処理自体は成功扱いのまま）。
 *
 * 参照: docs/operations/stripe-premium-480-setup.md §7.2
 */
async function retrieveSubscriptionPeriodFields(
  subscriptionId: string
): Promise<SubscriptionPeriodFields> {
  if (!subscriptionId) return {};
  const secretKey = process.env.STRIPE_SECRET_KEY || '';
  if (!secretKey) {
    console.warn(
      '[stripeWebhook] STRIPE_SECRET_KEY is not set; skip period end lookup'
    );
    return {};
  }
  try {
    const res = await fetch(
      `https://api.stripe.com/v1/subscriptions/${encodeURIComponent(subscriptionId)}`,
      { method: 'GET', headers: { Authorization: `Bearer ${secretKey}` } }
    );
    const data = (await res.json()) as Record<string, unknown>;
    if (!res.ok) {
      console.warn(
        `[stripeWebhook] subscription retrieve failed id=${subscriptionId} status=${res.status}`
      );
      return {};
    }
    return extractSubscriptionPeriodFields(data);
  } catch (error) {
    console.warn(
      `[stripeWebhook] subscription retrieve error id=${subscriptionId}:`,
      error
    );
    return {};
  }
}

async function markPaid(input: {
  uid: string;
  lineUserId: string;
  customerId: string;
  subscriptionId: string;
  eventId: string;
  lockedMonthlyPrice?: LockedMonthlyPrice;
  /** Stripe Subscription オブジェクトの current_period_end (epoch sec) */
  currentPeriodEnd?: number;
  /** Stripe Subscription オブジェクトの cancel_at_period_end */
  cancelAtPeriodEnd?: boolean;
  /** Stripe Subscription オブジェクトの status (trialing/active) */
  subscriptionStatus?: string;
  /** checkout.session.completed など、ユーザー操作直後だけ送る */
  sendThanksMessage?: boolean;
}): Promise<void> {
  const { initializeApp, getApps } = await import('firebase-admin/app');
  const { getFirestore, FieldValue, Timestamp } =
    await import('firebase-admin/firestore');
  if (getApps().length === 0) {
    initializeApp();
  }
  const db = getFirestore();

  try {
    await linkRichMenuForUser(input.lineUserId, 'premium');
  } catch (error) {
    if (
      error instanceof LineRichMenuConfigError ||
      error instanceof LineRichMenuApiError
    ) {
      console.error(
        `[stripeWebhook] premium rich menu link failed uid=${input.uid}:`,
        error
      );
    } else {
      throw error;
    }
  }

  const update: Record<string, unknown> = {
    plan: 'premium',
    planSource: 'paid',
    richMenuType: 'premium',
    stripeCustomerId: input.customerId || null,
    stripeSubscriptionId: input.subscriptionId || null,
    paidStartedAt: FieldValue.serverTimestamp(),
    lastRichMenuUpdatedAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  };
  if (input.lockedMonthlyPrice) {
    update.lockedMonthlyPrice = input.lockedMonthlyPrice;
  }
  // current_period_end が取れる場合は premiumUntil/currentPeriodEnd を Stripe の真実と同期。
  // 解約予約 (cancel_at_period_end=true) も保存して、UI で「○月○日まで使える」表示に使う。
  //
  // ⚠️ 2026-09-08 修正: 呼び出し側は必ず `stripeSubscriptionFields.
  // extractSubscriptionPeriodFields()` 経由で値を渡すこと。現行 Stripe API では
  // トップレベルの `current_period_end` が存在せず `items.data[].current_period_end`
  // に移動しているため、直接 `obj.current_period_end` を読むと常に undefined になり、
  // premiumUntil が一度も書かれない（= isPremiumActive が無期限とみなす）。
  // 参照: docs/operations/stripe-premium-480-setup.md §7.2
  if (typeof input.currentPeriodEnd === 'number') {
    const periodEndTs = Timestamp.fromMillis(input.currentPeriodEnd * 1000);
    update.currentPeriodEnd = periodEndTs;
    update.premiumUntil = periodEndTs;
  }
  if (typeof input.cancelAtPeriodEnd === 'boolean') {
    update.cancelAtPeriodEnd = input.cancelAtPeriodEnd;
  }
  if (input.subscriptionStatus) {
    update.subscriptionStatus = input.subscriptionStatus;
  }

  await db.doc(`users/${input.uid}`).set(update, { merge: true });

  if (input.sendThanksMessage) {
    try {
      const lineClient = await getLineClient();
      await lineClient.pushMessage({
        to: input.lineUserId,
        messages: [buildPaidStartedFlexMessage(input.lockedMonthlyPrice)],
      });
      await recordPushDelivery('other');
    } catch (error) {
      console.error(
        `[stripeWebhook] paid started message push failed uid=${input.uid}:`,
        error
      );
    }
  }

  await logServerFunnelEvent('paid_contract_started', input.uid, {
    eventId: input.eventId,
    stripeCustomerId: input.customerId || null,
    stripeSubscriptionId: input.subscriptionId || null,
  });
}

async function markSubscriptionEnded(input: {
  uid: string;
  lineUserId: string;
  eventId: string;
}): Promise<void> {
  const { initializeApp, getApps } = await import('firebase-admin/app');
  const { getFirestore, FieldValue } = await import('firebase-admin/firestore');
  if (getApps().length === 0) {
    initializeApp();
  }
  const db = getFirestore();

  try {
    await linkRichMenuForUser(input.lineUserId, 'free');
  } catch (error) {
    console.error(
      `[stripeWebhook] free rich menu link failed uid=${input.uid}:`,
      error
    );
  }

  await db.doc(`users/${input.uid}`).set(
    {
      plan: 'free',
      planSource: null,
      richMenuType: 'free',
      paidEndedAt: FieldValue.serverTimestamp(),
      lastRichMenuUpdatedAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    },
    { merge: true }
  );
}

export const stripeWebhook = functions
  .region('asia-northeast1')
  .https.onRequest(async (req, res) => {
    if (req.method !== 'POST') {
      res.status(405).send('Method not allowed');
      return;
    }

    const secret = process.env.STRIPE_WEBHOOK_SECRET || '';
    if (!secret) {
      console.error('[stripeWebhook] STRIPE_WEBHOOK_SECRET is not set');
      res.status(500).send('Server misconfigured');
      return;
    }

    const signature = req.get('stripe-signature') || '';
    if (!signature || !verifyStripeSignature(req.rawBody, signature, secret)) {
      console.warn('[stripeWebhook] invalid signature');
      res.status(400).send('Invalid signature');
      return;
    }

    let event: StripeEvent;
    try {
      event = JSON.parse(req.rawBody.toString('utf8')) as StripeEvent;
    } catch (error) {
      console.error('[stripeWebhook] invalid JSON:', error);
      res.status(400).send('Invalid JSON');
      return;
    }

    const obj = event.data?.object ?? {};
    const eventId = event.id || '';
    const eventType = event.type || '';
    const customerId = getString(obj.customer);
    const subscriptionId = getString(obj.subscription) || getString(obj.id);

    // 商品タグによる opt-out ガード。つづもん（別サービス）の課金イベントも同一 Stripe
    // アカウントからここへ配信されるため、`product=tsudumon` のものだけ素通りさせる。
    // タグ無しのイベントは従来どおり全て処理する＝既存プレミアムの挙動は不変。
    //
    // 2026-09: 新プレミアム（480円）の Checkout は `product=chatstudy_premium`
    // （`CHATSTUDY_PREMIUM_PRODUCT_TAG`）を Session / Subscription に載せる。
    // ⚠️ ここを「そのタグだけ処理する opt-in」へ切り替えるのが安全側だが、
    //    (1) 本ファイルにユニットテストが無い (2) 旧 680/980 サブスク（タグ無し）が
    //    残っていれば継続課金・解約イベントを取りこぼす、という理由で今回は据え置き。
    //    切替手順は docs/operations/stripe-premium-480-setup.md §4 を参照。
    const productTag = getStripeProductTag(obj);
    if (productTag === TSUDUMON_PRODUCT_TAG) {
      console.log(`[stripeWebhook] skip tsudumon event type=${eventType}`);
      res.json({ received: true, skipped: 'tsudumon' });
      return;
    }
    // 振り分けの実測用（opt-in 化の判断材料）。タグ無しがどれだけ来るかをログで追える。
    console.log(
      `[stripeWebhook] process type=${eventType} tag=${productTag || '(none)'}`
    );

    try {
      if (eventType === 'checkout.session.completed') {
        const paymentStatus = getString(obj.payment_status);
        const mode = getString(obj.mode);
        if (mode === 'subscription' && paymentStatus !== 'paid') {
          res.json({ received: true, skipped: 'unpaid_checkout' });
          return;
        }

        const resolved = resolveUidFromStripeObject(obj);
        if (!resolved.uid || !resolved.lineUserId) {
          console.error(
            '[stripeWebhook] missing uid/lineUserId in checkout session'
          );
          res.status(400).send('Missing uid');
          return;
        }

        // Checkout Session には period end が載らないので subscription を1回引く。
        // 失敗しても空 {} が返るだけ＝従来どおり書き込みをスキップする。
        const checkoutPeriod =
          await retrieveSubscriptionPeriodFields(subscriptionId);

        await markPaid({
          uid: resolved.uid,
          lineUserId: resolved.lineUserId,
          customerId,
          subscriptionId,
          eventId,
          lockedMonthlyPrice: getLockedMonthlyPrice(obj),
          currentPeriodEnd: checkoutPeriod.currentPeriodEnd,
          cancelAtPeriodEnd: checkoutPeriod.cancelAtPeriodEnd,
          sendThanksMessage: true,
        });
        res.json({ received: true });
        return;
      }

      if (
        eventType === 'customer.subscription.created' ||
        eventType === 'customer.subscription.updated'
      ) {
        const status = getString(obj.status);
        if (!['active', 'trialing'].includes(status)) {
          res.json({ received: true, skipped: `subscription_${status}` });
          return;
        }
        const found = await findUidByStripeIdentifiers({
          customerId,
          subscriptionId: getString(obj.id),
        });
        if (!found) {
          res.json({ received: true, skipped: 'user_not_found' });
          return;
        }
        // 2026-09-08 修正: 旧実装は `obj.current_period_end`（トップレベル）を直読み
        // していたが現行 API には存在せず常に undefined だった。新旧両形に対応する
        // 純粋関数へ集約。参照: docs/operations/stripe-premium-480-setup.md §7.2
        const { currentPeriodEnd: cpe, cancelAtPeriodEnd: cape } =
          extractSubscriptionPeriodFields(obj);
        await markPaid({
          uid: found.uid,
          lineUserId: found.lineUserId,
          customerId,
          subscriptionId: getString(obj.id),
          eventId,
          currentPeriodEnd: cpe,
          cancelAtPeriodEnd: cape,
          subscriptionStatus: status,
        });
        res.json({ received: true });
        return;
      }

      if (eventType === 'customer.subscription.deleted') {
        const found = await findUidByStripeIdentifiers({
          customerId,
          subscriptionId: getString(obj.id),
        });
        if (found) {
          await markSubscriptionEnded({
            uid: found.uid,
            lineUserId: found.lineUserId,
            eventId,
          });
        }
        res.json({ received: true });
        return;
      }

      res.json({ received: true, ignored: eventType });
    } catch (error) {
      console.error(
        `[stripeWebhook] handling failed type=${eventType}:`,
        error
      );
      res.status(500).send('Webhook handling failed');
    }
  });
