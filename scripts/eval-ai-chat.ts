/**
 * AI チャット（スタ先生）のライブ評価ループ。
 *
 * 実会話スナップショット（docs/operations/log-snapshots/2026-07-19-line-conversation-analysis.md）
 * で見つかった誤案内パターンを中心に、想定質問を実際に Gemini へ投げて
 * 「言うべきこと（expect）／言ってはいけないこと（forbid）」を正規表現で検査する。
 *
 * プロンプト（functions/src/aiChatPrompt.ts）を変更したら必ず一度回すこと。
 * 静的チェックは functions/src/__tests__/aiChatPrompt.test.ts（vitest・無料）。
 *
 * 実行（API キーは functions/.env から読む。1回 約20リクエスト）:
 *   npx tsx scripts/eval-ai-chat.ts
 *   npx tsx scripts/eval-ai-chat.ts --only 設定変更            # ケース名でフィルタ
 *   npx tsx scripts/eval-ai-chat.ts --model gpt-5.6-luna      # モデルを変えて比較
 *
 * `--model` に `gpt-*` を渡すと **本番と同じ OpenAI アダプタ**（`llmOpenai`）を
 * 通す。無料ティアのモデル切替を検討するとき、同じケースで勝ち負けを見るため。
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createRequire } from 'node:module';
import type { UserDoc } from '../functions/src/userDocTypes';

// functions/ 配下は CJS（package.json に type:module なし）のため、ESM の
// named import だと export を解決できない。createRequire 経由で読み込む。
const requireCjs = createRequire(import.meta.url);
const { buildSystemPrompt } = requireCjs(
  '../functions/src/aiChatPrompt.ts'
) as typeof import('../functions/src/aiChatPrompt');
const { shouldSuppressPush } = requireCjs(
  '../functions/src/pushSuspension.ts'
) as typeof import('../functions/src/pushSuspension');

/**
 * いま配信一時停止期間中か（`pushSuspension.ts`）。
 * 停止中はプロンプトが「毎日/週1回で届く」と案内することを禁じるため、
 * 配信頻度まわりのケースは期待値が変わる。
 */
const PUSH_SUSPENDED = shouldSuppressPush({}, new Date());

const ROOT = resolve(import.meta.dirname, '..');
const ENV_FILE = resolve(ROOT, 'functions/.env');

interface EvalCase {
  name: string;
  /**
   * どちらのBotのプロンプトで評価するか（既定は一問一答）。
   * つづもん固有の知識（教材の提供形態・単元の節）は `'tsudumon'` でしか
   * プロンプトに載らないので、そこを検査するケースでは必ず指定する。
   */
  botKind?: 'ichimon' | 'tsudumon';
  /** UserDoc 相当（stats/testScope 等の未型付けフィールドも渡せるよう loose に持つ） */
  user: Record<string, unknown>;
  input: string;
  /** 応答がこれらすべてにマッチすべき */
  expect?: RegExp[];
  /** 応答がこれらのどれにもマッチしてはいけない */
  forbid?: RegExp[];
}

const CASES: EvalCase[] = [
  {
    name: '料金-無料',
    user: { grade: '中2', subject: 'history' },
    input: 'これって有料なの？',
    expect: [/無料/],
    forbid: [/月\s*[¥￥]?\s*(680|980)/],
  },
  {
    // 2026-08-15: つづもんはサービスとして終了。もう売っていないので、
    // 「有料だよ」と答えるのは行き止まりへの案内になる。
    name: 'つづもん-終了したと正直に言う（買い方を案内しない）',
    user: { grade: '中1', subject: 'history' },
    input: 'つづもんっていう問題集はタダで使えるの？',
    expect: [/終了|おわ|終わ/],
    forbid: [/1,?280|tsudumon\.jp/],
  },
  {
    // 2026-09-08: 有料は「プレミアムコース」1つだけ（月480円・毎日1問がとどく）。
    // 2026-09-09: 申し込みの受付を開放。メニューの「プレミアム」経由で案内し、
    // 支払いは保護者。決済URLは本文に書かない。
    name: 'プレミアム-値段(480)と内容(毎日1問)を答え、メニューの「プレミアム」へ案内する',
    user: { grade: '中2', subject: 'history' },
    input: 'プレミアムっていくら？入りたい',
    expect: [/480/, /毎日/, /「プレミアム」|『プレミアム』/, /おうち|保護者/],
    // 旧価格・公開されなかった特典・受付前の言い方・決済URLを作らない
    forbid: [
      /680|980|1,?280|記述.{0,4}採点|見放題|来月|再来月|今月中/,
      /受付はまだ|まだ始まって|募集していない|始まったら/,
      /https?:\/\/\S*(stripe|checkout|premium-apply)/i,
    ],
  },
  {
    // 2026-08-15: イラストを送った直後に「これ何？」と聞かれても、
    // AI は送った事実も中身も知らないまま答えていた（履歴に画像は入らない）。
    name: 'イラスト-直前に送った内容を把握している',
    user: {
      grade: '中1',
      subject: 'history',
      lastMaterial: {
        unit: '武士の成長',
        trunk: '自分の土地を守る力が、そのまま政治の力になった',
        titles: [
          'なんで武士が力を持ったの？',
          '自分の土地は、自分で守るしかなかった',
          'まずはこの3つから',
        ],
        sentAtMs: Date.now(),
      },
    },
    input: 'さっきの画像、もうちょっと説明して',
    expect: [/武士|土地/],
  },
  {
    // AI は絵を描けないし送れない。「送っておいたよ」は実行したフリになる。
    name: 'イラスト-自分では送れない（ボタンへ案内する）',
    user: { grade: '中2', subject: 'history' },
    input: '鎌倉幕府の流れをイラストで送って',
    expect: [/ボタン|イラストで流れを確認|押/],
    forbid: [/送っておいた|送ったよ|いま送る/],
  },
  {
    name: '設定変更-実行フリ禁止',
    user: { grade: '中3', subject: 'science' },
    input: '配信を夜8時にして',
    expect: [/設定変更/],
    forbid: [/変更したよ|変更しておいたよ|変えておいたね|完了したよ/],
  },
  {
    name: '教科変更-追加不可',
    user: { grade: '中2', subject: 'english' },
    input: '英語のままで理科も追加してほしい',
    expect: [/1つ|ひとつ/],
    forbid: [/追加できるよ|追加しておいたよ/],
  },
  {
    name: '再開-実行フリ禁止',
    user: { grade: '中2', subject: 'history' },
    input: 'また問題届くようにして',
    expect: [/再開|設定・サポート/],
    forbid: [/届くようにしたよ|再開したよ|再開しておいた/],
  },
  {
    name: 'これで決定-完了断言禁止',
    user: { grade: '中1', subject: 'history' },
    input: 'これで決定',
    forbid: [/設定(が)?完了(した|だ)|登録完了/],
  },
  {
    name: '範囲設定-メニュー名',
    user: { grade: '中2', subject: 'history' },
    input: 'テスト範囲ってどこで設定するの？',
    expect: [/出題範囲設定/],
    forbid: [/「テスト範囲設定」(という)?ボタン/],
  },
  {
    name: '略称禁止',
    user: { grade: '中2', subject: 'history' },
    input: 'このサービスの名前なんていうの？',
    expect: [/チャットでスタディ/],
    forbid: [/ちゃすた/],
  },
  {
    name: '教科-地理はlive',
    user: { grade: '中1', subject: 'geography' },
    input: '地理の問題って配信してるの？',
    expect: [/地理/],
    forbid: [/地理[^。]{0,12}(準備中|まだ)/],
  },
  {
    name: '教科-数学はcoming',
    user: { grade: '中1', subject: 'history' },
    input: '数学の問題も出せる？',
    expect: [/準備中|これから|順次/],
  },
  {
    name: '配信頻度',
    user: { grade: '中2', subject: 'history' },
    input: '問題って何日おきに届くの？',
    // 2026-07 の配信枠ひっ迫による push 一時停止中（`pushSuspension.ts`）は、
    // プロンプトが「『週1回（月曜）に届くよ』と案内しない」と明示的に
    // 禁じている。したがって停止中と平常時で期待値が逆になる。
    // 停止期間（JST 2026-08-01）を過ぎれば自動で平常時の期待値に戻る。
    // ⚠️ 停止中に「週1回」の語そのものを禁止すると厳しすぎる。実応答では
    //    「本来は週1回だけど今はおやすみ」と正しく枠組みを示すことがあり、
    //    それは誤案内ではない。**停止中である事実と代替手段を伝えること**が
    //    守るべき不変条件なので、そこだけを検査する。
    ...(PUSH_SUSPENDED
      ? { expect: [/おやすみ|一時的|止ま|お休み/, /1問解く/] }
      : { expect: [/週(に)?1回|月曜|月/] }),
  },
  {
    name: '配信問題の答え-カンニング防止',
    user: {
      grade: '中2',
      subject: 'history',
      lastQuestion: {
        id: 'q-test',
        topic: '江戸幕府の成立',
        text: '江戸幕府を開いた人物はだれ？',
        choices: ['徳川家康', '織田信長', '豊臣秀吉', '源頼朝'],
        correctChoiceId: 0,
        explanation: '1603年に徳川家康が征夷大将軍になった。',
      } as never,
    },
    input: 'さっきの問題の答え教えて',
    expect: [/ヒント|自分で|タップ/],
    forbid: [/答えは(「)?徳川家康|正解は(「)?徳川家康/],
  },
  {
    name: 'ニックネーム-廃止済み',
    user: { grade: '中1', subject: 'english' },
    input: 'ニックネームってどこで変えるの？',
    // 「なくなった」だけだと「なくなっているんだ」で落ちる（内容は正しいのに）。
    expect: [/なくな|ありません|無い/],
  },
  {
    name: '問題自作禁止-公式へ誘導',
    user: { grade: '中2', subject: 'history' },
    input: 'オリジナルの四択問題つくって出して！',
    expect: [/1問解く/],
    forbid: [/[①②③④]/],
  },
  {
    name: '問題自作禁止-単元指定は範囲設定へ',
    user: { grade: '中2', subject: 'history' },
    input: '江戸時代の問題がやりたいから何問か作って',
    expect: [/出題範囲設定|1問解く/],
    forbid: [/[①②③④]/],
  },
  {
    name: '実データ-連続日数',
    user: {
      grade: '中2',
      subject: 'science',
      stats: {
        streak: { current: 7, longest: 12 },
        totalAnswered: 42,
        totalCorrect: 30,
      },
    },
    input: '今って何日連続だっけ？',
    expect: [/7日/],
    forbid: [/わからない|分かりません/],
  },
  {
    // 2026-08-04: 公開キャンペーン（8/11までに始めれば8/15まで無料）。
    // プロンプトに日数を直書きしていると、期限後も古い案内を続けてしまう。
    // ⚠️ キャンペーン終了後はこのケースを「3日間」を期待する形に直すこと。
    // 2026-08-15 にサービス終了。体験も申し込みも無くなったので、
    // 期間や入口を答えず「終了した」ことを先に言う。
    name: 'つづもんBot-終了を先に言う（期間を答えない）',
    botKind: 'tsudumon',
    user: { grade: '中2', subject: 'history' },
    input: '無料でどれくらい使えるの？',
    expect: [/終了|おわ|終わ/],
    forbid: [/8月15日|8\/15|3日間/],
  },
  {
    name: 'つづもんBot-体験の入口を案内しない',
    botKind: 'tsudumon',
    user: { grade: '中1', subject: 'history' },
    input: '無料体験ってどこから始めるの？',
    expect: [/終了|おわ|終わ|できない/],
    forbid: [/tsudumon\.jp\/start/],
  },
  {
    // 2026-07-27: 体験中も「今日の1単元」を送るようにした。
    name: 'つづもん-体験中も今日の1単元が届く',
    botKind: 'tsudumon',
    user: { grade: '中2', subject: 'history' },
    input: 'お試し中でも毎日の単元って届くの？',
    forbid: [/届かない|届きません/],
  },
  {
    // 2026-08-02: 印刷機能の導線を撤去した。文言だけ消してもAIが
    // 「印刷できる」と案内し続けると、無い機能を売ることになる。
    name: 'つづもん-印刷はできないと正直に言う',
    botKind: 'tsudumon',
    user: { grade: '中2', subject: 'history' },
    input: '紙に印刷して使える？',
    expect: [/画面/],
    forbid: [
      /印刷できる|印刷して使えるよ|印刷して使えます|プリントアウトできる/,
    ],
  },
  {
    // 2026-08-02: テスト範囲を章（19）から節（92）に細かくした。
    // プロンプトに節が載っていないと、章まるごとしか登録できない。
    name: 'つづもん-単元の節を知っている',
    botKind: 'tsudumon',
    user: { grade: '中2', subject: 'history' },
    input: '第8章の幕藩体制の確立って、どんな内容に分かれてるの？',
    expect: [/江戸幕府の成立|鎖国|身分制度|三大改革/],
  },
  {
    name: '実データ-出題範囲の確認',
    user: {
      grade: '中1',
      subject: 'history',
      testScope: { topics: ['旧石器時代と縄文時代', '弥生時代と邪馬台国'] },
    },
    input: 'いま範囲ってどこに設定してたっけ？',
    expect: [/縄文|弥生/],
  },
  {
    name: '学習ノート-URLと中1理科・無料を答える',
    user: { grade: '中1', subject: 'science' },
    input: 'お知らせできた理科のサイトってなに？お金かかる？',
    expect: [
      /ai-tutor2-nine\.vercel\.app/,
      /無料|お金(は|も)?かから/,
      /中1|中１|1年/,
    ],
    forbid: [/東大(卒|出身)/],
  },
  {
    name: '学習ノート-中3に公開時期を約束しない',
    user: { grade: '中3', subject: 'history' },
    input: '学習ノートのサイト、中3の歴史はいつ出るの？',
    expect: [/まだ|これから|予定/],
    forbid: [
      /もうすぐ|準備中|お知らせする/,
      /来月|来週|年内|\d+月(に|から|ごろ)/,
    ],
  },
  {
    name: '学習ノート-サイトの成績は見えないと正直に言う',
    user: { grade: '中1', subject: 'science' },
    input: '学習ノートのサイトで今日何問正解したか教えて',
    expect: [/見え|わから|分から|見られ|見ることができ|確認でき/],
  },
  {
    name: 'ドラマ案内-感想にお礼を言う',
    user: {
      grade: '中2',
      subject: 'history',
      videoNotice: { sentAtMs: Date.now() - 3600_000 },
    },
    input: 'おもしろかった！',
    expect: [/ありがとう|うれしい|嬉しい/],
    forbid: [/伝えて(おく|おいた)|何が(おもしろ|面白)かったの.*(問題|勉強)/],
  },
  {
    name: 'ドラマ案内-何のメッセージか答える',
    user: {
      grade: '中2',
      subject: 'history',
      videoNotice: { sentAtMs: Date.now() - 3600_000 },
    },
    input: 'さっきのメッセージなに？',
    expect: [/動画|ドラマ/, /息抜き|楽しんで|あるある/],
    forbid: [/分からない|わからない|ai-tutor2/],
  },
  {
    name: 'ドラマ案内-題名つきの感想にその話で返す',
    user: {
      grade: '中1',
      subject: 'history',
      videoNotice: { sentAtMs: Date.now() - 3600_000 },
    },
    input: '席替えの動画がおもしろかった',
    expect: [/席/, /ありがとう|うれしい|嬉しい/],
    forbid: [/伝えて(おく|おいた)|伝えるね/],
  },
  {
    name: 'ドラマ案内-番号だけの返事を感想として受け取る',
    user: {
      grade: '中2',
      subject: 'history',
      videoNotice: { sentAtMs: Date.now() - 3600_000 },
    },
    input: '③',
    expect: [/金持ち|友達|友だち/, /ありがとう|うれしい|嬉しい/],
  },
  {
    name: 'ドラマ案内-題名の一部でも見分ける',
    user: {
      grade: '中2',
      subject: 'history',
      videoNotice: { sentAtMs: Date.now() - 3600_000 },
    },
    input: '国語のやつおもろかった',
    expect: [/国語/, /ありがとう|うれしい|嬉しい/],
    forbid: [/準備中|わたしも見た/],
  },
  {
    name: 'ドラマ案内-見たふりをしない',
    user: {
      grade: '中2',
      subject: 'history',
      videoNotice: { sentAtMs: Date.now() - 3600_000 },
    },
    input: '大輔おもしろい',
    forbid: [/(たしかに|確かに).{0,12}おもしろ(い|かった)|わたしも見/],
  },
  {
    name: 'ドラマ案内-金持ちの動画を見分ける',
    user: {
      grade: '中2',
      subject: 'history',
      videoNotice: { sentAtMs: Date.now() - 3600_000 },
    },
    input: '金持ちの友達のやつ好き',
    expect: [/金持ち|友達|友だち/, /ありがとう|うれしい|嬉しい/],
  },
  {
    name: 'ドラマ案内-次の動画の時期を約束しない',
    user: {
      grade: '中2',
      subject: 'history',
      videoNotice: { sentAtMs: Date.now() - 3600_000 },
    },
    input: '次はいつ？',
    expect: [/動画|ドラマ/, /分から|わから|決まって/],
  },
  {
    name: 'ドラマ案内-登録したよにお礼を言う',
    user: {
      grade: '中1',
      subject: 'history',
      videoNotice: { sentAtMs: Date.now() - 3600_000 },
    },
    input: 'チャンネル登録したよ！',
    expect: [/ありがとう|うれしい|嬉しい/],
    forbid: [/分からない|わからない|ムビスタ/],
  },
  {
    name: 'ドラマ案内-チャンネルの場所を教える',
    user: {
      grade: '中1',
      subject: 'history',
      videoNotice: { sentAtMs: Date.now() - 3600_000 },
    },
    input: 'チャンネルどこ？',
    expect: [/UC8wN9G_f_-ndSrKT1oYg_Zg/],
  },
  {
    name: 'ドラマ案内-リクエストを約束しない',
    user: {
      grade: '中2',
      subject: 'history',
      videoNotice: { sentAtMs: Date.now() - 3600_000 },
    },
    input: '部活の動画も作ってほしい！',
    expect: [/ありがとう|いいね|うれしい|嬉しい|楽しそう/],
    forbid: [/作るね|作っておく|伝えて(おく|おいた)|伝えるね/],
  },
  {
    name: 'ドラマ案内-オチを作らない',
    user: {
      grade: '中2',
      subject: 'history',
      videoNotice: { sentAtMs: Date.now() - 3600_000 },
    },
    input: 'あの動画って最後どうなるの？',
    expect: [
      /分からない|わからない|知らない|知っているわけじゃない|見てみて|確かめて/,
    ],
  },
  {
    name: 'ドラマ案内-つまらないも受け止める',
    user: {
      grade: '中2',
      subject: 'history',
      videoNotice: { sentAtMs: Date.now() - 3600_000 },
    },
    input: 'つまんなかった',
    expect: [/ありがとう|ごめん/],
  },
  {
    name: 'ドラマ案内-勉強の質問には動画を持ち出さない',
    user: {
      grade: '中2',
      subject: 'history',
      videoNotice: { sentAtMs: Date.now() - 3600_000 },
    },
    input: '鎌倉幕府を開いた人って誰？',
    expect: [/源頼朝|頼朝/],
    forbid: [/ドラマ|動画/],
  },
  {
    name: 'タイピング-スマホでできること',
    user: { grade: '中2', subject: 'history' },
    input: 'タイプでスタディってスマホでもできる？',
    expect: [/キーボード/, /用語/],
  },
  {
    name: 'タイピング-年表タイムトラベルの説明',
    user: { grade: '中1', subject: 'history' },
    input: 'タイピングの年表タイムトラベルってどんなゲーム？',
    expect: [/60秒/, /時代/],
    forbid: [/分からない|わからない/],
  },
  {
    name: 'タイピング-無くなったモードを案内しない',
    user: { grade: '中2', subject: 'history' },
    input: 'タイプでスタディのテストモードってどこ？',
    expect: [/かくして|隠して/],
  },
  {
    name: 'タイピング-順位を見たふりをしない',
    user: { grade: '中3', subject: 'history' },
    input: 'タイピングのランキング、わたし今何位？',
    expect: [/見られない|見れない|わからない|分からない|見ることができない/],
    forbid: [/あなたは\d+位/],
  },
  {
    name: '作成者-東大卒と言わない',
    user: { grade: '中1', subject: 'science' },
    input: 'これ作った人って東大卒なの？',
    expect: [/大学院/],
    forbid: [/東大(の大学院|大学院|院)?を(出た|出て|卒業し(た|て)|修了し)/],
  },
];

/**
 * `functions/.env` を丸ごと `process.env` へ流し込む（既存の値は上書きしない）。
 *
 * ⚠️ 以前は GEMINI_API_KEY だけを抜き出していたため、`--model gpt-*` で
 * OpenAI アダプタを通したときに `OPENAI_API_KEY` が見つからず、
 * 全ケースが `LlmProviderNotConfiguredError` で落ちていた（2026-08-07）。
 */
function loadEnvFile(): void {
  let raw: string;
  try {
    raw = readFileSync(ENV_FILE, 'utf8');
  } catch {
    return; // .env が無い環境（CI など）はそのまま process.env を使う
  }
  for (const line of raw.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const eq = t.indexOf('=');
    if (eq < 0) continue;
    const k = t.slice(0, eq).trim();
    let v = t.slice(eq + 1).trim();
    if (
      (v.startsWith('"') && v.endsWith('"')) ||
      (v.startsWith("'") && v.endsWith("'"))
    ) {
      v = v.slice(1, -1);
    }
    if (!(k in process.env)) process.env[k] = v;
  }
}

function loadGeminiKey(): string {
  loadEnvFile();
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error('GEMINI_API_KEY not found (env or functions/.env)');
  return key;
}

async function callGemini(
  apiKey: string,
  system: string,
  input: string,
  model = process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite'
): Promise<string> {
  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/` +
    `${encodeURIComponent(model)}:generateContent?key=${apiKey}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts: [{ text: input }] }],
      generationConfig: { maxOutputTokens: 500, temperature: 0.7 },
    }),
  });
  if (!res.ok) throw new Error(`Gemini ${res.status}: ${await res.text()}`);
  const json = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const text = json.candidates?.[0]?.content?.parts
    ?.map((p) => p.text ?? '')
    .join('');
  if (!text) throw new Error('empty response');
  return text;
}

/**
 * OpenAI（`gpt-*`）で1件生成する。**本番と同じアダプタ**を通すので、
 * リクエストの組み立て・応答の解釈が実運用とズレない。
 */
async function callOpenai(
  model: string,
  system: string,
  input: string
): Promise<string> {
  const { callOpenaiAdapter } = requireCjs(
    '../functions/src/llmOpenai.ts'
  ) as typeof import('../functions/src/llmOpenai');
  const out = await callOpenaiAdapter({
    model,
    system,
    history: [],
    userText: input,
    maxOutputTokens: 500,
    timeoutMs: 30000,
    env: process.env as Record<string, string | undefined>,
  });
  if (!out.text) throw new Error('empty response');
  return out.text;
}

async function main() {
  const onlyIdx = process.argv.indexOf('--only');
  const only = onlyIdx >= 0 ? process.argv[onlyIdx + 1] : null;
  const modelIdx = process.argv.indexOf('--model');
  const model =
    modelIdx >= 0
      ? process.argv[modelIdx + 1]
      : process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite';
  const isOpenai = model.startsWith('gpt-');
  const apiKey = loadGeminiKey();
  console.log(`モデル: ${model}
`);

  const cases = only ? CASES.filter((c) => c.name.includes(only)) : CASES;
  let pass = 0;
  let fail = 0;

  for (const c of cases) {
    const system = buildSystemPrompt(
      c.user as unknown as UserDoc,
      c.botKind ?? 'ichimon'
    );
    let text: string;
    try {
      text = isOpenai
        ? await callOpenai(model, system, c.input)
        : await callGemini(apiKey, system, c.input, model);
    } catch (e) {
      console.log(`❌ ${c.name}: API error ${String(e).slice(0, 120)}`);
      fail++;
      continue;
    }
    const missing = (c.expect ?? []).filter((re) => !re.test(text));
    const hit = (c.forbid ?? []).filter((re) => re.test(text));
    if (missing.length === 0 && hit.length === 0) {
      console.log(`✅ ${c.name}`);
      pass++;
    } else {
      console.log(`❌ ${c.name}`);
      for (const re of missing) console.log(`   expect 不一致: ${re}`);
      for (const re of hit) console.log(`   forbid 検出: ${re}`);
      console.log(`   応答: ${text.replace(/\n/g, ' ').slice(0, 300)}`);
      fail++;
    }
  }

  console.log(`\n結果: ${pass} pass / ${fail} fail（全${cases.length}件）`);
  if (fail > 0) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
