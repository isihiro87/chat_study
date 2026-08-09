/**
 * 範囲設定メッセージ（短縮後）の見本を **管理人だけ** に push する。
 *
 * 本番と同じ関数（`lineScopeFlow`）から本文と Quick Reply を組むので、
 * 実際に生徒へ届くものと同じ見た目になる。
 *
 * ⚠️ push なので配信枠を消費する（送る教科・学年の数だけ）。
 *
 *   npx tsx scripts/_send-scope-preview-admin.ts             # 歴史中1 と 理科中3
 *   npx tsx scripts/_send-scope-preview-admin.ts history 3   # 教科・学年を指定
 *   npx tsx scripts/_send-scope-preview-admin.ts history 1 U…  # 宛先も指定
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const requireCjs = createRequire(import.meta.url);
const flow = requireCjs(
  '../functions/src/lineScopeFlow.ts'
) as typeof import('../functions/src/lineScopeFlow');

/** 既定の宛先＝管理人。 */
const DEFAULT_TO = 'U429b1d951fc7236c9e8e85e5ca96b910';
/** 「🔧 詳しく設定」の遷移先（本番の既定値と同じ）。 */
const SCOPE_URL = 'https://line.chatstudy.jp/scope?openExternalBrowser=1';

for (const line of readFileSync('functions/.env', 'utf8').split(/\r?\n/)) {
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
const TOKEN = process.env.LINE_MESSAGING_CHANNEL_ACCESS_TOKEN;
if (!TOKEN) {
  console.error('LINE_MESSAGING_CHANNEL_ACCESS_TOKEN が見つかりません');
  process.exit(1);
}

const args = process.argv.slice(2);
const to = args.find((a) => a.startsWith('U')) ?? DEFAULT_TO;
const subjectArg = args.find((a) => /^[a-z]+$/.test(a));
const gradeArg = args.find((a) => /^[123]$/.test(a));

/** 送る組み合わせ。指定が無ければ「いちばん短い例」と「いちばん長かった例」。 */
const TARGETS: Array<[string, number]> =
  subjectArg && gradeArg
    ? [[subjectArg, Number(gradeArg)]]
    : [
        ['history', 1],
        ['science', 3],
      ];

/** `ScopeQuickItem[]` を LINE の quickReply へ（webhook の `toLineQuickReply` と同形）。 */
function toLineQuickReply(items: flow.ScopeQuickItem[]) {
  return {
    items: items.map((it) => ({
      type: 'action' as const,
      action: it.url
        ? { type: 'uri' as const, label: it.label, uri: it.url }
        : {
            type: 'postback' as const,
            label: it.label,
            data: it.data as string,
            displayText: it.label,
          },
    })),
  };
}

for (const [subject, grade] of TARGETS) {
  if (!flow.supportsEraFlow(subject, grade)) {
    console.log(`${subject} 中${grade} は時代フロー非対応。スキップ`);
    continue;
  }
  const text = flow.buildGuideText(subject, grade);
  const items = flow.buildScopeQuickItems(subject, grade, [], SCOPE_URL);

  const res = await fetch('https://api.line.me/v2/bot/message/push', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${TOKEN}`,
    },
    body: JSON.stringify({
      to,
      messages: [
        {
          type: 'text',
          text: `［見本］${subject} 中${grade}・${items.length}チップ・本文${text.length}文字`,
        },
        { type: 'text', text, quickReply: toLineQuickReply(items) },
      ],
    }),
  });
  if (!res.ok) {
    console.error(
      `送信失敗 ${subject}中${grade}`,
      res.status,
      await res.text()
    );
    continue;
  }
  console.log(
    `送信 → ${to} : ${subject} 中${grade}（本文 ${text.length}文字 / チップ ${items.length}件）`
  );
}

// タップ後の確認文も、実際の文言を並べて確認できるようにする。
console.log('\n--- タップ後の確認文（参考） ---');
console.log(flow.buildPickConfirmText('add', '歴史の基礎', 1));
console.log(flow.buildPickConfirmText('remove', '歴史の基礎', 0));
console.log(flow.buildPickConfirmText('reset', '', 0));
