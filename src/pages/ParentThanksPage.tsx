/**
 * 決済完了ページ（ルート `/parents/thanks`）。Stripe の success_url がここへ戻す。
 *
 * ⚠️ **ここで「開通しました」と断言しない。** 権利を書くのは Stripe の webhook
 * （`stripeWebhook.ts`）で、戻ってきた瞬間にはまだ処理中のことがある。
 * 断言して実際は数十秒遅れると「払ったのに使えない」という問い合わせになる。
 */
import { useEffect } from 'react';

const CONTACT_URL = 'https://line.chatstudy.jp/liff/contact';

export function ParentThanksPage() {
  useEffect(() => {
    document.title = 'お申し込みありがとうございます｜チャットでスタディ';
  }, []);

  useEffect(() => {
    // ⚠️ **検索に載せない。** トークンごとの個別ページなので、
    //    インデックスされると意味がないうえ、URLが外に出る経路を増やす。
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      meta.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-gray-800">
      <div className="max-w-xl mx-auto px-5 py-16 text-center">
        <p className="text-5xl mb-6" aria-hidden="true">
          🎉
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug mb-5">
          お申し込みありがとうございます
        </h1>
        <div className="text-left bg-white rounded-2xl border border-gray-200 p-5 space-y-3 text-sm text-gray-700 leading-relaxed mb-8">
          <p>
            お子さまのアカウントで、まもなくプレミアムコースが使えるようになります。
            反映まで少し時間がかかる場合があります。
          </p>
          <p>
            公式LINEのメニューが切り替わり、
            <span className="font-bold">翌日から毎日1問</span>
            が届くようになります。
          </p>
          <p>
            解約はいつでも可能です。解約後も、無料の機能はこれまでどおりお使いいただけます。
          </p>
        </div>
        <p className="text-xs text-gray-500">
          10分たっても切り替わらない場合は
          <a href={CONTACT_URL} className="underline mx-1">
            お問い合わせ
          </a>
          までご連絡ください。
        </p>
      </div>
    </div>
  );
}

export default ParentThanksPage;
