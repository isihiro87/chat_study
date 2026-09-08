/**
 * 教材ブリーフに「日本語のつもりで書いた別言語の文字」が混ざっていないか検査する。
 *
 * ⚠️ これは実際に3回起きた事故への対策。生成AIが日本語テキストを長文で書くとき、
 *    ごくまれに同義の別言語の語が紛れ込む（実例: темно緑 / потушить / 농민）。
 *    画像に焼き込まれてしまうと、目視でしか気づけず、配信後だと差し替えが効かない。
 *    **生成前（＝画像を1枚も作る前）に弾く**のが唯一安いタイミング。
 *
 *   node scripts/_check-brief-charset.mjs docs/samples/briefs/MU-1.md [...]
 *   node scripts/_check-brief-charset.mjs --self-test
 *
 * 終了コード: 0=問題なし / 1=混入あり / 2=使い方の誤り
 */
import { readFileSync } from 'node:fs';

/**
 * 日本語の教材に出るはずのない文字体系。
 * ⚠️ ギリシャ文字は**入れない**。数学・理科の教材で θ π α を正当に使うため。
 */
const FORBIDDEN_SCRIPTS = [
  { name: 'ハングル', re: /[ᄀ-ᇿ㄰-㆏ꥠ-꥿가-퟿]/u },
  { name: 'キリル文字', re: /[Ѐ-ԯ]/u },
  { name: 'アラビア文字', re: /[؀-ۿ]/u },
  { name: 'ヘブライ文字', re: /[֐-׿]/u },
  { name: 'タイ文字', re: /[฀-๿]/u },
  { name: 'デーヴァナーガリー', re: /[ऀ-ॿ]/u },
];

/**
 * 簡体字（中国語）のうち、日本語の字形と別物になるもの。
 * CJK の同じブロックに入っているので上の体系チェックでは捕まらない。
 * ⚠️ 網羅ではない。教材に出やすい字にしぼった実用リスト。値は日本語の正しい字。
 */
const SIMPLIFIED_TO_JP = {
  众: '衆', 广: '広', 门: '門', 问: '問', 间: '間', 关: '関', 开: '開',
  单: '単', 说: '説', 语: '語', 汉: '漢', 图: '図', 战: '戦', 时: '時',
  东: '東', 车: '車', 马: '馬', 鸟: '鳥', 岛: '島', 义: '義', 乐: '楽',
  举: '挙', 应: '応', 认: '認', 识: '識', 变: '変', 权: '権', 农: '農',
  业: '業', 产: '産', 经: '経', 济: '済', 转: '転', 军: '軍', 联: '連',
  边: '辺', 远: '遠', 过: '過', 进: '進', 个: '個', 亚: '亜', 学: '学',
  实: '実', 现: '現', 発: '発', 术: '術', 历: '歴', 铁: '鉄', 银: '銀',
  钱: '銭', 长: '長', 头: '頭', 风: '風', 气: '気', 电: '電', 龙: '竜',
  书: '書', 画: '画', 师: '師', 员: '員', 团: '団', 园: '園', 国: '国',
};

/** 上の表から、日本語と字形が同じ（＝誤検知になる）エントリを落とす。 */
const SIMPLIFIED_ENTRIES = Object.entries(SIMPLIFIED_TO_JP).filter(([cn, jp]) => cn !== jp);

/**
 * 混入を1件ずつ返す（純粋関数・テストしやすいようにIOを持たない）。
 * @param {string} text 検査対象
 * @returns {Array<{line:number, column:number, char:string, kind:string, hint:string}>}
 */
export function findForeignChars(text) {
  const hits = [];
  const simplified = new Map(SIMPLIFIED_ENTRIES);
  const lines = text.split(/\r?\n/);

  lines.forEach((line, i) => {
    // Array.from で書記素ではなくコードポイント単位に割る（サロゲートペア対策）
    Array.from(line).forEach((ch, j) => {
      for (const { name, re } of FORBIDDEN_SCRIPTS) {
        if (re.test(ch)) {
          hits.push({ line: i + 1, column: j + 1, char: ch, kind: name, hint: '日本語に書き直す' });
          return;
        }
      }
      const jp = simplified.get(ch);
      if (jp) {
        hits.push({ line: i + 1, column: j + 1, char: ch, kind: '簡体字', hint: `→ ${jp}` });
      }
    });
  });
  return hits;
}

/**
 * 日本語の文中にまぎれた英単語を拾う（**警告のみ**・エラーにはしない）。
 *
 * ⚠️ 実際に2回起きた: 「全国の仲間を集めて organizations を作り」「1859年completeで」。
 *    体系チェックでは捕まらない（英字はどの教材でも正当に出うる）ので、
 *    **日本語の文字にはさまれた英単語**だけを疑わしいとみなす。
 *    英語教材（英文が主役）では誤検知だらけになるので、呼び出し側で切る。
 */
const JP = /[぀-ヿ㐀-䶿一-鿿]/;

/** 教材のブリーフに正当に出る英字（ツール名・単位・記号）。 */
const ALLOW = new Set([
  'px', 'PNG', 'png', 'LINE', 'AI', 'QR', 'URL', 'Flex', 'Codex', 'codex', 'image',
  'md', 'mjs', 'jpeg', 'jpg', 'RGB', 'CSS', 'HTML',
]);

export function findSuspiciousEnglish(text) {
  const hits = [];
  text.split(/\r?\n/).forEach((line, i) => {
    if (line.trimStart().startsWith('#')) return;   // 見出しは除く
    if (!JP.test(line)) return;                     // 日本語が無い行は対象外（パス・英文など）

    // インラインコード（`...`）とファイルパスらしき塊は、判定から外す
    const cleaned = line
      .replace(/`[^`]*`/g, ' ')
      .replace(/\S*[\\/]\S*/g, ' ')
      .replace(/\S*\.(md|png|mjs|ts|json|html|sh)\b/gi, ' ');

    for (const m of cleaned.matchAll(/[A-Za-z][A-Za-z-]{3,}/g)) {
      const word = m[0].replace(/-+$/, '');   // image-2 の末尾ハイフンを落とす
      if (ALLOW.has(word)) continue;
      hits.push({ line: i + 1, word, text: line.trim() });
    }
  });
  return hits;
}

/** 混入箇所の前後を見せる（どの語が壊れているか一目で分かるように）。 */
function excerpt(text, lineNo, column) {
  const line = text.split(/\r?\n/)[lineNo - 1] ?? '';
  const chars = Array.from(line);
  const from = Math.max(0, column - 13);
  const to = Math.min(chars.length, column + 12);
  return (from > 0 ? '…' : '') + chars.slice(from, to).join('') + (to < chars.length ? '…' : '');
}

function selfTest() {
  const cases = [
    ['농민が集まる', 2, 'ハングル'],   // 実際に混入した語（2文字）
    ['темно緑の服', 5, 'キリル文字'],
    ['потушить', 8, 'キリル文字'],
    ['会合衆が自治を行った', 0, null],
    ['会合众が自治を行った', 1, '簡体字'],
    ['角度θと円周率π', 0, null],          // ギリシャ文字は通す（数学教材）
    ['⚠️ 1040 × 1300 px の PNG', 0, null], // 記号・絵文字は通す
    ['「さかい」に「かい」がある', 0, null],
  ];
  // 日本語の中の英単語（警告のみ）
  const warnCases = [
    ['全国の仲間を集めて organizations を作り', 1],   // 実際に起きた
    ['1859年completeで、この時代より前', 1],          // 実際に起きた
    ['1040 × 1300 px のPNG', 0],                      // 単位・記号は通す
    ['Flex カルーセルで送る', 0],                      // 許可リスト
    ['実装の見本: `scripts/_send-carousel-demo-admin.mjs`', 0],  // コード span は除外
    ['- 実例: docs/samples/civil-sci-venus.png（金星）は誤り', 0], // パスは除外
    ['I know what he wants. と書く', 3],              // know/what/wants を拾う（英語教材では呼ばない）
  ];
  let failed = 0;
  for (const [input, expect] of warnCases) {
    const n = findSuspiciousEnglish(input).length;
    if (n !== expect) {
      failed++;
      console.error(`NG(warn)  ${JSON.stringify(input)} → ${n}件（期待 ${expect}件）`);
    }
  }
  for (const [input, expectCount, expectKind] of cases) {
    const hits = findForeignChars(input);
    const ok = hits.length === expectCount && (!expectKind || hits[0]?.kind === expectKind);
    if (!ok) {
      failed++;
      console.error(`NG  ${JSON.stringify(input)} → ${hits.length}件 ${hits[0]?.kind ?? ''}（期待 ${expectCount}件 ${expectKind ?? ''}）`);
    }
  }
  console.log(failed === 0 ? `セルフテスト OK（${cases.length + warnCases.length}件）` : `セルフテスト NG（${failed}件失敗）`);
  return failed === 0 ? 0 : 1;
}

const args = process.argv.slice(2);
if (args[0] === '--self-test') process.exit(selfTest());

if (args.length === 0) {
  console.error('使い方: node scripts/_check-brief-charset.mjs <ブリーフ.md> [...]');
  process.exit(2);
}

let total = 0;
let warned = 0;
for (const path of args) {
  let text;
  try {
    text = readFileSync(path, 'utf8');
  } catch (error) {
    console.error(`読めません: ${path}（${error.code}）`);
    process.exit(2);
  }
  for (const hit of findForeignChars(text)) {
    total++;
    console.error(
      `${path}:${hit.line}:${hit.column}  ${hit.kind} 「${hit.char}」${hit.hint}\n` +
      `    ${excerpt(text, hit.line, hit.column)}`
    );
  }
  // 英語教材は英文が主役なので、この警告は出さない
  if (/(INDIRECT|SUBJ|-en-)/.test(path)) continue;
  for (const hit of findSuspiciousEnglish(text)) {
    warned++;
    console.error(
      `${path}:${hit.line}  ⚠️ 日本語の中に英単語「${hit.word}」（意図したもの？）\n` +
      `    ${hit.text.slice(0, 70)}`
    );
  }
}
if (warned > 0) {
  console.error(`\n⚠️ 日本語の文中の英単語が ${warned}件。日本語のつもりなら直してください（生成は止めません）。`);
}

if (total > 0) {
  console.error(`\n❌ 日本語以外の文字が ${total}件 混ざっています。直してから生成してください。`);
  process.exit(1);
}
console.log(`✅ 文字チェックOK（${args.length}ファイル）`);
