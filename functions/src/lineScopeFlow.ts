/**
 * 公式LINE トーク内「出題範囲設定」フロー（Quick Reply 逐次選択）の純粋ロジック。
 *
 * 副作用なし（Firestore / LINE API を触らない）。webhook 側のハンドラから呼ばれ、
 * 選択状態のトグル・eraId -> topic.name 展開・Quick Reply の中身（label/data/url）の
 * 組み立てを担う。テストは __tests__/lineScopeFlow.test.ts。
 *
 * 状態（教科・学年・選択中の era 集合）は postback data に往復させて保持し、
 * トグルのたびに Firestore を読まない（CLAUDE.md の read 規律）。
 */

import {
  lineScopeEras,
  type EraMeta,
  type ScopeSubjectId,
  type ScopeGrade,
} from './generated/line-scope-eras.generated';

/** Quick Reply / postback の安全上限。 */
export const QUICK_REPLY_LABEL_MAX = 20;
export const POSTBACK_DATA_MAX = 300;
/**
 * LINE Quick Reply の items 上限は 13。これを超えると LINE が reply 全体を
 * 400 で拒否し、ユーザーには「何も起きない（範囲設定が進められない）」状態になる。
 * era チップ数が多い学年（例: 中3理科=11単元）でも必ずこの上限内に収める。
 */
export const QUICK_REPLY_ITEM_MAX = 13;

/** トーク内フローで提示する Quick Reply 1 件分の抽象表現（LINE 形式は webhook 側で組む）。 */
export interface ScopeQuickItem {
  /** チップに表示するラベル（20字以内）。 */
  label: string;
  /** postback アクションのとき: data 文字列。 */
  data?: string;
  /** uri アクションのとき: 遷移先 URL。 */
  url?: string;
}

/** 指定教科・学年の時代メタ一覧（表示順）。未対応は空配列。 */
export function getEraMetas(subject: string, grade: number): EraMeta[] {
  const bySubject = lineScopeEras[subject as ScopeSubjectId];
  if (!bySubject) return [];
  return bySubject[grade as ScopeGrade] ?? [];
}

/**
 * トーク内の単元（歴史は時代）選択フローが使えるか。
 * 単元が 2 つ以上ある教科・学年のみ（0〜1 個なら /scope ページへフォールバック）。
 */
export function supportsEraFlow(subject: string, grade: number): boolean {
  return getEraMetas(subject, grade).length >= 2;
}

/** postback data の sel（カンマ連結 eraId）をパース。空・null は []。 */
export function parseSel(raw: string | null | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

/** sel を data 用文字列にシリアライズ。 */
export function serializeSel(sel: string[]): string {
  return sel.join(',');
}

/**
 * sel に eraId をトグル（あれば外す／なければ追加）。
 * 結果は時代の表示順に正規化し、未知 eraId は捨てる。
 */
export function toggleEra(
  subject: string,
  grade: number,
  sel: string[],
  eraId: string
): string[] {
  const order = getEraMetas(subject, grade).map((e) => e.eraId);
  const set = new Set(sel.filter((id) => order.includes(id)));
  if (set.has(eraId)) {
    set.delete(eraId);
  } else if (order.includes(eraId)) {
    set.add(eraId);
  }
  return order.filter((id) => set.has(id));
}

/** 選択中 era を表示順に正規化（未知 eraId を除去）。 */
export function normalizeSel(
  subject: string,
  grade: number,
  sel: string[]
): string[] {
  const order = getEraMetas(subject, grade).map((e) => e.eraId);
  const set = new Set(sel);
  return order.filter((id) => set.has(id));
}

/**
 * 選択中の era を testScope.topics（= topic.name = questions.topic）に展開。
 * 未知 eraId は無視、重複は除去。
 */
export function expandErasToTopics(
  subject: string,
  grade: number,
  sel: string[]
): string[] {
  const metas = getEraMetas(subject, grade);
  const byId = new Map(metas.map((m) => [m.eraId, m]));
  const out: string[] = [];
  const seen = new Set<string>();
  for (const eraId of sel) {
    const meta = byId.get(eraId);
    if (!meta) continue;
    for (const name of meta.topics) {
      if (seen.has(name)) continue;
      seen.add(name);
      out.push(name);
    }
  }
  return out;
}

// --- 「まだ習ってない」ワンタップ出題除外 ---

export type NotLearnedMode = 'single' | 'after';

/**
 * 「まだ習ってない」タップ後の新しい testScope.topics を計算する（純粋関数）。
 *
 * - 粒度は era（大枠）ではなく topic（= questions.topic の細かい範囲）単位。
 * - mode 'single': その topic だけを出題から外す。
 * - mode 'after': その topic から先を外す。ただし**理科は同じ単元（era）の中の
 *   それ以降だけ**（分野が並列で、単元をまたぐ「以降」はカリキュラム順として
 *   成立しないため）。他教科は era 順 × era 内 topic 順の全体並びで以降すべて。
 * - 母集合は現 testScope.topics（未設定なら当該教科×学年の全 topic）。
 *   未設定ユーザーがタップした場合は「全 topic − 除外分」が新規スコープになる
 *   （実質の範囲設定代行）。
 *
 * @returns 新スコープと除外リスト。topic が当該教科×学年に無ければ null。
 *          topics が空になり得る（先頭 topic で 'after' 等）ので呼び出し側でガードする。
 */
export function computeScopeAfterNotLearned(opts: {
  subject: string;
  grade: number;
  topic: string;
  currentTopics: string[] | null;
  mode: NotLearnedMode;
}): { topics: string[]; excluded: string[] } | null {
  const { subject, grade, topic, currentTopics, mode } = opts;
  const metas = getEraMetas(subject, grade);
  const allTopics = metas.flatMap((m) => m.topics);
  if (!allTopics.includes(topic)) return null;

  const base =
    currentTopics && currentTopics.length > 0 ? currentTopics : allTopics;

  let excludeList: string[];
  if (mode === 'single') {
    excludeList = [topic];
  } else if (subject === 'science') {
    const era = metas.find((m) => m.topics.includes(topic));
    const idx = era ? era.topics.indexOf(topic) : -1;
    excludeList = era && idx >= 0 ? era.topics.slice(idx) : [topic];
  } else {
    excludeList = allTopics.slice(allTopics.indexOf(topic));
  }

  const excludeSet = new Set(excludeList);
  const topics = base.filter((t) => !excludeSet.has(t));
  // excluded は「実際に母集合から外れたもの」だけ返す（確認文の件数表示用）。
  const baseSet = new Set(base);
  const excluded = excludeList.filter((t) => baseSet.has(t));
  return { topics, excluded };
}

// --- postback data ビルダー ---

export function buildPickData(
  subject: string,
  grade: number,
  sel: string[],
  eraId: string
): string {
  const params = new URLSearchParams({
    type: 'scope_pick',
    s: subject,
    g: String(grade),
    sel: serializeSel(sel),
    era: eraId,
  });
  return params.toString();
}

export function buildResetData(subject: string, grade: number): string {
  const params = new URLSearchParams({
    type: 'scope_pick',
    s: subject,
    g: String(grade),
    reset: '1',
  });
  return params.toString();
}

export function buildCommitData(
  subject: string,
  grade: number,
  sel: string[]
): string {
  const params = new URLSearchParams({
    type: 'scope_commit',
    s: subject,
    g: String(grade),
    sel: serializeSel(sel),
  });
  return params.toString();
}

/**
 * 「これで決定」flexボタン用。sel を持たない（保存済み testScope を読んで確定する）。
 * Quick Reply チップは次の発言で消えるため、履歴に残る flex ボタンから確定できる
 * ようにする。古いバブルのボタンを押しても常に最新の保存状態が反映される。
 */
export function buildFinishData(subject: string, grade: number): string {
  const params = new URLSearchParams({
    type: 'scope_finish',
    s: subject,
    g: String(grade),
  });
  return params.toString();
}

/**
 * 保存済み topics から選択中 era を逆算する（era の全 topic が含まれるものだけ）。
 * /scope ページで topic 単位の部分選択をした場合は該当 era が入らないことがある。
 */
export function topicsToSel(
  subject: string,
  grade: number,
  topics: string[]
): string[] {
  const set = new Set(topics);
  return getEraMetas(subject, grade)
    .filter((m) => m.topics.length > 0 && m.topics.every((t) => set.has(t)))
    .map((m) => m.eraId);
}

/** 「学年ぜんぶでOK」＝範囲解除（topics=[]）。 */
export function buildClearCommitData(subject: string, grade: number): string {
  const params = new URLSearchParams({
    type: 'scope_commit',
    s: subject,
    g: String(grade),
    sel: '',
  });
  return params.toString();
}

/** 「詳しく設定」= /scope へ。現在の sel があれば ?eras= を付ける。 */
export function buildDetailUrl(baseUrl: string, sel: string[]): string {
  if (sel.length === 0) return baseUrl;
  const sep = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${sep}eras=${encodeURIComponent(serializeSel(sel))}`;
}

// --- 表示テキスト ---

/** チップのラベル（✅/⬜ + 短縮名）。 */
export function eraChipLabel(meta: EraMeta, selected: boolean): string {
  return `${selected ? '✅' : '⬜'}${meta.shortName}`;
}

/**
 * 最初のガイド本文。
 *
 * ## ⚠️ 単元の一覧は本文に書かない（2026-08-09 変更）
 * 以前は各 era を「短縮名（時期）＋代表用語」の2行で並べていたが、
 * **同じ単元名は Quick Reply のチップにも出ている**ので情報が二重だった。
 * 単元数が多い学年ほど壁のような文章になり、中3理科では **544文字・26行**。
 * スマホでは本文を読み飛ばしてチップだけ見るのが実態なので、本文は
 * チップの使い方だけに絞る（約60文字）。
 *
 * 失う「（中3 4〜5月ごろ）」の時期目安は本文には戻さない。
 * ⚠️ **単元の並び順を「習う順」と説明してはいけない**（2026-08-09 指摘）。
 * 教科書や学校によって進む順序は変わるので、こちらの並び順を学校の進度と
 * 同じであるかのように書くと事実と食い違う。時期や代表用語まで見たい人は
 * 「🔧 詳しく設定」のページで確認できる。
 *
 * ⚠️ 引数は使わないが、教科・学年ごとに文面を変えたくなったときのために残す。
 */
export function buildGuideText(_subject: string, _grade: number): string {
  return (
    '📚 テスト範囲をえらぼう\n' +
    '下のボタンから、習ったところをタップしてね（複数OK・あとで変えられるよ）。\n' +
    '終わったら「これで決定」を押してね。'
  );
}

/**
 * トグル後の確認文。タップ＝即保存が伝わる短さにする。
 *
 * ⚠️ **1行に収める**（2026-08-09）。以前は追加時に
 * 「このまま続けて選べるよ。終わったら『これで決定』を押してね。」を毎回付けており、
 * 平均2.5単元選ぶ＝**同じ案内が2〜3回積み上がって**いた。
 * その案内はガイド本文（`buildGuideText`）に一度だけ書いてある。
 */
export function buildPickConfirmText(
  kind: 'add' | 'remove' | 'reset',
  eraName: string,
  count: number
): string {
  if (kind === 'reset') {
    return '↩ ぜんぶ解除したよ（今は学年ぜんぶから出題）。';
  }
  if (kind === 'add') {
    return `✅「${eraName}」を追加（計${count}）`;
  }
  return `⬜「${eraName}」を範囲から外したよ（計${count}）`;
}

/** 確定後の確認文。 */
export function buildCommitText(
  subject: string,
  grade: number,
  sel: string[]
): string {
  if (sel.length === 0) {
    return '📖 学年ぜんぶから出題するよ。いつでも範囲設定から変えられるよ。';
  }
  const metas = getEraMetas(subject, grade);
  const byId = new Map(metas.map((m) => [m.eraId, m.shortName]));
  const names = sel.map((id) => byId.get(id) ?? id).join('・');
  return `✅ テスト範囲を設定したよ！\n【${names}】\nこれから毎日の1問はこの範囲から届くよ。間違えても範囲設定からいつでも変えられるよ。`;
}

/**
 * 詳しく設定ページ（`/scope`）で保存したときの確認文（`onTestScopeSaved` の push）。
 *
 * ⚠️ **`buildCommitText` と同じ長さ感に保つこと。** 2026-08-09 にトーク内フローだけ
 * コンパクト化し、**こちらを直し忘れて**「・単元名」を最大30行並べる文が
 * 2026-08-17 まで送られ続けていた。2つの入口で同じ操作なのに文面が別物になるので、
 * **同じファイルに並べて置いてある**。片方を変えるときはもう片方も見ること。
 */
export function buildScopeSavedText(topics: readonly string[]): string {
  if (topics.length === 0) {
    return (
      '✅ 出題範囲を「学年ぜんぶ」に設定したよ！\n' +
      '学年の全範囲から1問ずつ届くよ。範囲設定からいつでも絞り込めるよ。'
    );
  }
  // 単元名を全部並べない。数と先頭数件があれば「合っているか」は確かめられる。
  const MAX_LIST = 3;
  const shown = topics.slice(0, MAX_LIST).join('・');
  const more =
    topics.length > MAX_LIST ? ` ほか${topics.length - MAX_LIST}件` : '';
  return (
    `✅ 出題範囲を設定したよ！（${topics.length}単元）\n` +
    `【${shown}${more}】\n` +
    'この範囲から1問ずつ届くよ。範囲設定からいつでも変えられるよ。'
  );
}

/**
 * Quick Reply の中身一式を組み立てる（LINE 形式への変換は webhook 側）。
 * era チップ（✅/⬜）＋ 固定チップ（↩最初から / 🔧詳しく設定 / ✅決定(N) / 📖学年ぜんぶ）。
 */
export function buildScopeQuickItems(
  subject: string,
  grade: number,
  sel: string[],
  detailBaseUrl: string
): ScopeQuickItem[] {
  const metas = getEraMetas(subject, grade);
  const selSet = new Set(sel);

  // era チップは常に全件出す（隠すと選べない単元が生まれる）。
  const eraItems: ScopeQuickItem[] = metas.map((meta) => ({
    label: eraChipLabel(meta, selSet.has(meta.eraId)),
    data: buildPickData(subject, grade, sel, meta.eraId),
  }));

  // 操作チップは優先度順に並べ、LINE の 13 件上限の残り枠ぶんだけ載せる。
  // 「これで決定」を最優先にし、続いて 最初から / 学年ぜんぶ / 詳しく設定。
  // era チップが多い学年（中3理科=11単元）では下位の操作チップが省かれるが、
  // タップ＝即保存なので範囲設定自体は成立し、最初からで sel=0 に戻せば
  // 学年ぜんぶ等も再表示される。
  const controlItems: ScopeQuickItem[] = [];
  controlItems.push({
    label: `✅ これで決定（${sel.length}）`,
    data: buildCommitData(subject, grade, sel),
  });
  if (sel.length > 0) {
    controlItems.push({
      label: '↩ 最初から',
      data: buildResetData(subject, grade),
    });
  }
  controlItems.push({
    label: '📖 学年ぜんぶでOK',
    data: buildClearCommitData(subject, grade),
  });
  controlItems.push({
    label: '🔧 詳しく設定',
    url: buildDetailUrl(detailBaseUrl, sel),
  });

  const room = Math.max(0, QUICK_REPLY_ITEM_MAX - eraItems.length);
  return [...eraItems, ...controlItems.slice(0, room)].slice(
    0,
    QUICK_REPLY_ITEM_MAX
  );
}
