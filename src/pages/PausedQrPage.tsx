import { OFFICIAL_LINE_URL } from '../utils/officialLine';

export default function PausedQrPage() {
  return (
    <main className="mx-auto max-w-md px-6 py-12 text-stone-800">
      <h1 className="text-xl font-bold">つづもんは現在お休み中です</h1>
      <p className="my-5 text-sm leading-7">
        このQRコードからの出題や質問は現在ご利用いただけません。
        チャット解説で単元を選んで復習できます。
      </p>
      <a
        className="block rounded-xl bg-teal-700 p-4 text-center font-bold text-white"
        href="https://www.chatstudy.jp/practice/chats/"
      >
        チャット解説で単元を選ぶ
      </a>
      <a
        className="mt-4 block rounded-xl border border-green-700 p-4 text-center font-bold text-green-800"
        href={OFFICIAL_LINE_URL}
      >
        一問一答の公式LINEを開く
      </a>
    </main>
  );
}
