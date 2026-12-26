// node --import tsx scripts/prepare-chat-readings.mjs
// Build review drafts only. Never replace the approved recording manifest.
import fs from 'node:fs';
import { chatLoaders } from '../src/data/generated/topic-registry.generated.ts';
import { chatPronunciation } from '../src/utils/chatPronunciation.ts';

const cast = {
  science: ['Sulafat', 'Achird'],
  geography: ['Charon', 'Leda'],
  english: ['Zephyr', 'Puck'],
  history: ['Algenib', 'Leda'],
  math: ['Kore', 'Fenrir'],
};
const styles = {
  english:
    'A Japanese middle-school boy asking his teacher a question in standard Japanese. Naturally high-pitched, light youthful speaking voice, clear and relaxed, bright and lively. Natural English pronunciation of the English words. No background noise.',
  science:
    'A Japanese middle-school boy asking his teacher a question in standard Japanese. Naturally high-pitched, light youthful speaking voice, clear and relaxed, gentle and curious. Sound like a 13-year-old student. No background noise.',
  geography:
    'A Japanese middle school girl, age 13, curious about geography. Naturally high, light youthful speaking voice, clear everyday standard Japanese. Bright, spontaneous and lively. Do not sound like an adult announcer. No background noise.',
};
const recorded = JSON.parse(
  fs.readFileSync('scripts/chat-recordings.json', 'utf8')
);
const drafts = [];
for (const id of Object.keys(chatLoaders)) {
  const subject = id.startsWith('eng-')
    ? 'english'
    : id.startsWith('geo')
      ? 'geography'
      : id.startsWith('math-')
        ? 'math'
        : id.startsWith('sci')
          ? 'science'
          : 'history';
  if (recorded.some((row) => row.id === id)) continue;
  const chat = await chatLoaders[id]();
  for (const [i, c] of chat.content.entries()) {
    if (!['message', 'narrator'].includes(c.type)) continue;
    const student = c.type === 'message' && c.side === 'right';
    const voice =
      c.type === 'narrator' ? 'Erinome' : cast[subject][Number(student)];
    let text = chatPronunciation(
      c.text
        .replace(
          /<ruby[^>]*>([\s\S]*?)<\/ruby>/gi,
          (_, body) =>
            Array.from(body.matchAll(/<rt>(.*?)<\/rt>/g), (m) => m[1]).join(
              ''
            ) || body
        )
        .replace(/<br\s*\/?>/gi, '。')
        .replace(/<\/?[a-z][^>]*>|\*\*/gi, '')
        .replace(/\s+/g, ' ')
        .replace(/([。！？」!?])。+/g, '$1')
        .trim()
    );
    if (subject === 'math')
      text = text
        .replace(/\\text\{([^{}]+)\}/g, '$1')
        .replace(/\\\\/g, '、')
        .replace(/\\textcolor\{[^{}]*\}/g, '')
        .replace(/\\(?:begin|end)\{[^{}]*\}(?:\{[clr|]+\})?/g, ' ')
        .replace(
          /\\(?:textcircled|hline|ldots|cdots|underbrace|overline)\b/g,
          ' '
        )
        .replace(/\\(?:rightarrow|Rightarrow|to)\b|→/g, '、')
        .replace(/\\leqq?\b|≤|≦/g, ' 小なりイコール ')
        .replace(/\\geqq?\b|≥|≧/g, ' 大なりイコール ')
        .replace(/\\triangle\b/g, ' 三角形 ')
        .replace(/\\bigcirc\b/g, ' まる ')
        .replace(/\\ell\b/g, ' エル ')
        .replace(/\\prime\b/g, ' ダッシュ ')
        .replace(/\\neq\b/g, ' 等しくない ')
        .replace(/\^?\\circ\b/g, ' 度 ')
        .replace(/\\sqrt\{([^{}]+)\}/g, ' ルート $1 ')
        .replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, ' $2 分の $1 ')
        .replace(/\\(?:times|cdot)\b|×/g, ' かける ')
        .replace(/\\div|÷/g, ' わる ')
        .replace(/\\pm|±/g, ' プラスマイナス ')
        .replace(/\\(?:left|right|text|mathrm|quad)\b/g, ' ')
        .replace(/\^\{?2\}?/g, ' の二乗 ')
        .replace(/\^\{?3\}?/g, ' の三乗 ')
        .replace(/\$([^$]+)\$/g, (_, formula) =>
          formula
            .replace(/[−－-]/g, ' マイナス ')
            .replace(/</g, ' 小なり ')
            .replace(/>/g, ' 大なり ')
        )
        .replace(/[=$＝]/g, (c) => (c === '$' ? '' : ' イコール '))
        .replace(/[−－-](?=\s*\d)/g, ' マイナス ')
        .replace(/[+＋]/g, ' プラス ')

        .replace(/\\sqrt/g, ' ルート ')
        .replace(/</g, ' 小なり ')
        .replace(/>/g, ' 大なり ')
        .replaceAll('10^n','じゅうのエヌじょう')
        .replace(/[{}]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    drafts.push({
      id,
      i,
      voice,
      style: student ? styles[subject] : undefined,
      text,
      source: c.text,
    });
  }
}
fs.mkdirSync('tmp', { recursive: true });
fs.writeFileSync(
  'tmp/chat-reading-drafts.json',
  JSON.stringify(drafts, null, 2)
);
console.log(
  new Set(drafts.map((x) => x.id)).size,
  'lessons,',
  drafts.length,
  'clips'
);
