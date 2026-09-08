/**
 * 教材カード画像をビルドする（プロンプト合成 → 文字チェック → codex/image-2 → 保存）。
 *
 * ## なぜ「合成」なのか
 * 以前はブリーフ1枚ずつに共通ルール（構成・キャラ・デザイン）を**丸ごとコピーして**いた。
 * その結果、ルールを1つ直すたびに全ブリーフへ再展開する必要があり、
 * 2026-08-10 の1セッションだけで**6回**その作業が発生した。
 * 全教科・全学年（326単元・約1,630枚）に広げると維持できないので、
 * **ソースは「その回の本文だけ」**に絞り、共通ルールは生成時にここで合成する。
 *
 *   node scripts/material-build.mjs history/06-medieval-world/muromachi-people      # 単元まるごと
 *   node scripts/material-build.mjs history/06-medieval-world/muromachi-people 3    # 3枚目だけ
 *   node scripts/material-build.mjs --dry history/...                               # 合成結果を見るだけ
 *
 * 入力: materials/<単元パス>/{meta.json, 01.md, 02.md, ...}
 * 出力: out/materials/<単元パス>/01.png, 02.png, ...
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, statSync, rmSync } from 'node:fs';
import { execFileSync, execFile } from 'node:child_process';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'materials');
const OUT = join(ROOT, 'out', 'materials');
const SHARED = join(SRC, '_shared');
const MAX_TRIES = 3;

const read = (p) => readFileSync(p, 'utf8');

/** 教科ごとに足す注意書き（英語は英文が主役、など）。 */
function subjectNote(subject) {
  const p = join(SHARED, `${subject}.md`);
  return existsSync(p) ? read(p) : '';
}

/**
 * 1枚ぶんのプロンプトを組み立てる。
 * ⚠️ **並び順を変えない。** codex は先頭の指示にいちばん強く従うので、
 *    「生成して保存するまでが仕事」を必ず最初に置く（計画だけ述べて終わる事故の対策）。
 */
export function buildPrompt({ meta, body, unitPath, index, total, outFile }) {
  const title = (body.match(/^#\s+(.+)$/m) ?? [, ''])[1].trim();
  const isLast = index === total;
  const panelBody = body.replace(/^#\s+.+$/m, '').trim();

  return [
    `# ${meta.subject_ja}『${meta.unit}』${index}/${total}：${title}（Codex / image-2）`,
    '',
    '**最優先の指示：この依頼は画像を1枚生成して保存するまでが仕事です。',
    '計画や手順の説明だけで終わらず、必ず image-2 で生成し、指定パスへ保存し、完了報告までしてください。**',
    '',
    '## 保存先',
    '```',
    outFile,
    '```',
    '',
    `## この${total}枚について`,
    '',
    meta.accuracy ? `正答率 **${meta.accuracy}**。` : '',
    meta.stumble ? `つまずきの正体は、${meta.stumble}` : '',
    meta.trunk ? `幹は「**${meta.trunk}**」。` : '',
    '',
    `⚠️ **この${total}枚に出るキャラクターは「${meta.main}」ひとりだけ。ほかの3人は描かない。**`,
    '',
    read(join(SHARED, 'STRUCTURE.md')),
    read(join(SHARED, 'CAST.md')),
    subjectNote(meta.subject),
    meta.bans?.length
      ? ['## ⚠️ この単元で描いてはいけないもの', '', ...meta.bans.map((b) => `- ${b}`), ''].join('\n')
      : '',
    // 箇条書きに収まらない指定（表など）は、単元フォルダの別ファイルに置いて丸ごと差し込む
    meta.extraFile ? read(join(SRC, unitPath, meta.extraFile)) : '',
    panelBody,
    '',
    read(join(SHARED, 'DESIGN.md')),
    '',
    '## この回のタイトル帯（そのまま描く）',
    '',
    '```',
    `${index}　${title}`,
    '```',
    isLast && meta.memo !== false
      ? [
          '',
          '⚠️ この最後の1枚だけ、タイトル帯の**右端に白い角丸のチップ**を置き、オレンジの字で',
          '```',
          '暗記用',
          '```',
          'と入れる。帯の色・高さ・数字の丸は、前の枚とまったく同じにする。',
        ].join('\n')
      : '',
  ]
    .filter((s) => s !== '')
    .join('\n');
}

/** 単元ディレクトリから meta と本文ファイル一覧を読む。 */
function loadUnit(unitPath) {
  const dir = join(SRC, unitPath);
  if (!existsSync(dir)) throw new Error(`単元が見つかりません: materials/${unitPath}`);
  const meta = JSON.parse(read(join(dir, 'meta.json')));
  const panels = readdirSync(dir)
    .filter((f) => /^\d{2}\.md$/.test(f))
    .sort();
  if (panels.length === 0) throw new Error(`本文ファイル（01.md 等）がありません: materials/${unitPath}`);
  return { dir, meta, panels };
}

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const rest = args.filter((a) => a !== '--dry');
const unitPath = rest[0];
const only = rest[1] ? Number(rest[1]) : null;

if (!unitPath) {
  console.error('使い方: node scripts/material-build.mjs <単元パス> [枚番号] [--dry]');
  console.error('  例: node scripts/material-build.mjs history/06-medieval-world/muromachi-people');
  process.exit(2);
}

const { dir, meta, panels } = loadUnit(unitPath);
const outDir = join(OUT, unitPath);
mkdirSync(outDir, { recursive: true });

/** codex を1回動かす（終了を待つ）。終了コードは当てにしない。 */
function runCodex(prompt) {
  return new Promise((resolve) => {
    // ⚠️ Windows の codex は codex.cmd なので shell:true が要る（無いと ENOENT で毎回失敗する）
    const child = execFile('codex',
      ['exec', '--sandbox', 'workspace-write', '--skip-git-repo-check', '-C', ROOT],
      { shell: true, maxBuffer: 64 * 1024 * 1024 }, () => resolve());
    child.stdin.end(prompt);
  });
}

/**
 * 連続で失敗したら**打ち切る**ための状態。
 *
 * ⚠️ codex の生成枠が尽きると、何を投げても1枚も作られない。
 *    それでも1枚ごとに3回リトライを続けると、**ただの空振りが積み上がる**。
 *    実際に 2026-08-11、枠切れに気づかないまま **645回**リトライし、
 *    215枚ぶんの試行がすべて無駄になった。
 *    「続けても意味がない状態」を検出して、早めに止める。
 */
let consecutiveFailures = 0;
let aborted = false;
const ABORT_AFTER = Number(process.env.MATERIAL_ABORT_AFTER) || 3;

/** 1枚を生成する（codex が計画だけ述べて終わることがあるので、更新時刻で判定して再試行）。 */
async function buildPanel(index, prompt, outFile) {
  if (aborted) return false;
  const before = existsSync(outFile) ? statSync(outFile).mtimeMs : 0;
  for (let attempt = 1; attempt <= MAX_TRIES; attempt++) {
    await runCodex(prompt);
    const after = existsSync(outFile) ? statSync(outFile).mtimeMs : 0;
    if (after !== before) {
      console.log(`OK   ${unitPath}/${index} (試行${attempt})`);
      consecutiveFailures = 0;
      return true;
    }
    console.log(`再試行 ${unitPath}/${index} (試行${attempt} で更新されず)`);
    if (aborted) return false;
  }
  console.error(`FAIL ${unitPath}/${index}（${MAX_TRIES}回とも生成されず）`);
  consecutiveFailures++;
  if (consecutiveFailures >= ABORT_AFTER && !aborted) {
    aborted = true;
    console.error(
      `\n⛔ ${ABORT_AFTER}枚つづけて生成できませんでした。codex の生成枠が尽きている可能性が高いので中断します。` +
      `\n   枠が戻ったら、同じコマンドで続きから再開できます（できている画像はとばします）。`
    );
  }
  return false;
}

// ── 先にプロンプトを全部そろえ、文字チェックを通してから生成に入る ──
const jobs = [];
let failed = 0;
for (const file of panels) {
  const index = Number(file.slice(0, 2));
  if (only && index !== only) continue;

  const outFile = join(outDir, `${String(index).padStart(2, '0')}.png`);
  const prompt = buildPrompt({
    meta, body: read(join(dir, file)), unitPath, index, total: panels.length, outFile,
  });

  // 合成後のプロンプトを検査する（ソースを分けたので、検査も合成後にかける）
  const tmp = join(outDir, `.prompt-${index}.md`);
  writeFileSync(tmp, prompt, 'utf8');
  try {
    execFileSync('node', [join(ROOT, 'scripts', '_check-brief-charset.mjs'), tmp], { stdio: 'inherit' });
  } catch {
    console.error(`STOP ${unitPath}/${index}（文字の混入。生成していません）`);
    failed++;
    continue;
  } finally {
    rmSync(tmp, { force: true });
  }

  if (dry) {
    console.log(`--- ${unitPath} ${index}/${panels.length} （${prompt.length} 文字）---`);
    continue;
  }
  jobs.push({ index, prompt, outFile });
}

// ⚠️ **1単元ぶんは並列で回す。** 逐次だと1枚あたりの待ち時間がそのまま積み上がり、
//    歴史92単元（約460枚）では現実的な時間で終わらない。
//    同時実行数は CONCURRENCY で調整する（既定5＝1セットぶん）。
const CONCURRENCY = Number(process.env.MATERIAL_CONCURRENCY) || 5;
const queue = [...jobs];
async function worker() {
  while (queue.length) {
    const j = queue.shift();
    if (!(await buildPanel(j.index, j.prompt, j.outFile))) failed++;
  }
}
await Promise.all(Array.from({ length: Math.min(CONCURRENCY, jobs.length) }, worker));

process.exit(failed > 0 ? 1 : 0);
