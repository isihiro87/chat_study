/**
 * 2026-12 ショートドラマ3本の案内を、中1・中2の2,000人（無作為・1人1通）へ送る。
 * 中3は受験生なので送らない。動画は全員同じで、前後の文章を4種類（各500人）に分けて比べる。
 * 本番では管理人2人にも、4種類のどれか1通ずつ送る。
 *
 *   npx tsx scripts/send-youtube-ab-test.ts            # 対象を抽選して保存（送信しない）
 *   npx tsx scripts/send-youtube-ab-test.ts --admin    # 管理人1名へテスト送信
 *   npx tsx scripts/send-youtube-ab-test.ts --execute  # 保存済みの2,000人へ送信
 *   npx tsx scripts/send-youtube-ab-test.ts --report   # 組別の開封・動画別タップを表示
 *
 * ブロック中・配信おやすみ中・管理人は除く。計測はLINEの集計単位（customAggregationUnits）。
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const here = dirname(fileURLToPath(import.meta.url));
const ADMIN_UID = 'U429b1d951fc7236c9e8e85e5ca96b910';
const ADMIN_SECONDARY = 'U732828c7b975479c97a104c5cbc45b7a';
const MONTH = '2026-12';
const CAMPAIGN = 'yt_202612c';
const STATS_FIELD = 'youtubeDramaNotice';
const TOTAL = 2000;
const GRADES = ['中1', '中2'];
const STATE = resolve(
  here,
  '../out/line-announce/youtube-drama-202612-4types.json'
);

type Key = 'A' | 'B' | 'C' | 'D';
/** sent は 500人ごとの送信記録（例 "A-0"） */
type State = { ids: Record<Key, string[]>; sent: Record<string, string> };
const KEYS: Key[] = ['A', 'B', 'C', 'D'];

// openExternalBrowser=1: LINE内ブラウザだとYouTubeに未ログインで、いいね・登録がしづらいため外で開く
const shorts = (id: string, title: string, text: string) => {
  const action = {
    type: 'uri',
    label: '動画を見る',
    uri: `https://www.youtube.com/shorts/${id}?openExternalBrowser=1`,
  };
  return {
    type: 'bubble',
    size: 'kilo',
    // 元画像が 720x1280 なので、同じ 9:16 で出して顔や文字を切らない
    hero: {
      type: 'image',
      url: `https://i.ytimg.com/vi/${id}/oardefault.jpg`,
      size: 'full',
      aspectRatio: '9:16',
      aspectMode: 'cover',
      action,
    },
    body: {
      type: 'box',
      layout: 'vertical',
      spacing: 'sm',
      contents: [
        {
          type: 'text',
          text: title,
          weight: 'bold',
          size: 'md',
          wrap: true,
          color: '#222222',
        },
        { type: 'text', text, size: 'sm', wrap: true, color: '#555555' },
      ],
    },
    footer: {
      type: 'box',
      layout: 'vertical',
      contents: [
        {
          type: 'button',
          style: 'primary',
          color: '#D93025',
          height: 'sm',
          action,
        },
      ],
    },
  };
};
// ⚠️ 動画を変えたら functions/src/aiChatPrompt.ts の NOTICE_VIDEOS も直す（AIが知っている内容）
const KOKUGO = shorts(
  'hzqNnmjYkoM',
  '国語が超苦手な生徒の心の中',
  '国語のテスト、まだ1行目。もう筆者と友達になれる気がしない…（40秒）'
);
const KANEMOCHI = shorts(
  'BVZyEzhWYgQ',
  '友達が金持ちだと気づいた瞬間選手権！',
  '5,000円の服、買えるか悩んでいたら友達は…？（31秒）'
);
const SEKIGAE = shorts(
  'xxo60VoRyxs',
  '席替えで実はハズレな席って？',
  '「当たり！」と思ったのに、授業が始まると…？（26秒）'
);

// 全員共通の締め
const TAIL = `見たら「○○の動画がおもしろかった」「こんな動画が見たい」など、感想やリクエストをこのトークに送ってくれるとうれしいな😊

これからも楽しんでもらえる動画を出していく予定！「いいね👍」とチャンネル登録で応援してね✨
▼チャンネルはこちら
https://www.youtube.com/channel/UC8wN9G_f_-ndSrKT1oYg_Zg?openExternalBrowser=1

※このお知らせは、いつものAIチャットとは別に送っているよ。動画のことをAIに質問しても、うまく答えられないことがあるかも🙏`;

// トークは一番下から目に入るので、前後どちらの文だけでも内容が分かるようにする
const build = (before: string, after: string) => [
  { type: 'text', text: before },
  {
    type: 'flex',
    altText: '学校あるあるのショートドラマ3本',
    contents: { type: 'carousel', contents: [SEKIGAE, KOKUGO, KANEMOCHI] },
  },
  { type: 'text', text: `${after}\n\n${TAIL}` },
];
const MESSAGES: Record<Key, unknown[]> = {
  // 息抜き
  A: build(
    `もうすぐ冬休みだね⛄
いつもは勉強の問題を届けているけど、今日は息抜きのお知らせ！

みんなに楽しんでもらいたくて、学校あるあるのショートドラマを作ってみたよ🎬
1本30秒くらい。気になるものから見てみてね👇`,
    `👆上の3本は、勉強の息抜きに作った学校あるあるのショートドラマだよ。1本30秒くらいだから、冬休みのひまな時間にもどうぞ！`
  ),
  // あるあるへの共感
  B: build(
    `席替えで「当たり！」と思ったのに、座ってみたら「思ってたのと違う…」ってなったことない？👀

そんな「学校あるある」を、1本30秒くらいのショートドラマにしてみたよ🎬
もうすぐ冬休みだし、今日は勉強の問題じゃなくて息抜きのお知らせ。「あるある！」ってなるか見てみてね👇`,
    `👆「あるある！」ってなった？
上の3本は、息抜きに作った学校あるあるのショートドラマだよ。1本30秒くらいだから、冬休みに友だちと見るのもおすすめ！`
  ),
  // 作った人の気持ち
  C: build(
    `いつも問題を解いてくれてありがとう！
もうすぐ冬休みだね⛄

これまでは勉強の配信ばかりだったけど、みんなに楽しんでもらいたくて、息抜き用のショートドラマを作ってみたよ🎬
学校あるあるの話で、1本30秒くらい。よかったら見てみてね👇`,
    `👆上の3本は、みんなに楽しんでもらいたくて作った学校あるあるのショートドラマだよ。1本30秒くらい。
勉強の配信とはちがう新しい挑戦だから、どうだったか教えてほしいな！`
  ),
  // どれが好きか選んでもらう
  D: build(
    `どれが一番おもしろいか、教えて！🙋

①席替えのハズレ席
②国語が超苦手な人の心の中
③友達が金持ちだと気づいた瞬間

もうすぐ冬休みだから、今日は息抜きのお知らせ。学校あるあるのショートドラマを3本作ってみたよ🎬 1本30秒くらいだよ👇`,
    `👆上の3本の中で、どれが一番おもしろかった？
勉強の息抜きに作った学校あるあるのショートドラマだよ。1本30秒くらいだから、冬休みのひまな時間にもどうぞ！`
  ),
};

/** AIが案内の中身を知った状態で返事できるように、送る相手へ印をつける。 */
async function markNotice(ids: string[]) {
  const db = getFirestore();
  const sentAtMs = Date.now();
  for (let i = 0; i < ids.length; i += 500) {
    const batch = db.batch();
    ids.slice(i, i + 500).forEach((id) =>
      batch.update(db.doc(`users/line:${id}`), {
        videoNotice: { sentAtMs },
      })
    );
    await batch.commit();
  }
}

const ADMIN_UIDS = [ADMIN_UID, ADMIN_SECONDARY];
const pickRandom = () => KEYS[Math.floor(Math.random() * KEYS.length)];

const token = readFileSync(resolve(here, '../functions/.env'), 'utf8')
  .match(/^LINE_MESSAGING_CHANNEL_ACCESS_TOKEN=(.*)$/m)?.[1]
  .trim()
  .replace(/^["']|["']$/g, '');
if (!token) throw new Error('LINE_MESSAGING_CHANNEL_ACCESS_TOKEN 未設定');

async function line(path: string, body?: unknown, headers = {}) {
  const res = await fetch(`https://api.line.me/v2/bot/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`LINE API ${path} ${res.status} ${text}`);
  return text ? JSON.parse(text) : {};
}
const hash = (s: string) => createHash('sha256').update(s).digest('hex');
const jstDay = (d = new Date()) =>
  new Date(d.getTime() + 9 * 3600_000).toISOString().slice(0, 10);
const save = (s: State) => {
  mkdirSync(dirname(STATE), { recursive: true });
  writeFileSync(STATE, JSON.stringify(s));
};

/** 対象者を集め、ハッシュ順に並べて先頭2,000人を4組に分ける。 */
async function draw(): Promise<State> {
  const db = getFirestore();
  const grades = new Map<string, string>();
  let cursor: FirebaseFirestore.QueryDocumentSnapshot | undefined;
  let read = 0;
  for (;;) {
    let q = db
      .collection('users')
      .orderBy('__name__')
      .select('lineUserId', 'grade', 'blocked', 'deliveryPaused')
      .limit(1000);
    if (cursor) q = q.startAfter(cursor);
    const snap = await q.get();
    read += snap.size;
    for (const d of snap.docs) {
      const { lineUserId, grade, blocked, deliveryPaused } = d.data();
      if (typeof lineUserId !== 'string' || !/^U[0-9a-f]{32}$/.test(lineUserId))
        continue;
      if (
        blocked === true ||
        deliveryPaused === true ||
        ADMIN_UIDS.includes(lineUserId)
      )
        continue;
      if (!GRADES.includes(grade)) continue;
      grades.set(
        lineUserId,
        typeof grade === 'string' && grade ? grade : '未設定'
      );
    }
    if (snap.size < 1000) break;
    cursor = snap.docs[snap.docs.length - 1];
  }
  const order = [...grades.keys()]
    .map((id) => [hash(`${CAMPAIGN}:${id}`), id])
    .sort((a, b) => (a[0] < b[0] ? -1 : 1))
    .map((x) => x[1]);
  console.log(`読み取り ${read}件 / 送れる人 ${order.length}人`);
  if (order.length < TOTAL) throw new Error('対象者が足りません');
  const ids = {} as State['ids'];
  KEYS.forEach((k, i) => {
    ids[k] = order.slice(0, TOTAL).filter((_, n) => n % KEYS.length === i);
    const c: Record<string, number> = {};
    ids[k].forEach(
      (id) => (c[grades.get(id)!] = (c[grades.get(id)!] ?? 0) + 1)
    );
    console.log(k, ids[k].length, c);
  });
  return { ids, sent: {} };
}

async function report(state: State) {
  for (const k of KEYS) {
    const at = state.sent[`${k}-0`];
    if (!at) {
      console.log(k, '未送信');
      continue;
    }
    const from = jstDay(new Date(at)).replace(/-/g, '');
    const to = jstDay().replace(/-/g, '');
    const r = await line(
      `insight/message/event/aggregation?customAggregationUnit=${CAMPAIGN}_${k}&from=${from}&to=${to}`
    );
    console.log(k, JSON.stringify(r, null, 1));
  }
}

async function main() {
  const flags = ['--admin', '--execute', '--report'].filter((f) =>
    process.argv.includes(f)
  );
  if (flags.length > 1) throw new Error('オプションは1つだけ指定してください');
  const mode = flags[0];
  const state: State | null = existsSync(STATE)
    ? JSON.parse(readFileSync(STATE, 'utf8'))
    : null;

  if (mode === '--report') {
    if (!state) throw new Error('送信記録がありません');
    return report(state);
  }

  const quota = (await line('message/quota')).value as number;
  const used = (await line('message/quota/consumption')).totalUsage as number;
  if (![quota, used].every(Number.isFinite))
    throw new Error('枠を取得できません');
  await Promise.all(
    KEYS.map((k) =>
      line('message/validate/multicast', { messages: MESSAGES[k] })
    )
  );
  console.log(
    `枠 ${quota} / 使用 ${used} / 残り ${quota - used}\u30004種類の検証: OK`
  );

  initializeApp({
    credential: applicationDefault(),
    projectId: 'chatstudy-63477',
  });
  if (mode === '--admin') {
    await markNotice([ADMIN_UID]);
    const k = pickRandom();
    await line('message/push', {
      to: ADMIN_UID,
      messages: MESSAGES[k],
      customAggregationUnits: [`${CAMPAIGN}_test`],
    });
    console.log(`管理人へ ${k} をテスト送信しました`);
    return;
  }

  if (mode !== '--execute') {
    if (state && Object.keys(state.sent).length)
      throw new Error('送信開始後は抽選し直せません');
    const docs = await Promise.all(
      ADMIN_UIDS.map((id) => getFirestore().doc(`users/line:${id}`).get())
    );
    if (docs.some((d) => !d.exists))
      throw new Error('登録の見つからない管理人がいます');
    console.log(
      `管理人 ${docs.length}人`,
      docs.map((d) => (d.data()?.blocked === true ? 'ブロック中' : 'OK'))
    );
    save(await draw());
    console.log('対象を保存しました（送信していません）');
    return;
  }

  if (!state)
    throw new Error('先にオプションなしで実行して対象を決めてください');
  if (jstDay().slice(0, 7) !== MONTH) throw new Error('12月の枠の期間外です');
  const todo = KEYS.flatMap((k) =>
    Array.from({ length: Math.ceil(state.ids[k].length / 500) }, (_, n) => ({
      k,
      job: `${k}-${n}`,
      ids: state.ids[k].slice(n * 500, (n + 1) * 500),
    }))
  ).filter((x) => !state.sent[x.job]);
  const admins = ADMIN_UIDS.map((id, i) => ({ id, job: `admin-${i}` })).filter(
    (x) => !state.sent[x.job]
  );
  if (!todo.length && !admins.length) throw new Error('すでに送信済みです');
  const count = todo.reduce((sum, x) => sum + x.ids.length, 0);
  if (count + admins.length > quota - used)
    throw new Error('残り枠が足りません');
  const ref = getFirestore().doc(`deliveryStats/${MONTH}`);
  for (const { k, job, ids } of todo) {
    await markNotice(ids);
    const h = hash(`${CAMPAIGN}:${job}:${ids.join(',')}`);
    const key = `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`;
    try {
      await line(
        'message/multicast',
        {
          to: ids,
          messages: MESSAGES[k],
          customAggregationUnits: [`${CAMPAIGN}_${k}`],
        },
        { 'X-Line-Retry-Key': key }
      );
    } catch (e) {
      // 409 = 同じキーの送信をLINEが受付済み（二重に送られていない）
      if (!String(e).includes(' 409 ')) throw e;
    }
    state.sent[job] = new Date().toISOString();
    save(state);
    console.log(`${job} ${ids.length}人へ送信`);
    await ref.set(
      {
        yearMonth: MONTH,
        totalPushCount: FieldValue.increment(ids.length),
        pushCountByType: { other: FieldValue.increment(ids.length) },
        [STATS_FIELD]: { count: FieldValue.increment(ids.length) },
        lastUpdatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );
  }
  for (const { id, job } of admins) {
    const k = pickRandom();
    await markNotice([id]);
    await line('message/push', {
      to: id,
      messages: MESSAGES[k],
      customAggregationUnits: [`${CAMPAIGN}_test`],
    });
    state.sent[job] = new Date().toISOString();
    save(state);
    console.log(`管理人 ${job} へ ${k} を送信`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
