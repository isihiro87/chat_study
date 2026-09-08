/**
 * プレミアムの「おうちの人にわたすカード」の発行（副作用はあるが依存は軽い）。
 *
 * ⚠️ **`premiumParent.ts` から切り出してある。** あちらは Cloud Functions の
 *    エンドポイントを定義するモジュールなので、`lineWebhook` から import すると
 *    読み込みが重くなる（このリポジトリは discovery のロード時間が既に問題になっている）。
 *    発行そのものは webhook 側（子がボタンを押す）からも呼ぶので、ここに置く。
 */
import {
  createInviteId,
  inviteExpiresAtMs,
  signInviteToken,
} from './tsudumonInviteCore';
import { isPremiumActive } from './premiumAccess';

/** 保護者ページ（子から渡される URL）。 */
export const PREMIUM_PARENT_PAGE = 'https://www.chatstudy.jp/parents/';

/**
 * 申し込みの受付を開いているか（env `PREMIUM_SIGNUP_OPEN=true` で開く）。
 *
 * ⚠️ **3か所を同時に切り替えること。** どれか1つだけ開けると必ず食い違う。
 *    ① ここ（カード発行・決済・LINEのボタン）
 *    ② `src/pages/PremiumLandingPage.tsx` の `SIGNUP_OPEN`
 *    ③ AIプロンプトの「まだ募集していない」（`aiChatPrompt.ts`）
 * ⚠️ Stripe は**本番（live）**なので、true にした瞬間に実際の課金が発生する。
 *
 * ⚠️ この定数は `lineWebhook` からも読むので、**エンドポイントを定義する
 *    `premiumParent.ts` ではなくこちらに置く**（あちらを import すると
 *    Cloud Functions の discovery ロードが重くなる）。
 */
export const PREMIUM_SIGNUP_OPEN = process.env.PREMIUM_SIGNUP_OPEN === 'true';

/** 招待の保存先（つづもんとは別コレクション）。 */
export const PREMIUM_INVITES = 'premiumInvites';

/**
 * 招待トークンの署名鍵（env `PREMIUM_INVITE_SECRET`）。
 * ⚠️ 決済の秘密鍵で代用しない。未設定なら発行させない。
 */
export function premiumInviteSecret(): string {
  return process.env.PREMIUM_INVITE_SECRET || '';
}

export type CreateInviteResult =
  | { ok: true; url: string; expiresAtMs: number }
  | { ok: false; reason: 'not_configured' | 'already_premium' | 'internal' };

/**
 * 子のカードを発行する。
 * 既に有効なカードがあれば作り直して古いものを消す（URL が増殖しない）。
 */
export async function createPremiumInvite(
  childUid: string
): Promise<CreateInviteResult> {
  const secret = premiumInviteSecret();
  if (!secret) {
    console.error('[premiumInvite] PREMIUM_INVITE_SECRET is not set');
    return { ok: false, reason: 'not_configured' };
  }

  try {
    const { initializeApp, getApps } = await import('firebase-admin/app');
    const { getFirestore, FieldValue, Timestamp } =
      await import('firebase-admin/firestore');
    if (getApps().length === 0) initializeApp();
    const db = getFirestore();

    const userRef = db.doc(`users/${childUid}`);
    const userSnap = await userRef.get();
    const userData = (userSnap.data() ?? {}) as Record<string, unknown>;

    // すでにプレミアムなら、カードを出す意味がない。
    if (isPremiumActive(userData, Date.now())) {
      return { ok: false, reason: 'already_premium' };
    }

    const previousId =
      typeof userData.premiumInviteId === 'string'
        ? userData.premiumInviteId
        : '';
    const inviteId = createInviteId();
    const nowMs = Date.now();
    const expiresAtMs = inviteExpiresAtMs(nowMs);

    await db.doc(`${PREMIUM_INVITES}/${inviteId}`).set({
      childUid,
      createdAt: FieldValue.serverTimestamp(),
      expiresAt: Timestamp.fromMillis(expiresAtMs),
    });
    await userRef.set({ premiumInviteId: inviteId }, { merge: true });
    if (previousId && previousId !== inviteId) {
      await db
        .doc(`${PREMIUM_INVITES}/${previousId}`)
        .delete()
        .catch(() => undefined);
    }

    const token = signInviteToken(inviteId, secret);
    return {
      ok: true,
      url: `${PREMIUM_PARENT_PAGE}?t=${encodeURIComponent(token)}`,
      expiresAtMs,
    };
  } catch (error) {
    console.error('[premiumInvite] create failed:', error);
    return { ok: false, reason: 'internal' };
  }
}
