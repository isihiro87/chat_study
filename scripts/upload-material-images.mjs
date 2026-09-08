/**
 * 教材カード画像を配信できる形にして、単元 → 画像URL のインデックスを生成する。
 *
 *   node scripts/upload-material-images.mjs                  # 差分だけ上げて再生成
 *   node scripts/upload-material-images.mjs --dry            # 上げずに対象だけ見る
 *   node scripts/upload-material-images.mjs --force          # 全部上げ直す
 *   node scripts/upload-material-images.mjs --subject=history
 *
 * 入力: materials/<単元>/meta.json ＋ out/materials/<単元>/NN.png
 * 出力: Storage `materials/<単元>/NN.jpg`
 *       functions/src/generated/material-carousel-index.generated.ts
 *
 * ## なぜ JPEG に変換するのか
 * 生成される PNG は1枚 **約2MB**。1セット5枚だと 10MB で、
 * スマホの回線でカルーセルを開くたびにそれを引かせることになる。
 * JPEG（品質85・**クロマサブサンプリングなし**）にすると1枚 約370KB＝**5分の1**になる。
 * ⚠️ `4:4:4` を外さないこと。教材は文字と線が主役なので、
 *    色を間引く既定の `4:2:0` だと**文字のふちがにじむ**。
 *
 * ## なぜ画像を Firestore ではなくインデックス（生成TS）に持つのか
 * 配信のたびに「この単元の画像URL」を Firestore から引くと、
 * 回答のたびに read が増える（CLAUDE.md の read 規律）。
 * URL は生成時に確定するので、**ビルド時生成のテーブル**にしてメモリから引く。
 */
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { createHash, randomUUID } from 'node:crypto';
import { join, dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { initializeApp, applicationDefault, getApps } from 'firebase-admin/app';
import { getStorage } from 'firebase-admin/storage';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'materials');
const OUT = join(ROOT, 'out', 'materials');
const CACHE = join(OUT, 'upload-cache.json');
const GENERATED = join(ROOT, 'functions', 'src', 'generated', 'material-carousel-index.generated.ts');

const PROJECT = 'chatstudy-63477';
const BUCKET = 'chatstudy-63477-tsudumon';
const JPEG_QUALITY = 85;

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const force = args.includes('--force');
const subjectArg = (args.find((a) => a.startsWith('--subject=')) ?? '--subject=history').slice(10);

/** materials/ を歩いて meta.json を持つ単元を集める。 */
function listUnits(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir)) {
    if (name.startsWith('_')) continue;
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (existsSync(join(p, 'meta.json'))) acc.push(p);
    else listUnits(p, acc);
  }
  return acc;
}

const units = [];
for (const dir of listUnits(join(SRC, subjectArg)).sort()) {
  const path = relative(SRC, dir).replace(/\\/g, '/');
  const meta = JSON.parse(readFileSync(join(dir, 'meta.json'), 'utf8'));
  const briefs = readdirSync(dir).filter((f) => /^\d{2}\.md$/.test(f)).sort();
  const pngs = briefs.map((f) => join(OUT, path, `${f.slice(0, 2)}.png`));
  // ⚠️ **AI は画像の中身を読めない。** 生徒が「さっきの画像」と言ったときに
  //    何の話か分かるよう、各枚の見出しを索引に持たせる（`buildLastMaterialContext`）。
  const titles = briefs.map(
    (f) => (readFileSync(join(dir, f), 'utf8').match(/^#\s+(.+)$/m) ?? [, ''])[1].trim()
  );
  // ⚠️ 歯抜けの単元は配信に出さない。カルーセルは順に読ませる前提なので、
  //    途中が抜けると話がつながらない。「そろっている単元だけ」がこの索引の意味。
  if (pngs.some((p) => !existsSync(p))) continue;
  units.push({
    path,
    unit: meta.unit,
    subject: meta.subject,
    trunk: meta.trunk ?? '',
    titles,
    pngs,
  });
}

console.log(`そろっている単元: ${units.length}（${subjectArg}）／ 画像 ${units.reduce((n, u) => n + u.pngs.length, 0)}枚`);

if (dry) {
  for (const u of units) console.log(`  ${u.unit}　${u.pngs.length}枚　${u.path}`);
  console.log('\n--dry なので上げていません。');
  process.exit(0);
}

if (getApps().length === 0) initializeApp({ credential: applicationDefault(), projectId: PROJECT });
const bucket = getStorage().bucket(BUCKET);

// 中身が同じ画像は上げ直さない（生成は続いていくので、毎回全部上げると時間もお金も無駄）。
const cache = !force && existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, 'utf8')) : {};

/** PNG を JPEG にして上げ、公開URL（ダウンロードトークン付き）を返す。 */
async function uploadPanel(pngPath, destPath) {
  const sha = createHash('sha256').update(readFileSync(pngPath)).digest('hex').slice(0, 16);
  const hit = cache[destPath];
  if (hit && hit.sha === sha) return hit.url;

  const jpeg = await sharp(pngPath)
    .jpeg({ quality: JPEG_QUALITY, chromaSubsampling: '4:4:4', mozjpeg: true })
    .toBuffer();
  const token = randomUUID();
  await bucket.file(destPath).save(jpeg, {
    contentType: 'image/jpeg',
    metadata: {
      // 教材は差し替えても同じURLで配りたいので、長めにキャッシュさせる
      cacheControl: 'public, max-age=604800',
      metadata: { firebaseStorageDownloadTokens: token },
    },
  });
  const url =
    `https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o/` +
    `${encodeURIComponent(destPath)}?alt=media&token=${token}`;
  cache[destPath] = { sha, url };
  return url;
}

let uploaded = 0;
const entries = [];
for (const u of units) {
  const images = [];
  for (const png of u.pngs) {
    const n = png.slice(-6, -4);
    const dest = `materials/${u.path}/${n}.jpg`;
    const before = cache[dest]?.url;
    images.push(await uploadPanel(png, dest));
    if (cache[dest]?.url !== before) uploaded++;
  }
  entries.push({ ...u, images });
  process.stdout.write(`\r上げた画像 ${uploaded}枚　（${u.unit}）                    `);
}
console.log(`\n上げた画像: ${uploaded}枚（残りはキャッシュ一致で省略）`);

mkdirSync(dirname(CACHE), { recursive: true });
writeFileSync(CACHE, JSON.stringify(cache, null, 2), 'utf8');

// ── 生成TS ──
const q = (s) => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const body = entries
  .map((e) =>
    [
      `  ${q(e.unit)}: {`,
      `    unit: ${q(e.unit)},`,
      `    path: ${q(e.path)},`,
      `    trunk: ${q(e.trunk)},`,
      `    titles: [`,
      ...e.titles.map((t) => `      ${q(t)},`),
      `    ],`,
      `    images: [`,
      ...e.images.map((u) => `      ${q(u)},`),
      `    ],`,
      `  },`,
    ].join('\n')
  )
  .join('\n');

writeFileSync(
  GENERATED,
  `// AUTO-GENERATED by scripts/upload-material-images.mjs — DO NOT EDIT.
// 単元名（= questions.topic = data/content の topic.name）→ 教材カード画像のURL。
// 画像が**全枚そろっている単元だけ**が入る。生成を進めたらこのスクリプトを再実行する。

export interface MaterialSet {
  /** 単元名。questions.topic と同じ文字列 */
  readonly unit: string;
  /** materials/ 配下のパス（調べもの用） */
  readonly path: string;
  /** この単元の幹（ひとことで言うと何の話か） */
  readonly trunk: string;
  /**
   * 1枚目から順に並んだ各枚の見出し。
   * ⚠️ **AI は画像の中身を読めない。** 生徒が「さっきの画像」と言ったときに
   *    何の話か分かるよう、これをプロンプトへ渡す。
   */
  readonly titles: readonly string[];
  /** 1枚目から順に並んだ画像URL */
  readonly images: readonly string[];
}

export const MATERIAL_SETS: Readonly<Record<string, MaterialSet>> = {
${body}
};

/** 教材カードがある単元か。 */
export function hasMaterialSet(topicName: string | undefined | null): boolean {
  return !!topicName && topicName in MATERIAL_SETS;
}
`,
  'utf8'
);

console.log(`索引を書きました: ${relative(ROOT, GENERATED)}（${entries.length}単元）`);
