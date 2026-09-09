/**
 * default リッチメニュー画像の **左下タイルだけ**を「プレミアム」に作り直す。
 *
 * ## なぜ「作り直し」ではなく「合成」なのか
 * 既存の `default.jpg` は画像生成AIで1枚まるごと作ったもので、**同じ絵はもう出せない**。
 * 6タイルのうち1つだけ差し替えたいので、画像生成でやり直すと残り5タイルの見た目が変わる
 * （文字が崩れる・アイコンが別物になる）。そこで**旧画像をそのまま土台にして、
 * 左下タイル（x 0–833 / y 843–1686）の中だけを描き替える**。他5タイルは1ピクセルも触らない。
 *
 * ## 手順（design.md §4）
 *   1. 旧素材 `archive/default-source-2026-06.png` を 2500×1686 に伸ばして土台にする
 *   2. 左下カードの矩形だけ hue を回してピンク → アンバー系にする
 *   3. アイコンの円と文字のブロックを白で塗りつぶす（＝旧「テスト範囲設定」を消す）
 *   4. アンバーのバッジアイコン（codex image-2 生成物）を円形マスクで置く
 *   5. 見出し「プレミアム」＋アンバーの下線＋サブ「毎日1問とどく」を SVG で描く
 *   6. `data/line-richmenu/raw/default-source.png`（2500×1686）に書き出す
 *
 * そのあと `npx tsx scripts/prepare-richmenu-images.ts` で `default.jpg`（≤1MB）にする。
 *
 * 使い方:
 *   npx tsx scripts/compose-default-richmenu-premium.mts
 *
 * ⚠️ このスクリプトは LINE API を一切呼ばない。反映は `docs/operations/line-richmenu.md` の手順で行う。
 */
import sharp from "sharp";
import { existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const DIR = resolve(ROOT, "data/line-richmenu");
/**
 * 土台。左下タイル以外はここから1ピクセルも変えない。
 *
 * ⚠️ **旧 `default.jpg` ではなく、その元になった素材 PNG（2026-06 に退避したもの）を使う。**
 *    `prepare-richmenu-images.ts` は「2500×1686 に lanczos3 で伸ばして JPEG q=90」で
 *    決定的に動くので、同じ素材から入り直せば**他5タイルは旧 default.jpg とビット単位で一致**する。
 *    旧 JPEG を土台にすると再エンコードで文字のふちに最大30程度の差が出てしまう。
 */
const BASE_SOURCE = resolve(DIR, "archive/default-source-2026-06.png");
/** codex image-2 で生成したアンバーのバッジ（封筒＋問題カード）。 */
const BADGE = resolve(DIR, "raw/icons/premium-badge.png");
const OUT = resolve(DIR, "raw/default-source.png");

const WIDTH = 2500;
const HEIGHT = 1686;

/**
 * 左下カードの矩形（画像全体の座標）。カードの枠線は x 35–826 / y 1022–1644 にある。
 * 少し外側まで取って、枠線ごと hue を回す。上のタイル（オレンジのカード）は y 978 で
 * 終わっているので、y 1012 から始めれば巻き込まない。
 */
const CARD = { left: 28, top: 1012, width: 805, height: 638 };

/**
 * ピンク（hue ≈ 348°）→ アンバー（hue ≈ 38°）。
 * 枠線・斜めストライプ・水玉・三角などの装飾をそのまま活かして色だけ移す。
 *
 * ⚠️ 数値は **実測合わせ**。libvips の `modulate` は LCh で回すので HSV の角度とは一致しない。
 *    中下タイル（成績・記録）の枠線 rgb(233,170,67) に寄せた結果がこの組み合わせ。
 *    明度は 1.0 のまま（上げるとカードの外の地色が 255 に張りついて矩形の境目が出る）。
 */
const HUE_ROTATE = 72;
const SATURATION = 1.9;

/** 旧アイコンの円（x 49–380 / y 1149–1522）を覆う楕円。 */
const ICON_MASK = { cx: 214.5, cy: 1335.5, rx: 178, ry: 198 };
/** 新しいバッジ（正円）。旧アイコンとほぼ同じ大きさ・同じ中心。 */
const BADGE_SIZE = 368;

/** 旧テキスト（x 426–778 / y 1171–1507）を覆う矩形。 */
const TEXT_MASK = { x: 405, y: 1155, w: 405, h: 370 };

/** カード内側の地色（実測 rgb(252,252,252)〜rgb(254,253,254)）。 */
const CARD_BG = "#FDFDFD";
/** 見出しの紺（実測 rgb(7,31,88)）。 */
const NAVY = "#071F58";
const NAVY_SUB = "#16305F";
const AMBER = "#F59E0B";

/**
 * 文字の配置。数値は他5タイルの実測から決めている:
 *   - 見出しのインク左端 420（旧「テスト範囲設定」は 426・中下「成績・記録」は rel 381）
 *   - 見出しの上下中心 1269（中下タイルの見出しは 1271）
 *   - 下線 y 1414–1428（旧タイルと同じ）
 *   - サブテキストのインク上端 1468・高さ約 40（旧タイルと同じ）
 * フォントは Noto Sans JP（`C:/Windows/Fonts/NotoSansJP-VF.ttf`）。
 * ⚠️ 「プレミアム」は全角カタカナ5文字で横に長い。他タイルの見出しと同じ字高にすると
 *    カードからはみ出すため、**字高だけ 1割ほど小さくして幅を合わせている**。
 */
const HEADING = { text: "プレミアム", size: 78, x: 412, baseline: 1301 };
const UNDERLINE = { x: 420, y: 1414, w: 187, h: 14, rx: 7 };
const SUB = { text: "毎日1問とどく", size: 44, x: 419, baseline: 1505 };

function textSvg(): Buffer {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <text x="${HEADING.x}" y="${HEADING.baseline}" font-family="Noto Sans JP" font-weight="700" font-size="${HEADING.size}" fill="${NAVY}">${HEADING.text}</text>
  <rect x="${UNDERLINE.x}" y="${UNDERLINE.y}" width="${UNDERLINE.w}" height="${UNDERLINE.h}" rx="${UNDERLINE.rx}" fill="${AMBER}"/>
  <text x="${SUB.x}" y="${SUB.baseline}" font-family="Noto Sans JP" font-weight="500" font-size="${SUB.size}" fill="${NAVY_SUB}">${SUB.text}</text>
</svg>`;
  return Buffer.from(svg);
}

function maskSvg(): Buffer {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <ellipse cx="${ICON_MASK.cx}" cy="${ICON_MASK.cy}" rx="${ICON_MASK.rx}" ry="${ICON_MASK.ry}" fill="${CARD_BG}"/>
  <rect x="${TEXT_MASK.x}" y="${TEXT_MASK.y}" width="${TEXT_MASK.w}" height="${TEXT_MASK.h}" fill="${CARD_BG}"/>
</svg>`;
  return Buffer.from(svg);
}

/** バッジを正円に切り抜いて BADGE_SIZE にそろえる（四角い白地でカードの装飾を消さないため）。 */
async function buildBadge(): Promise<Buffer> {
  if (!existsSync(BADGE)) {
    throw new Error(
      `バッジ画像が見つかりません: ${BADGE}\n` +
        "codex image-2 で作り直すか、SVG 代替を用意してください。"
    );
  }
  const meta = await sharp(BADGE).metadata();
  if (!meta.width || !meta.height) throw new Error("バッジ画像のサイズを取得できません。");
  const side = Math.min(meta.width, meta.height);
  const square = await sharp(BADGE)
    .extract({
      left: Math.round((meta.width - side) / 2),
      top: Math.round((meta.height - side) / 2),
      width: side,
      height: side,
    })
    .resize(BADGE_SIZE, BADGE_SIZE, { fit: "fill", kernel: "lanczos3" })
    .png()
    .toBuffer();
  const circle = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${BADGE_SIZE}" height="${BADGE_SIZE}">` +
      `<circle cx="${BADGE_SIZE / 2}" cy="${BADGE_SIZE / 2}" r="${BADGE_SIZE / 2 - 1}" fill="#fff"/></svg>`
  );
  return sharp(square)
    .ensureAlpha()
    .composite([{ input: circle, blend: "dest-in" }])
    .png()
    .toBuffer();
}

async function main(): Promise<void> {
  if (!existsSync(BASE_SOURCE)) {
    throw new Error(
      `土台の素材が見つかりません: ${BASE_SOURCE}\n` +
        "旧 raw/default-source.png を data/line-richmenu/archive/default-source-2026-06.png に退避してから実行してください。"
    );
  }

  // ⓪ prepare-richmenu-images.ts と**まったく同じ**拡大をして 2500×1686 の土台を作る。
  //    こうすると他5タイルは旧 default.jpg とビット単位で一致する（再エンコードの劣化が乗らない）。
  const base = await sharp(BASE_SOURCE)
    .resize(WIDTH, HEIGHT, { fit: "fill", kernel: "lanczos3" })
    .png()
    .toBuffer();

  // ① 左下カードだけ hue を回す（ピンク → アンバー）
  const recolored = await sharp(base)
    .extract(CARD)
    .modulate({ hue: HUE_ROTATE, saturation: SATURATION })
    .png()
    .toBuffer();

  const badge = await buildBadge();

  const composed = await sharp(base)
    .composite([
      { input: recolored, left: CARD.left, top: CARD.top },
      // ② 旧アイコン・旧テキストを地色で消す
      { input: maskSvg(), left: 0, top: 0 },
      // ③ 新しいバッジ
      {
        input: badge,
        left: Math.round(ICON_MASK.cx - BADGE_SIZE / 2),
        top: Math.round(ICON_MASK.cy - BADGE_SIZE / 2),
      },
      // ④ 見出し・下線・サブテキスト
      { input: textSvg(), left: 0, top: 0 },
    ])
    .png()
    .toBuffer();

  mkdirSync(resolve(DIR, "raw"), { recursive: true });
  // アルファは全面不透明なので落としておく（素材は RGB のまま保つ）
  await sharp(composed).removeAlpha().png({ compressionLevel: 9 }).toFile(OUT);
  console.log(`✓ ${OUT} を書き出しました（${WIDTH}×${HEIGHT}）。`);
  console.log("  次のステップ: npx tsx scripts/prepare-richmenu-images.ts");
  console.log("  ⚠️ 出力を必ず目で見て、他5タイルが変わっていないことを確認すること。");
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
