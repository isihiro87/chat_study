// Run with node --import tsx scripts/verify-chat-pages.mjs after npm run build.
import fs from 'node:fs';
import {
  chatLoaders,
  topicMetas,
} from '../src/data/studyRegistry.ts';
import { chatLabel } from '../src/utils/chatSeo.ts';
import { narratorArt } from '../src/utils/narratorArt.ts';
import { chatPronunciation } from '../src/utils/chatPronunciation.ts';

const errors = [];
if (chatPronunciation('双子葉類・単子葉類・子葉') !== 'そうしようるい・たんしようるい・しよう')
  errors.push(['science', 'plant readings']);
const totals = {};
const titles = new Set();
const descriptions = new Set();
const routes = new Set();
const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
for (const { chatId } of topicMetas) {
  const chat = await chatLoaders[chatId]();
  const route = '/chat/' + chatId + '/';
  const html = fs.readFileSync('dist' + route + 'index.html', 'utf8');
  const article = html.match(/<article>([\s\S]*?)<\/article>/)?.[1] || '';
  const check = (ok, reason) => {
    if (!ok) errors.push([chatId, reason]);
  };
  const passages = chat.content.filter((r) => r.type === 'narrator');
  totals.narrations = (totals.narrations || 0) + passages.length;
  passages.forEach((_, index) => {
    const art = narratorArt(chat.source?.chat.id??chat.id, index+(chat.source?.narrators??0));
    check(art && fs.existsSync('dist' + art.backgroundImage.slice(4, -1)),
      'narration illustration ' + index);
  });
  check(!narratorArt(chat.source?.chat.id??chat.id,(chat.source?.chat??chat).content.filter(r=>r.type==="narrator").length), 'unused illustration');
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/name="description" content="([^"]*)"/)?.[1];
  check(!routes.has(route) && sitemap.includes(route + '</loc>'), 'route');
  check(title && !titles.has(title), 'title');
  check(description && !descriptions.has(description), 'description');
  check(!/name="robots" content="[^"]*noindex/.test(html), 'noindex');
  check(
    html.includes(
      'rel="canonical" href="https://www.chatstudy.jp' + route + '"'
    ),
    'canonical'
  );
  routes.add(route);
  titles.add(title);
  descriptions.add(description);
  for (const [kind, tag] of Object.entries({
    quiz: '<h3>確認問題</h3>',
    image: '<figure>',
    whiteboard: '<ol>',
    comparison: '<table>',
    end: '<h2>要点まとめ</h2>',
  })) {
    const expected = chat.content.filter((r) => r.type === kind).length;
    totals[kind] = (totals[kind] || 0) + expected;
    check(article.split(tag).length - 1 === expected, kind);
  }
  for (const r of chat.content) {
    if (r.type === 'image')
      check(
        fs.existsSync('dist' + r.src) &&
          article.includes('src="' + r.src + '"') &&
          r.alt,
        'image ' + r.src
      );
    if (r.type === 'date') check(chatLabel(r.text).length > 0, 'empty heading');
    if (r.type === 'comparison')
      check(
        r.rows.length >= 2 &&
          new Set(r.rows.map(([label]) => label)).size === r.rows.length &&
          r.rows.every((row) => row.length === 2 && row.every(Boolean)),
        'table ' + r.title
      );
    if (r.type === 'quiz')
      check(
        r.options.filter((o) => o.correct).length === 1 && !!r.explanation,
        'answer key'
      );
  }
}
console.log({
  routes: routes.size,
  titles: titles.size,
  descriptions: descriptions.size,
  totals,
  errors: errors.length,
});
if (errors.length) {
  console.error(errors.slice(0, 10));
  process.exitCode = 1;
}
