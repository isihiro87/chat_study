/**
 * プレミアムコースの案内 LP（ルート `/premium`）。
 *
 * ## 2026-09-08 に中身を入れ替えた理由
 * 直前版（2026-08-18）は「毎日配信＋記述の即採点＋スタ先生ほぼ無制限＋賢いAI＋イラスト見放題」の
 * **5大特典を ¥680 で売る LP** だった。だがオーナー決定でプランは
 * **「問題が毎日とどく」だけ・月額 ¥480** に単純化された。
 * - 旧版の AI 系特典（記述採点 / 無制限チャット / 上位モデル / イラスト見放題）は
 *   **AI の実費が価格を上回る**ため、この価格のプランには含めない。ここから削除した。
 * - 画像 `/images/premium/grading.png`（記述採点の絵）も、売っていない機能の絵なので外した。
 *
 * ## 書くときの原則
 * - ⚠️ **いま無料で使えているものを、有料側に書かない。** 2026-08-17 に全ユーザーへ
 *   「いま使っているものは、これからも無料のまま」と告知済み。ここで裏切らない。
 *   とくに **「1問解く」は無料のまま・回数制限なし**。プレミアムの差は
 *   「自分から開かなくても届く」ことだけ、と正直に書く。
 * - ⚠️ **募集前は申し込みを受け付けない**（`SIGNUP_OPEN`）。AIチャットにも
 *   「準備中・まだ募集していない」と案内させているので、LPだけ先に走らせない。
 * - ⚠️ **優位性の言い切りを書かない**（景表法）。「日本一」「最安」「必ず点が上がる」は禁止。
 *   価格の言い換え（1日あたり約16円 / ジュース1本より安い）までにとどめる。
 * - デザイン規約（`docs/design-guide.md`）: アクセントは amber-500、背景 #FAF9F7、
 *   グラデーション禁止、影は shadow-sm まで、indigo/purple 禁止。
 */
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

/**
 * 申し込みの受付を開いているか。
 *
 * ⚠️ `false` のあいだは CTA が「はじまったらお知らせ」になり、決済へは進ませない。
 * 開くときは `functions` 側の `PREMIUM_FLOW_ENABLED` と**同時に**切り替えること
 * （`docs/operations/premium-dormant-inventory.md` の再開チェックリスト）。
 */
const SIGNUP_OPEN = false;

/**
 * LINE のブランドカラー（LINE Green）。
 *
 * ⚠️ `docs/design-guide.md` ではグリーンは「正解」のセマンティックカラーだが、
 *    **公式LINEへ誘導するボタンだけはブランド側の規定が優先**する例外。
 *    アンバーで塗ると「LINEのボタン」だと認識されず、タップ率が落ちる。
 *    この色をLINE導線以外に使わないこと。
 */
const LINE_GREEN = '#06C755';

/** 月額（税込）。⚠️ ここを変えたら「1日あたり約16円」の文言も直す。 */
const PRICE_YEN = 480;
const FN_BASE = 'https://asia-northeast1-chatstudy-63477.cloudfunctions.net';
const CONTACT_URL = 'https://line.chatstudy.jp/liff/contact';
/** 特定商取引法に基づく表記（`src/App.tsx` の `/legal` = `LegalNoticePage`）。 */
const LEGAL_URL = 'https://www.chatstudy.jp/legal';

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

/**
 * 配信時刻の選択肢。
 *
 * ⚠️ 実装（`src/pages/LiffSettingsPage.tsx` の `HOURS`）と**同じ表記**にすること。
 *    LPだけ「16時」と書くと、設定画面の「夕方4時」と結びつかない。
 */
const DELIVERY_HOURS: string[] = [
  '朝6時',
  '朝7時',
  '夕方4時',
  '夕方6時',
  '夜8時',
];

interface Benefit {
  icon: string;
  title: string;
  body: string;
  free: string;
}

/**
 * プレミアムで増えること。**無料との差**を必ず並べて書く。
 *
 * ⚠️ 3つだけ。ここに AI の機能（記述採点・無制限チャット・イラスト）を足さない。
 *    ¥480 に含まれるのは「毎日とどく」ことだけ。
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
    body: `${DELIVERY_HOURS.join('・')}から選べます。朝の支度前でも、部活のあとでも、自分の生活に合う時間に。あとから何度でも変えられます。`,
    free: '無料も時間は選べます',
  },
  {
    icon: '➕',
    title: '届いた日は、そのまま「もう1問」',
    body: '届いた1問を解いたあと、「1問解く」を押せば何問でも続けられます。回数の制限はありません。乗ってきた日は、そのまま進めます。',
    free: '無料と同じ（ここは差をつけません）',
  },
];

interface QA {
  q: string;
  a: string;
}

// ⚠️「いま無料の機能は有料になるか」は入れない。
//    冒頭の「まず、大事なこと」で先に答えているので、FAQ に置くと同じ話の繰り返しになる。
const FAQ: QA[] = [
  {
    q: '対応している教科は？',
    a: '歴史・英語・理科・地理です（数学は準備中）。',
  },
  {
    q: '中学生本人が申し込めますか？',
    a: 'お支払いは保護者の方にお願いしています。このページから、保護者の方に渡すリンクを作れます。',
  },
  {
    q: '配信をおやすみしているあいだも、お金はかかりますか？',
    a: '加入しているあいだは、毎月の料金がかかります。おやすみしていても、いつでも配信を再開できます。しばらく使わないときは解約もできます。',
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

/**
 * LINE のふきだしマーク（白抜き）。
 *
 * ⚠️ これは**ロゴそのものではない**。公式の「友だち追加」ボタン画像は
 *    LINE for Business が配布しているので、本番で厳密に合わせるなら
 *    そちらの画像アセットに差し替えること。
 */
function LineIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      aria-hidden="true"
      fill="currentColor"
      className="shrink-0"
    >
      <path d="M12 3C6.9 3 2.75 6.36 2.75 10.5c0 3.71 3.29 6.82 7.73 7.41.3.06.71.2.81.46.09.24.06.6.03.84l-.13.79c-.04.23-.19.91.79.5.98-.42 5.28-3.11 7.2-5.32 1.33-1.46 1.97-2.94 1.97-4.68C21.15 6.36 17 3 12 3Z" />
    </svg>
  );
}

/**
 * 申し込みの導線。
 *
 * ⚠️ **ここに来るのは、ほぼ全員が登録ずみの生徒**（公式LINEやAIの案内から来る）。
 *    だから「友だち追加」を出しても意味がない（2026-08-18 指摘）。
 *    中学生は決済できないので、このページの仕事は
 *    **「保護者に渡すリンクを作ってあげる」**こと。そこまでやって初めて決済につながる。
 */
function ApplyCta() {
  const { user, loading } = useAuth();
  const [busy, setBusy] = useState(false);
  const [link, setLink] = useState('');
  const [error, setError] = useState('');

  const createLink = useCallback(async () => {
    if (!user) return;
    setBusy(true);
    setError('');
    try {
      const idToken = await user.getIdToken();
      const res = await fetch(`${FN_BASE}/premiumInviteCreate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });
      const data = await res.json();
      if (data?.ok && typeof data.url === 'string') {
        setLink(data.url);
        return;
      }
      setError(
        data?.reason === 'already_premium'
          ? 'すでにプレミアムコースを使っているよ！'
          : 'リンクを作れませんでした。時間をおいて試してみてね。'
      );
    } catch {
      setError('通信に失敗しました。電波の良い場所で試してみてね。');
    } finally {
      setBusy(false);
    }
  }, [user]);

  if (!SIGNUP_OPEN) {
    return (
      <div className="max-w-md mx-auto rounded-3xl bg-white border border-gray-200 p-6 text-left">
        <p className="font-bold text-gray-800 mb-1">まだ募集していません</p>
        <p className="text-sm text-gray-600 leading-relaxed">
          準備ができしだい、公式LINEでお知らせします。
          いまの機能はぜんぶ無料で使えるので、そのまま続けてね。
        </p>
      </div>
    );
  }

  // できあがったリンク。コピーとLINE共有の両方を出す（片方だけだと詰まる）。
  if (link) {
    return (
      <div className="max-w-md mx-auto rounded-3xl bg-white border border-amber-200 p-6 text-left">
        <p className="font-bold text-gray-800 mb-2">
          おうちの人に、このリンクを見せてね
        </p>
        <p className="text-xs text-gray-500 leading-relaxed mb-4">
          プレミアムコースの説明と、お申し込みのページです。2週間で使えなくなります。
        </p>
        <p className="break-all text-xs bg-[#FAF9F7] rounded-xl p-3 mb-4">
          {link}
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(link)}
            className="flex-1 rounded-full border-2 border-gray-200 bg-white text-gray-700 font-bold py-3 active:scale-95 transition-transform"
          >
            リンクをコピー
          </button>
          <a
            href={`https://line.me/R/share?text=${encodeURIComponent(
              `チャットでスタディのプレミアムコースだよ。見てもらえるとうれしいです。
${link}`
            )}`}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full text-white font-bold py-3 active:scale-95 transition-transform"
            style={{ backgroundColor: LINE_GREEN }}
          >
            <LineIcon />
            LINEで送る
          </a>
        </div>
      </div>
    );
  }

  if (loading) {
    return <p className="text-sm text-gray-500">読み込んでいます…</p>;
  }

  // 未ログインなら、まず LINE ログイン（/scope・/ai と同じ方式）。
  if (!user) {
    return (
      <div>
        <Link
          to="/welcome?next=/premium"
          className="inline-flex items-center justify-center gap-2.5 rounded-full text-white font-bold px-9 py-4 text-lg shadow-sm active:scale-95 transition-transform"
          style={{ backgroundColor: LINE_GREEN }}
        >
          <LineIcon />
          おうちの人にわたすリンクを作る
        </Link>
        <p className="text-xs text-gray-500 mt-3">
          LINEでログインすると、その場でリンクが作れます
        </p>
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={createLink}
        disabled={busy}
        className="rounded-full bg-amber-500 text-white font-bold px-9 py-4 text-lg shadow-sm active:scale-95 disabled:opacity-60 transition-transform"
      >
        {busy ? '作成中…' : 'おうちの人にわたすリンクを作る'}
      </button>
      <p className="text-xs text-gray-500 mt-3 leading-relaxed">
        お支払いは保護者の方の画面で行います。
        <br />
        きみのスマホで料金が発生することはありません。
      </p>
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
    </div>
  );
}

function SectionTitle({ label, title }: { label: string; title: string }) {
  return (
    <div className="text-center mb-10">
      <p className="text-xs sm:text-sm font-bold text-amber-700 mb-2">
        {label}
      </p>
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 leading-snug">
        {title}
      </h2>
    </div>
  );
}

export function PremiumLandingPage() {
  useEffect(() => {
    document.title = 'プレミアムコース｜チャットでスタディ';
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-gray-800">
      {/* ============= Hero ============= */}
      <section className="px-4 pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="max-w-3xl mx-auto text-center">
          {!SIGNUP_OPEN && (
            <span className="inline-block rounded-full bg-amber-100 text-amber-800 px-4 py-1.5 text-xs font-bold mb-5">
              準備中 — まだ募集していません
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl font-bold leading-snug mb-5">
            問題が、毎日とどく。
            <br />
            プレミアムコース
          </h1>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8">
            無料だと、問題が届くのは週1回（月曜）だけ。
            <br className="hidden sm:block" />
            プレミアムなら、自分で選んだ時間に、毎日1問とどきます。
          </p>
          {/* 右側に余白のある構図で描いてある（文字を重ねずに横に置く想定）。
              ⚠️ 画像が無くてもレイアウトが崩れないよう、高さは指定しない。 */}
          <img
            src="/images/premium/hero.png"
            alt="朝の食卓で、スマホに今日の1問が届いた中学生"
            width={1200}
            height={800}
            loading="eager"
            className="w-full max-w-xl mx-auto rounded-3xl mb-8"
          />
          <div className="inline-flex items-baseline gap-2 mb-2">
            <span className="text-5xl sm:text-6xl font-bold text-amber-600">
              ¥{PRICE_YEN.toLocaleString()}
            </span>
            <span className="text-base text-gray-600">/ 月（税込）</span>
          </div>
          {/* ⚠️ 値ごろ感は「言い換え」まで。「最安」「日本一」は書かない（景表法）。 */}
          <p className="text-sm text-gray-600 mb-8">
            1日あたり約16円。ジュース1本より安い金額です。
          </p>
          <ApplyCta />
        </div>
      </section>

      {/* ============= いまも無料 ============= */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <SectionTitle
            label="まず、大事なこと"
            title="いま使えているものは、ぜんぶ無料のままです"
          />
          <ul className="grid sm:grid-cols-2 gap-3">
            {FREE_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl bg-[#FAF9F7] px-4 py-3"
              >
                <span className="text-amber-600 font-bold shrink-0">✓</span>
                <span className="text-sm sm:text-base text-gray-700">
                  {item}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-600 leading-relaxed mt-6 text-center">
            プレミアムを始めても、これらが使えなくなることはありません。
          </p>
        </div>
      </section>

      {/* ============= こんな人に ============= */}
      <section className="py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4">
          <SectionTitle label="こんな人に" title="心あたり、ありますか？" />
          <ul className="space-y-3">
            {[
              '月曜だけだと、次の週まで忘れてしまう',
              '自分からアプリを開くのが、なんとなく苦手',
              'テスト前だけじゃなく、毎日少しずつやりたい',
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 bg-white rounded-2xl border border-gray-200 px-5 py-4"
              >
                <span className="text-amber-600 font-bold shrink-0">・</span>
                <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-600 leading-relaxed mt-6 text-center">
            どれかに当てはまるなら、「届く」だけで変わることがあります。
          </p>
        </div>
      </section>

      {/* ============= プレミアムで増えること ============= */}
      {/* ⚠️ 3つだけ。AI の機能をここに足さない（¥480 に含まれていない）。 */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <SectionTitle
            label="プレミアムでできること"
            title="ちがうのは、この3つです"
          />
          <div className="space-y-4">
            {BENEFITS.map((b) => (
              <div
                key={b.title}
                className="bg-[#FAF9F7] rounded-3xl border border-amber-200 p-5 sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl shrink-0" aria-hidden="true">
                    {b.icon}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-gray-800 mb-1.5">
                      {b.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3">
                      {b.body}
                    </p>
                    <span className="inline-block rounded-full bg-white text-gray-600 text-xs px-3 py-1">
                      {b.free}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* ⚠️ ここを隠さない。「1問解く」は無料のままなので、
              知らずに課金させると 2026-08-17 の約束を裏切ることになる。 */}
          <p className="text-xs text-gray-500 leading-relaxed mt-6 text-center">
            ※「1問解く」で自分から解くのは、無料のままです。
            <br className="hidden sm:block" />
            プレミアムのちがいは「自分から開かなくても、届く」ことです。
          </p>
        </div>
      </section>

      {/* ============= 無料とのちがい ============= */}
      <section className="py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4">
          <SectionTitle label="くらべてみると" title="1か月でとどく問題の数" />
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-3xl border border-gray-200 p-6 text-center">
              <p className="text-sm font-bold text-gray-500 mb-3">無料</p>
              <p className="text-4xl font-bold text-gray-700 mb-1">
                4〜5<span className="text-base font-bold ml-1">問 / 月</span>
              </p>
              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                週1回（月曜）だけ届きます
              </p>
            </div>
            <div className="bg-white rounded-3xl border border-amber-200 p-6 text-center">
              <p className="text-sm font-bold text-amber-700 mb-3">
                プレミアム
              </p>
              <p className="text-4xl font-bold text-amber-600 mb-1">
                30<span className="text-base font-bold ml-1">問 / 月</span>
              </p>
              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                選んだ時間に、毎日1問届きます
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed mt-6 text-center">
            ※
            届く問題の数です。どちらも「1問解く」で、自分から何問でも解けます。
          </p>
        </div>
      </section>

      {/* ============= おうちの人に相談する ============= */}
      {/* ⚠️ 中学生は決済できない。だから「申し込む」ではなく
          **「おうちの人に渡すまで」**を導線として見せる。
          募集前でも手順は見せておく（何をすればいいか分かっていれば、開始時に動ける）。 */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <SectionTitle
            label="申し込みのしかた"
            title="おうちの人に、相談してみよう"
          />
          <ol className="space-y-3 mb-10">
            {[
              {
                n: '1',
                title: 'リンクを作る',
                body: '下のボタンを押すと、おうちの人に見せるページのリンクができます。',
              },
              {
                n: '2',
                title: 'おうちの人に見せる',
                body: 'コピーして送るか、「LINEで送る」からそのまま渡せます。きみが解いた問題数も一緒に伝わります。',
              },
              {
                n: '3',
                title: 'おうちの人が申し込む',
                body: 'お支払いはおうちの人の画面で完了します。きみのスマホで料金が発生することはありません。',
              },
            ].map((step) => (
              <li
                key={step.n}
                className="flex gap-4 bg-[#FAF9F7] rounded-2xl border border-gray-200 p-5"
              >
                <span className="shrink-0 w-8 h-8 rounded-full bg-amber-500 text-white font-bold flex items-center justify-center">
                  {step.n}
                </span>
                <span>
                  <span className="block font-bold text-gray-800 mb-1">
                    {step.title}
                  </span>
                  <span className="block text-sm text-gray-600 leading-relaxed">
                    {step.body}
                  </span>
                </span>
              </li>
            ))}
          </ol>
          <div className="text-center">
            <ApplyCta />
          </div>
        </div>
      </section>

      {/* ============= 保護者の方へ ============= */}
      <section className="py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4">
          <SectionTitle label="保護者の方へ" title="料金と、お支払いのこと" />
          <img
            src="/images/premium/parent.png"
            alt="スマホを見ながら子どもと話している保護者"
            width={1000}
            height={750}
            loading="lazy"
            className="w-full max-w-md mx-auto rounded-3xl mb-8"
          />
          <ul className="space-y-3 mb-6">
            {[
              {
                t: '月額 ¥480（税込）',
                d: 'お子さまが選んだ時間に、毎日1問が公式LINEへ届きます。',
              },
              {
                t: 'いつでも解約できます',
                d: '解約後は次の請求はありません。解約後も、無料の機能はこれまでどおりお使いいただけます。',
              },
              {
                t: 'お支払いはクレジットカード',
                d: '決済は Stripe を利用します。カード情報を当方で保持することはありません。',
              },
              {
                t: 'お申し込みは保護者の方の画面で',
                d: 'お子さまだけで契約が完了することはありません。',
              },
            ].map((item) => (
              <li
                key={item.t}
                className="bg-white rounded-2xl border border-gray-200 px-5 py-4"
              >
                <p className="font-bold text-gray-800 mb-1 text-sm sm:text-base">
                  {item.t}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.d}
                </p>
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            学習の記録はお子さまごとに保存されます。個人情報（本名・住所・学校名など）を、
            こちらから尋ねることはありません。
          </p>
          <p className="text-xs text-gray-500">
            <a href={LEGAL_URL} className="underline hover:text-gray-700">
              特定商取引法に基づく表記
            </a>
          </p>
        </div>
      </section>

      {/* ============= FAQ ============= */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <SectionTitle label="よくある質問" title="気になるところ" />
          <div className="space-y-3">
            {FAQ.map((qa) => (
              <details
                key={qa.q}
                className="bg-[#FAF9F7] rounded-2xl border border-gray-200 px-5 py-4"
              >
                <summary className="cursor-pointer font-bold text-gray-800 text-sm sm:text-base">
                  {qa.q}
                </summary>
                <p className="mt-3 text-sm text-gray-700 leading-relaxed">
                  {qa.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============= 最終 CTA ============= */}
      <section className="py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 leading-snug mb-4">
            {SIGNUP_OPEN
              ? 'おうちの人に、相談してみよう'
              : 'はじまったら、いちばんに知らせます'}
          </h2>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-8">
            {SIGNUP_OPEN
              ? 'リンクを作って見せるだけ。お支払いはおうちの人の画面で完了します。いつでもやめられます。'
              : 'いまは公式LINEの機能を、ぜんぶ無料で使ってみてください。'}
          </p>
          <ApplyCta />
        </div>
      </section>

      <footer className="py-10 text-center text-xs text-gray-500">
        <p className="mb-2">チャットでスタディ</p>
        <a href={CONTACT_URL} className="underline hover:text-gray-700">
          お問い合わせ
        </a>
        <span className="mx-2">|</span>
        <a href={LEGAL_URL} className="underline hover:text-gray-700">
          特定商取引法に基づく表記
        </a>
      </footer>
    </div>
  );
}

export default PremiumLandingPage;
