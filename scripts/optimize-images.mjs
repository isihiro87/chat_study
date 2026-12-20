/**
 * 追加・変更された画像を、コミット時に1回だけ圧縮する（lint-staged から呼ばれる）。
 * 以前は vite-plugin-image-optimizer が毎ビルドで全画像（約7,100枚）を圧縮し直していた。
 *
 * 手動実行: node scripts/optimize-images.mjs public/images/foo.png ...
 * public/typing/ は対象外。圧縮済み（パレットPNG）や、ほとんど縮まない画像はそのまま残す。
 */
import { readFile, writeFile } from 'node:fs/promises';
import { extname, relative, sep } from 'node:path';
import sharp from 'sharp';

const QUALITY = 80;
const MIN_SAVING = 0.1; // 1割以上縮むときだけ書き換える（再圧縮による劣化の積み重ねを防ぐ）

for (const file of process.argv.slice(2)) {
  const rel = relative(process.cwd(), file).split(sep).join('/');
  if (!rel.startsWith('public/') || rel.startsWith('public/typing/')) continue;

  const input = await readFile(file);
  const meta = await sharp(input).metadata();
  let output;
  // 中身が JPEG の .png もあるため、拡張子に合わせた形式で書き出す
  const ext = extname(rel).toLowerCase();
  if (ext === '.png') {
    if (meta.format === 'png' && meta.paletteBitDepth) continue;
    output = await sharp(input).png({ quality: QUALITY }).toBuffer();
  } else if (ext === '.jpg' || ext === '.jpeg') {
    output = await sharp(input).rotate().jpeg({ quality: QUALITY }).toBuffer();
  } else {
    continue;
  }
  if (output.length > input.length * (1 - MIN_SAVING)) continue;
  await writeFile(file, output);
  console.log(`圧縮: ${rel} ${(input.length / 1024).toFixed(0)}KB → ${(output.length / 1024).toFixed(0)}KB`);
}
