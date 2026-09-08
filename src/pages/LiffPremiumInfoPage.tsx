/**
 * プレミアムコースの案内（LIFF `/liff/premium-info`。公式LINEのトークから開く）。
 *
 * ## 2026-09-08 に中身を入れ替えた理由
 * 旧版は「¥680・7日間おためし・値上げ後も価格そのまま・追加で解く/暗記カードは有料」という
 * 前提で書かれていた。オーナー決定でプランは
 * **「登録した時間に毎日1問がとどく」だけ・月額 ¥480（税込）** に単純化され、
 * おためし期間・値上げ・価格の据え置き特典は**存在しない**（旧プレミアムは公開されなかった）。
 * AI の機能は無料と何も変わらない。
 *
 * ## 書くときの原則（正本 = `src/pages/PremiumLandingPage.tsx`）
 * - ⚠️ **いま無料で使えているものを、有料側に書かない。**「1問解く」「苦手を復習」
 *   「じっくり学ぶ」「スタ先生」は無料のまま。差は「自分から開かなくても届く」ことだけ。
 * - ⚠️ **募集前は申し込みへ進ませない**（`SIGNUP_OPEN`）。
 * - ⚠️ **優位性の言い切りを書かない**（景表法）。価格の言い換え（1日あたり約16円）まで。
 * - デザイン規約（`docs/design-guide.md`）: amber-500 / 背景 #FAF9F7 /
 *   グラデーション禁止 / 影は shadow-sm まで / indigo・purple 禁止。
 */
import { useEffect, useMemo, useState } from 'react';
import { logFunnelEvent } from '../utils/funnelEvent';
import { useAuth } from '../contexts/AuthContext';

/**
 * 申し込みの受付を開いているか。
 *
 * ⚠️ `false` のあいだは CTA が「はじまったらお知らせ」になり、申込フォームへは進ませない。
 * 開くときは `PremiumLandingPage.SIGNUP_OPEN` と `functions` 側の
 * `PREMIUM_SIGNUP_OPEN` を**同時に**切り替えること
 * （`docs/operations/premium-dormant-inventory.md` の再開チェックリスト）。
 */
const SIGNUP_OPEN = false;

/**
 * 画面の状態。
 *
 * ⚠️ おためし期間（trial）はもう無いので `trial_active` / `trial_expired` は残していない。
 *    trial 付与は 2026-06 に停止済みで、`planSource === 'trial'` のユーザーは居ない。
 */
type PageState = 'loading' | 'free' | 'already_premium';

// お問い合わせは LIFF Contact ページ（line.chatstudy.jp/liff/contact）に集約。
// 旧 www.chatstudy.jp/contact は Web 版に当該ルートがなく 404 になる。
const LIFF_ID_CONTACT = import.meta.env.VITE_LIFF_ID_CONTACT as
  | string
  | undefined;
const CONTACT_URL = LIFF_ID_CONTACT
  ? `https://liff.line.me/${LIFF_ID_CONTACT}`
  : 'https://line.chatstudy.jp/liff/contact';
const APPLY_PATH = '/liff/premium-apply';
const PARENTS_LP_URL = 'https://www.chatstudy.jp/for-parents';
/** 特定商取引法に基づく表記（`src/App.tsx` の `/legal` = `LegalNoticePage`）。 */
const LEGAL_URL = 'https://www.chatstudy.jp/legal';

/** 月額（税込）。⚠️ ここを変えたら「1日あたり約16円」の文言も直す。 */
const PRICE_YEN = 480;

/**
 * 配信時刻の選択肢。
 * ⚠️ 実装（`src/pages/LiffSettingsPage.tsx` の `HOURS`）と同じ表記にすること。
 */
const DELIVERY_HOURS = ['朝6時', '朝7時', '夕方4時', '夕方6時', '夜8時'];

/** いまも無料で使えるもの（＝有料側に移さないと約束したもの）。 */
const FREE_ITEMS: string[] = [
  '週1回（月曜）に届く1問',
  '「1問解く」でいつでも何問でも',
  '苦手を復習',
  'じっくり学ぶ（暗記カード・4択クイズ）',
  '出題範囲設定',
  '参考書 19冊・93単元を読む',
  'スタ先生に質問・理解度チェック',
];

interface Benefit {
  icon: string;
  title: string;
  body: string;
  free: string;
}

/**
 * プレミアムで増えること。**無料との差**を必ず並べて書く。
 * ⚠️ 3つだけ。AI の機能（記述採点・無制限チャット・イラスト）を足さない。
 */
const BENEFITS: Benefit[] = [
  {
    icon: '📮',
    title: '問題が、毎日とどく',
    body: '登録した時間に、毎日1問。「やらなきゃ」と思い出さなくても、届いたから開くだけ。それが毎日つづきます。',
    free: '無料は週1回（月曜）だけ',
  },
  {
    icon: '⏰',
    title: '届く時間は、自分で選べる',
    body: `${DELIVERY_HOURS.join('・')}から選べます。あとから何度でも変えられます。`,
    free: '無料も時間は選べます',
  },
  {
    icon: '➕',
    title: '届いた日は、そのまま「もう1問」',
    body: '届いた1問を解いたあと、「1問解く」を押せば何問でも続けられます。回数の制限はありません。',
    free: '無料と同じ（ここは差をつけません）',
  },
];

interface QA {
  q: string;
  a: string;
}

const FAQ: QA[] = [
  {
    q: '対応している教科は？',
    a: '歴史・英語・理科・地理です（数学は準備中）。',
  },
  {
    q: 'いま無料で使えている機能は、有料になりますか？',
    a: 'なりません。「1問解く」「苦手を復習」「じっくり学ぶ」「スタ先生」はこれまでどおり無料です。プレミアムのちがいは「自分から開かなくても届く」ことだけです。',
  },
  {
    q: '中学生本人が申し込めますか？',
    a: 'お支払いは保護者の方にお願いしています。このページから、保護者の方に説明ページを送れます。',
  },
  {
    q: 'やめたいときは？',
    a: '解約はいつでもできます。解約後は次の請求はありません。やめたあとも、無料の機能はこれまでどおり使えます。',
  },
  {
    q: 'いつ始まりますか？',
    a: 'まだ決まっていません。準備ができしだい、公式LINEでお知らせします。',
  },
];

const CARD = 'bg-white rounded-2xl shadow-sm p-5';
const HEADING_FONT = { fontFamily: "'Zen Maru Gothic', sans-serif" } as const;

export function LiffPremiumInfoPage() {
  const { user, userDoc, userDocLoaded } = useAuth();
  const [shareSucceeded, setShareSucceeded] = useState(false);
  const [shareAvailable, setShareAvailable] = useState(false);

  // 契約済みなら訴求せず「利用中」を出すだけ。それ以外は ¥480 の案内。
  const pageState: PageState = useMemo(() => {
    if (!userDocLoaded) return 'loading';
    if (userDoc?.plan === 'premium') return 'already_premium';
    return 'free';
  }, [userDoc, userDocLoaded]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const liffId = import.meta.env.VITE_LIFF_ID_PREMIUM_INFO as
        | string
        | undefined;
      if (!liffId) return;
      try {
        const liff = (await import('@line/liff')).default;
        if (cancelled) return;
        await liff.init({ liffId });
        if (cancelled) return;
        const available =
          typeof liff.isApiAvailable === 'function' &&
          liff.isApiAvailable('shareTargetPicker');
        setShareAvailable(available);
      } catch (err) {
        console.warn('[LiffPremiumInfoPage] liff.init failed', err);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // 計測: ユーザー認証が確立したタイミングで一度だけ閲覧イベントを記録する
  useEffect(() => {
    if (!user) return;
    const source = new URLSearchParams(window.location.search).get('src');
    void logFunnelEvent('liff_premium_info_view', {
      source: source ?? 'direct',
    });
  }, [user]);

  const handleShare = async () => {
    try {
      const liff = (await import('@line/liff')).default;
      const message =
        `📚 チャットでスタディ プレミアムコースのご案内です\n\n` +
        `お子さまが選んだ時間に、毎日1問が公式LINEへ届きます。\n` +
        `月 ${PRICE_YEN.toLocaleString()}円（税込）、いつでも解約できます。\n` +
        `※ いま無料で使えている機能は、これからも無料のままです。\n\n` +
        `▼保護者向けの詳細はこちら\n${PARENTS_LP_URL}`;
      await liff.shareTargetPicker([{ type: 'text', text: message }]);
      setShareSucceeded(true);
    } catch (err) {
      console.warn('[LiffPremiumInfoPage] shareTargetPicker failed', err);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F7] pb-12">
      <header className="bg-amber-500">
        <div className="max-w-2xl mx-auto px-4 py-7">
          <div className="flex flex-wrap justify-center gap-2 mb-3">
            {!SIGNUP_OPEN && (
              <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-amber-700">
                準備中 — まだ募集していません
              </span>
            )}
            <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-amber-700">
              月{PRICE_YEN.toLocaleString()}円（税込）
            </span>
          </div>
          <h1
            className="text-2xl font-bold text-white text-center leading-snug"
            style={HEADING_FONT}
          >
            問題が、毎日とどく。
            <br />
            プレミアムコース
          </h1>
          <p className="text-sm text-white/95 text-center mt-3 leading-relaxed">
            無料だと、問題が届くのは週1回（月曜）だけ。
            <br />
            プレミアムなら、自分で選んだ時間に、毎日1問とどきます。
          </p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4">
        {/* 価格 */}
        <section className="-mt-3 bg-white rounded-2xl shadow-sm px-5 py-4 border border-amber-100">
          <div className="flex flex-wrap items-baseline gap-2">
            <span
              className="text-4xl font-bold text-amber-600"
              style={HEADING_FONT}
            >
              ¥{PRICE_YEN.toLocaleString()}
            </span>
            <span className="text-xs text-gray-600">/月（税込）</span>
          </div>
          {/* ⚠️ 値ごろ感は「言い換え」まで。「最安」「日本一」は書かない（景表法）。 */}
          <p className="text-xs text-gray-600 mt-2 leading-relaxed">
            1日あたり約16円。ジュース1本より安い金額です。いつでも解約できます。
          </p>
        </section>

        {/* まず、大事なこと（いまも無料） */}
        <section className={`mt-3 ${CARD}`}>
          <h2
            className="text-base font-bold text-gray-800"
            style={HEADING_FONT}
          >
            いま使えているものは、ぜんぶ無料のまま
          </h2>
          <ul className="mt-3 grid sm:grid-cols-2 gap-2">
            {FREE_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 rounded-xl bg-[#FAF9F7] px-3 py-2 text-sm text-gray-700"
              >
                <span className="text-amber-600 font-bold shrink-0">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-gray-600 leading-relaxed mt-3">
            プレミアムを始めても、これらが使えなくなることはありません。AI（スタ先生）の使い方も無料と同じです。
          </p>
        </section>

        {/* プレミアムで増えること */}
        <section className={`mt-3 ${CARD}`}>
          <h2
            className="text-base font-bold text-gray-800"
            style={HEADING_FONT}
          >
            ちがうのは、この3つです
          </h2>
          <ul className="mt-3 space-y-3">
            {BENEFITS.map((b) => (
              <li
                key={b.title}
                className="rounded-2xl bg-[#FAF9F7] border border-amber-100 p-4"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl shrink-0" aria-hidden="true">
                    {b.icon}
                  </span>
                  <div className="min-w-0">
                    <div
                      className="text-sm font-bold text-gray-800"
                      style={HEADING_FONT}
                    >
                      {b.title}
                    </div>
                    <p className="text-xs text-gray-700 leading-relaxed mt-1">
                      {b.body}
                    </p>
                    <span className="mt-2 inline-block rounded-full bg-white text-gray-600 text-[11px] px-2.5 py-0.5">
                      {b.free}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-gray-500 leading-relaxed mt-3">
            ※「1問解く」で自分から解くのは、無料のままです。プレミアムのちがいは「自分から開かなくても、届く」ことです。
          </p>
        </section>

        {/* 無料とのちがい（届く数） */}
        <section className={`mt-3 ${CARD}`}>
          <h2
            className="text-base font-bold text-gray-800"
            style={HEADING_FONT}
          >
            1か月でとどく問題の数
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#FAF9F7] border border-gray-200 px-3 py-4 text-center">
              <p className="text-[11px] font-bold text-gray-500 mb-1">無料</p>
              <p
                className="text-3xl font-bold text-gray-700"
                style={HEADING_FONT}
              >
                4〜5<span className="text-sm ml-1">問 / 月</span>
              </p>
              <p className="text-[11px] text-gray-600 mt-2">
                週1回（月曜）だけ届きます
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 px-3 py-4 text-center">
              <p className="text-[11px] font-bold text-amber-700 mb-1">
                プレミアム
              </p>
              <p
                className="text-3xl font-bold text-amber-600"
                style={HEADING_FONT}
              >
                30<span className="text-sm ml-1">問 / 月</span>
              </p>
              <p className="text-[11px] text-amber-700 mt-2">
                選んだ時間に、毎日1問届きます
              </p>
            </div>
          </div>
          <p className="text-[11px] text-gray-500 leading-relaxed mt-3">
            ※
            届く問題の数です。どちらも「1問解く」で、自分から何問でも解けます。
          </p>
        </section>

        {/* 主CTA */}
        <section className={`mt-4 ${CARD}`}>
          {pageState === 'loading' ? (
            <p className="text-sm text-gray-400 text-center">読み込み中...</p>
          ) : pageState === 'already_premium' ? (
            <p className="text-sm text-amber-700 text-center font-bold">
              ✨ プレミアムコース利用中 — いつもありがとうございます
            </p>
          ) : !SIGNUP_OPEN ? (
            /* ⚠️ 募集前は決済・申込へ進ませない。AIチャットにも「準備中」と案内させている。 */
            <>
              <p
                className="text-sm font-bold text-gray-800 text-center"
                style={HEADING_FONT}
              >
                まだ募集していません
              </p>
              <p className="text-xs text-gray-600 leading-relaxed text-center mt-2">
                準備ができしだい、公式LINEでお知らせします。
                <br />
                いまの機能はぜんぶ無料で使えるので、そのまま続けてね。
              </p>
            </>
          ) : (
            <>
              <p className="text-sm text-gray-700 text-center leading-relaxed">
                選んだ時間に、毎日1問。
                <br />
                <span className="font-bold text-amber-700">
                  月{PRICE_YEN.toLocaleString()}円（税込）
                </span>
                、いつでも解約できます。
              </p>
              <a
                href={APPLY_PATH}
                className="mt-4 block w-full text-center bg-amber-500 hover:bg-amber-600 active:scale-[0.98] transition rounded-full py-3 text-sm font-bold text-white"
                style={HEADING_FONT}
              >
                申し込みに進む
              </a>
              <p className="text-xs text-gray-500 text-center mt-3 leading-relaxed">
                お支払いは保護者の方の画面で行います。
              </p>
            </>
          )}
        </section>

        {/* 保護者へ共有 */}
        {shareAvailable && (
          <section className={`mt-3 ${CARD}`}>
            <h2
              className="text-sm font-bold text-gray-700 mb-2"
              style={HEADING_FONT}
            >
              📱 保護者にこのページを共有
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed mb-3">
              お支払いは保護者の方にお願いしています。
              <br />
              保護者向けの詳しい説明ページを LINE で送れます。
            </p>
            <button
              type="button"
              onClick={() => void handleShare()}
              className="w-full bg-amber-500 hover:bg-amber-600 active:scale-[0.98] transition rounded-full py-2.5 text-sm font-bold text-white"
              style={HEADING_FONT}
            >
              LINE で保護者に送る
            </button>
            {shareSucceeded && (
              <p className="text-xs text-amber-700 mt-2 text-center">
                送信しました ✓
              </p>
            )}
          </section>
        )}

        {/* 保護者の方へ */}
        <section className={`mt-3 ${CARD}`}>
          <h2
            className="text-base font-bold text-gray-800"
            style={HEADING_FONT}
          >
            保護者の方へ
          </h2>
          <ul className="mt-3 space-y-2 text-xs text-gray-700 leading-relaxed">
            <li className="flex gap-2">
              <span className="text-amber-600">✓</span>
              <span>
                <span className="font-bold">
                  月額 {PRICE_YEN.toLocaleString()}円（税込）。
                </span>
                お子さまが選んだ時間に、毎日1問が公式LINEへ届きます。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-amber-600">✓</span>
              <span>
                <span className="font-bold">いつでも解約できます。</span>
                解約後は次の請求はありません。無料の機能はそのままお使いいただけます。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-amber-600">✓</span>
              <span>
                <span className="font-bold">
                  お支払いは保護者の方のクレジットカード。
                </span>
                決済は Stripe
                を利用し、カード情報を当方で保持することはありません。
              </span>
            </li>
          </ul>
          <p className="text-[11px] text-gray-500 mt-3">
            <a
              href={LEGAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              特定商取引法に基づく表記
            </a>
          </p>
        </section>

        {/* FAQ */}
        <section className="mt-4">
          <h2
            className="text-sm font-bold text-gray-700 px-1 mb-2"
            style={HEADING_FONT}
          >
            よくある質問
          </h2>
          <ul className="space-y-2">
            {FAQ.map((qa) => (
              <li
                key={qa.q}
                className="bg-white rounded-2xl shadow-sm px-4 py-3"
              >
                <div
                  className="text-sm font-bold text-gray-800 mb-1"
                  style={HEADING_FONT}
                >
                  Q. {qa.q}
                </div>
                <div className="text-xs text-gray-600 leading-relaxed">
                  A. {qa.a}
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* 補助: 相談だけしたい場合 */}
        <section className="mt-3 text-center">
          <a
            href={CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-500 underline"
          >
            相談・お問い合わせはこちら
          </a>
        </section>

        <div className="text-center text-xs text-gray-500 mt-6 flex flex-wrap justify-center gap-x-4 gap-y-1">
          <a
            href="https://www.chatstudy.jp/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            利用規約
          </a>
          <a
            href="https://www.chatstudy.jp/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            プライバシーポリシー
          </a>
          <a
            href={LEGAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            特定商取引法に基づく表記
          </a>
        </div>
        <p className="text-xs text-gray-400 text-center mt-3 leading-relaxed">
          チャットでスタディ
        </p>
      </main>
    </div>
  );
}
