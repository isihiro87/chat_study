/**
 * 保護者向けの案内ページ（ルート `/for-parents`・Web版 www.chatstudy.jp）。
 *
 * ## 2026-09-08 に料金まわりを入れ替えた理由
 * 旧版は「特典 ¥680 → 通常 ¥980・7日間の無料おためし・値上げ後も据え置き」という
 * 前提だった。オーナー決定でプランは
 * **「登録した時間に毎日1問がとどく」だけ・月額 ¥480（税込）** に単純化され、
 * おためし期間・値上げ・価格の据え置き特典は**存在しない**（旧プレミアムは公開されなかった）。
 *
 * ## 書くときの原則（正本 = `src/pages/PremiumLandingPage.tsx`）
 * - ⚠️ **いま無料で使えているものを、有料側に書かない。**「追加で解く」「苦手を復習」
 *   「じっくり学ぶ」「スタ先生（AI）」は無料。プレミアムの差は「届く回数」だけ。
 * - ⚠️ 記述採点 / AI強化 / イラスト見放題は**売っていない**。書かない。
 * - ⚠️ **募集はまだ開いていない。**ここから申し込みへは進ませない。
 * - デザイン規約（`docs/design-guide.md`）: amber-500 / 背景 #FAF9F7 /
 *   グラデーション禁止 / 影は shadow-sm まで / indigo・purple 禁止。
 */
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

/** 月額（税込）。⚠️ 変えたら LP・LIFF・`/legal` も直す。 */
const PRICE_YEN = 480;
/** お問い合わせは LIFF Contact に集約（旧 www.chatstudy.jp/contact は 404）。 */
const CONTACT_URL = 'https://line.chatstudy.jp/liff/contact';
/** 特定商取引法に基づく表記（`src/App.tsx` の `/legal` = `LegalNoticePage`）。 */
const LEGAL_URL = 'https://www.chatstudy.jp/legal';
const DEFAULT_LINE_FRIEND_URL = 'https://line.me/R/ti/p/@chatstudy';

const HEADING_FONT = { fontFamily: "'Zen Maru Gothic', sans-serif" } as const;

interface ParentQA {
  q: string;
  a: string;
}

const PARENT_FAQ: ParentQA[] = [
  {
    q: '料金はいくらですか？',
    a: `プレミアムコースは月額 ${PRICE_YEN.toLocaleString()}円（税込）です。お子さまが選んだ時間に、毎日1問が公式LINEへ届きます。無料のままでも、週1回（月曜）に1問が届きます。`,
  },
  {
    q: '無料でできることは何ですか？',
    a: '週1回（月曜）に届く1問、「1問解く」でいつでも何問でも、苦手を復習、じっくり学ぶ（暗記カード・4択クイズ）、出題範囲設定、参考書を読む、AI（スタ先生）への質問 — これらはすべて無料です。プレミアムでも中身は変わりません。',
  },
  {
    q: 'プレミアムにすると何が変わりますか？',
    a: '問題が届く回数だけが変わります。無料は週1回（月曜）で月4〜5問、プレミアムは選んだ時間に毎日1問で月30問ほど届きます。AIの機能に差はつけていません。',
  },
  {
    q: '解約はいつでもできますか？',
    a: 'はい、いつでも可能です。解約後は次の請求はありません。解約後も、無料の機能はこれまでどおりお使いいただけます。',
  },
  {
    q: '子どもがどれだけ進めているか親が確認できますか？',
    a: '公式LINEのリッチメニュー「成績・記録」から、連続学習日数・解いた問題数・正答率がいつでも確認できます。お子さまの LINE 画面を一緒に見ていただく形になります。',
  },
  {
    q: '領収書／請求書は発行できますか？',
    a: '可能です。お問い合わせフォーム、または公式LINE「設定・サポート」から、宛名と必要事項をお知らせください。',
  },
];

export function ParentsLandingPage() {
  const lineFriendUrl =
    (import.meta.env.VITE_OFFICIAL_LINE_ADD_FRIEND_URL as string | undefined) ||
    DEFAULT_LINE_FRIEND_URL;

  useEffect(() => {
    const prev = document.title;
    document.title =
      'チャットでスタディ｜保護者向けご案内 | 中学生の毎日学習を公式LINEで';
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F7] pb-16">
      {/* Hero */}
      <header className="bg-amber-500">
        <div className="max-w-2xl mx-auto px-4 py-10 text-center">
          <p className="text-xs text-white/90 mb-2">保護者の皆さまへ</p>
          <h1
            className="text-2xl font-bold text-white leading-snug"
            style={HEADING_FONT}
          >
            お子さまの毎日の学習を
            <br />
            公式LINEで1問ずつコツコツ
          </h1>
          <p className="text-sm text-white/90 mt-3 leading-relaxed">
            中学生向けの学習サポートサービス「チャットでスタディ」のご案内です。
          </p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4">
        {/* 料金カード */}
        <section className="mt-6 bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-amber-50 px-5 py-5">
            <h2
              className="text-sm font-bold text-amber-700 mb-2"
              style={HEADING_FONT}
            >
              プレミアムコースの料金
            </h2>
            <div className="flex items-baseline gap-2">
              <span
                className="text-4xl font-bold text-amber-600"
                style={HEADING_FONT}
              >
                ¥{PRICE_YEN.toLocaleString()}
              </span>
              <span className="text-sm text-gray-600">/月（税込）</span>
            </div>
            {/* ⚠️ 値ごろ感は「言い換え」まで。「最安」「日本一」は書かない（景表法）。 */}
            <p className="text-xs text-gray-600 mt-1">1日あたり約16円です。</p>
            <ul className="mt-4 space-y-2 text-xs text-gray-700 leading-relaxed">
              <li className="flex gap-2">
                <span className="text-amber-600">✓</span>
                <span>
                  <span className="font-bold">毎日1問がとどきます。</span>
                  お子さまが選んだ時間（朝6時・朝7時・夕方4時・夕方6時・夜8時）に、公式LINEへ届きます。無料のままでも週1回（月曜）は届きます。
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
                  を利用し、カード情報を当方で保持することはありません。お子さまだけで契約が完了することはありません。
                </span>
              </li>
            </ul>
            <p className="text-xs text-gray-500 mt-3">
              <a
                href={LEGAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-gray-700"
              >
                特定商取引法に基づく表記
              </a>
            </p>
            {/* ⚠️ 募集前。ここから申し込みへは進ませない（LP・LIFF と同じ扱い）。 */}
            <p className="text-xs text-gray-600 mt-3 leading-relaxed">
              ※
              お申し込みの受付はまだ開始していません。準備ができしだい、公式LINEでお知らせします。
            </p>
          </div>
        </section>

        {/* サービス概要 */}
        <section className="mt-4 bg-white rounded-2xl shadow-sm p-5">
          <h2
            className="text-base font-bold text-gray-800 mb-3"
            style={HEADING_FONT}
          >
            サービスの特長
          </h2>
          <ul className="space-y-3 text-sm text-gray-700 leading-relaxed">
            <li className="flex gap-2">
              <span className="text-amber-600">✓</span>
              <span>
                <span className="font-bold">公式LINE に問題が届きます。</span>
                朝・夕・夜から配信時間を選べます。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-amber-600">✓</span>
              <span>
                <span className="font-bold">
                  学校で習う範囲に合わせた問題。
                </span>
                中学1〜3年の学年・教科を選ぶだけ。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-amber-600">✓</span>
              <span>
                <span className="font-bold">続けやすい仕組み。</span>
                連続記録（ストリーク）で習慣化をサポート。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-amber-600">✓</span>
              <span>
                <span className="font-bold">専用アプリ不要。</span>
                普段使っている LINE だけで完結します。
              </span>
            </li>
          </ul>
        </section>

        {/* 無料・プレミアム比較 */}
        {/* ⚠️ 差は「届く回数」だけ。無料でできることを有料側に書かない。 */}
        <section className="mt-4 bg-white rounded-2xl shadow-sm p-5">
          <h2
            className="text-base font-bold text-gray-800 mb-3"
            style={HEADING_FONT}
          >
            無料 と プレミアム の違い
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#FAF9F7] border border-gray-200 px-3 py-4 text-center">
              <p className="text-xs font-bold text-gray-500 mb-1">無料</p>
              <p
                className="text-3xl font-bold text-gray-700"
                style={HEADING_FONT}
              >
                4〜5<span className="text-sm ml-1">問 / 月</span>
              </p>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                週1回（月曜）に届きます
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 px-3 py-4 text-center">
              <p className="text-xs font-bold text-amber-700 mb-1">
                プレミアム
              </p>
              <p
                className="text-3xl font-bold text-amber-600"
                style={HEADING_FONT}
              >
                30<span className="text-sm ml-1">問 / 月</span>
              </p>
              <p className="text-xs text-amber-700 mt-2 leading-relaxed">
                選んだ時間に、毎日1問届きます
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed mt-3">
            ※
            上の数は「届く問題」の数です。「1問解く」「苦手を復習」「じっくり学ぶ」「AI（スタ先生）への質問」は、
            どちらのプランでも回数制限なくお使いいただけます。
          </p>
        </section>

        {/* お子さまへのおすすめ方法 */}
        <section className="mt-4 bg-white rounded-2xl shadow-sm p-5">
          <h2
            className="text-base font-bold text-gray-800 mb-3"
            style={HEADING_FONT}
          >
            お子さまへの始め方
          </h2>
          <ol className="space-y-3 text-sm text-gray-700 leading-relaxed">
            <li className="flex gap-3">
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center justify-center">
                1
              </div>
              <div>下のボタンから公式LINE を友だち追加していただきます。</div>
            </li>
            <li className="flex gap-3">
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center justify-center">
                2
              </div>
              <div>
                学年・教科・配信時間を選ぶと、週1回（月曜）に1問が届きます（無料）。
              </div>
            </li>
            <li className="flex gap-3">
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center justify-center">
                3
              </div>
              <div>
                毎日届くようにしたくなったら、プレミアムコース（月
                {PRICE_YEN.toLocaleString()}
                円・税込）へ。受付を始めましたら、公式LINEでお知らせします。
              </div>
            </li>
          </ol>
          <a
            href={lineFriendUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 block w-full text-center bg-amber-500 hover:bg-amber-600 active:scale-[0.98] transition rounded-full py-3 text-sm font-bold text-white"
            style={HEADING_FONT}
          >
            公式LINE を友だち追加する
          </a>
          <p className="text-xs text-gray-400 text-center mt-2">
            お子さまの LINE で開いて追加してください
          </p>
        </section>

        {/* 保護者向け FAQ */}
        <section className="mt-4">
          <h2
            className="text-base font-bold text-gray-800 px-1 mb-2"
            style={HEADING_FONT}
          >
            よくある質問
          </h2>
          <ul className="space-y-2">
            {PARENT_FAQ.map((qa) => (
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

        {/* 問い合わせ */}
        <section className="mt-6 bg-white rounded-2xl shadow-sm p-5 text-center">
          <p className="text-sm text-gray-700 leading-relaxed">
            ご不明な点はお気軽にお問い合わせください
          </p>
          <a
            href={CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block bg-white border border-amber-300 text-amber-700 hover:bg-amber-50 active:scale-[0.98] transition rounded-full px-6 py-2 text-sm font-bold"
            style={HEADING_FONT}
          >
            お問い合わせフォームを開く
          </a>
        </section>

        {/* footer link */}
        <div className="mt-6 text-center space-x-4">
          <Link to="/terms" className="text-xs text-gray-500 underline">
            利用規約
          </Link>
          <Link to="/privacy" className="text-xs text-gray-500 underline">
            プライバシーポリシー
          </Link>
          <a href={LEGAL_URL} className="text-xs text-gray-500 underline">
            特定商取引法に基づく表記
          </a>
        </div>

        <p className="text-xs text-gray-400 text-center mt-4 leading-relaxed">
          チャットでスタディ
        </p>
      </main>
    </div>
  );
}
