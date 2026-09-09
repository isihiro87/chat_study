/**
 * プレミアムコースの案内 LP（Web・ルート `/premium`）。
 *
 * **中身は `src/components/premium/PremiumLanding.tsx`（正本）**。ここは
 * `document.title` / meta description / `SIGNUP_OPEN` / `?src=` を渡すだけの薄いラッパー。
 * LIFF 版（`LiffPremiumInfoPage`）も同じコンポーネントを描画する。
 *
 * ## 2026-09-09 に作り直した理由（本番 www.chatstudy.jp/premium を実機確認）
 * 1. 生成イラストの背景が箱より狭く、右にクリーム色の帯が出て壊れて見えた
 *    → **ラスター画像をやめ**、届くもの（週間ストリップ＋LINEトーク）を CSS で見せる
 * 2. 「まだ募集していません」の同じ箱が **3回**出ていた
 *    → 準備中の表示は **hero のチップ／CTAの文言／`#notice` の1文** の3つだけ
 * 3. 紫の「+」アイコン（禁止色）・絵文字アイコンが混在していた
 *    → **線画のインラインSVGに統一**（絵文字は端末ごとに色・形が変わる）
 * 4. 1カラムに短いセクションを積んだだけで、見出しの階層と余白のリズムが無かった
 *    → スマホ 375〜430px を基準に組み直し（`max-w-md`・セクション `py-12`）
 *
 * ## 書くときの原則（`PremiumLanding.tsx` の冒頭にも同じことを書いてある）
 * - ⚠️ **いま無料で使えているものを、有料側に書かない。** 2026-08-17 に全ユーザーへ
 *   「いま使っているものは、これからも無料のまま」と告知済み。ここで裏切らない。
 *   プレミアムの差は「自分から開かなくても、毎日届く」ことだけ。
 * - ⚠️ 申し込み導線は `SIGNUP_OPEN` で一括制御（**2026-09-09 にオーナーが受付を開放**・コミット `9302ad7b`）。
 *   閉じるときは `LiffPremiumInfoPage` / `LiffPremiumApplyPage` / functions の `PREMIUM_SIGNUP_OPEN` と
 *   AI の知識（`aiChatPrompt.ts`）を**同時に**戻す。LPだけ先に開閉しない。
 * - ⚠️ **優位性の言い切りを書かない**（景表法）。「日本一」「最安」「必ず」「みんな」は禁止。
 *   価格の言い換えは「1日あたり約16円」まで。
 * - ⚠️ AI・記述採点・イラスト見放題・おためし期間・値上げ・価格据え置きは**存在しない**。
 */
import { useEffect, useMemo } from 'react';
import { PremiumLanding } from '../components/premium/PremiumLanding';

/**
 * 申し込みの受付を開いているか。
 *
 * ⚠️ `false` のあいだは CTA が「はじまったらLINEでお知らせ」になり、
 *    決済・申込フォーム（保護者リンクを含む）へは進ませない。
 * 開くときは `LiffPremiumInfoPage.SIGNUP_OPEN` と `functions` 側の
 * `PREMIUM_SIGNUP_OPEN` を**同時に**切り替えること
 * （`docs/operations/premium-dormant-inventory.md` の再開チェックリスト）。
 */
const SIGNUP_OPEN = true;

const PAGE_TITLE = 'プレミアムコース｜チャットでスタディ';
const PAGE_DESCRIPTION =
  'チャットでスタディのプレミアムコース。選んだ時間に毎日1問が公式LINEへ届きます。月額480円（税込）。いま使えている機能は、これからも無料のままです。';

export function PremiumLandingPage() {
  // ?src=... は計測用（表示には使わない）。
  const src = useMemo(
    () => new URLSearchParams(window.location.search).get('src'),
    []
  );

  useEffect(() => {
    document.title = PAGE_TITLE;
    let meta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = PAGE_DESCRIPTION;
  }, []);

  return <PremiumLanding variant="web" signupOpen={SIGNUP_OPEN} src={src} />;
}

export default PremiumLandingPage;
