import fs from 'node:fs';
import katex from 'katex';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('../../', import.meta.url)));
const root = 'data/content/';
const data = [];
export default data;
const escape = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function rich(s) {
  return s
    .split(/(\$[^$]+\$)/g)
    .map((v) =>
      v.startsWith('$') && v.endsWith('$') && v.length > 1
        ? katex
            .renderToString(v.slice(1, -1), {
              output: 'mathml',
              strict: 'ignore',
            })
            .replace(/<annotation.*?<\/annotation>/gs, '')
        : escape(v).replace(
            /\{([^|{}]+)\|([^{}]+)\}/g,
            '<ruby>$1<rt>$2</rt></ruby>'
          )
    )
    .join('');
}
for (const subject of ['math', 'english', 'science', 'history', 'geography']) {
  for (const path of fs
    .readdirSync(root + subject, { recursive: true })
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))) {
    if (!path.endsWith('.json') || path.startsWith('_')) continue;
    const t = JSON.parse(fs.readFileSync(root + subject + '/' + path));
    const grade = path.match(/grade(\d)/)?.[1] || '';
    const era = parseInt(path);
    const group = grade
      ? '中' + grade
      : era <= 4
        ? '古代まで'
        : era <= 6
          ? '中世'
          : era <= 8
            ? '近世'
            : era <= 16
              ? '近代'
              : '現代';
    const slug =
      (subject === 'history'
        ? path.slice(0, 2) + '-'
        : path.startsWith('vocabulary')
          ? 'g' + grade + '-'
          : '') + t.topicId;
    const qs = t.quiz.questions
      .filter((q) => q.options?.[q.correctIndex] && q.explanation)
      .map((q) => {
        const img = q.image ? q.id + '.png' : '';
        if (img && !fs.existsSync('public/graphs/' + img)) throw Error(img);
        return [
          rich(q.question),
          q.options.map(rich),
          q.correctIndex,
          rich(q.explanation),
          img,
          q.difficulty,
        ];
      });
    if (!qs.length) continue;
    const cards = ['history', 'geography', 'science'].includes(subject)
      ? t.flashcards.map((c) => [rich(c.back), rich(c.front)])
      : [];
    data.push({
      order: t.order,
      chapter: path.split(/[\\/]/).slice(0, -1).join('/'),
      deck:
        subject === 'english'
          ? t.flashcards.map((c) => [rich(c.back), rich(c.front)])
          : cards,
      cards,
      era,
      subject,
      group,
      slug,
      title: t.name,
      sub: t.subtitle,
      qs,
    });
  }
}
