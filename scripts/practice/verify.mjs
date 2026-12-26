// Run from marutto-study after npm run build with node scripts/practice/verify.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('../../dist/', import.meta.url)));
const read = (file) => fs.readFileSync(file, 'utf8');
const paths = JSON.parse(read('practice/paths.json'));
const sitemap = read('sitemap.xml');
const titles = new Set();
const descriptions = new Set();
const links = new Set();
let total = 0;
assert.ok(read('index.html').includes('href="/practice/"'));
for (const path of paths) {
  const html = read('.' + path + 'index.html');
  const canonical = 'https://www.chatstudy.jp' + path;
  assert.ok(sitemap.includes(`<loc>${canonical}</loc>`), path);
  assert.ok(html.includes(`rel="canonical" href="${canonical}"`), path);
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), path);
  titles.add(title);
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(description && !descriptions.has(description), path);
  descriptions.add(description);
  assert.equal(html.match(/<h1>/g)?.length, 1, path);
  JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1]);
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]+)"/g))
    links.add(url);
  for (const [, index, opts] of html.matchAll(
    /data-index="(\d+)">.*?<div class="opts">(.*?)<\/div>/gs
  )) {
    assert.ok(Number(index) < opts.match(/<button>/g).length, path);
    if (path.startsWith('/practice/qa/')) {
      const values = [
        ...opts.matchAll(/<button><b>.<\/b> (.*?)<\/button>/gs),
      ].map((m) => m[1]);
      assert.equal(values.length, 4, path);
      assert.equal(new Set(values).size, 4, path);
      assert.ok(
        html.includes(
          '<div class="opts">' +
            opts +
            '</div><details><summary>答え</summary><strong>' +
            '①②③④'[index] +
            ' ' +
            values[index] +
            '</strong>'
        ),
        path
      );
    }
    total++;
  }
}
for (const target of links) {
  const [link, anchor] = target.split('?')[0].split('#');
  if (anchor)
    assert.ok(
      read('.' + link + 'index.html').includes('id="' + anchor + '"'),
      target
    );
  assert.ok(
    fs.existsSync('.' + link + (link.endsWith('/') ? 'index.html' : '')),
    link
  );
}
assert.ok(total > 0);
console.log(`Verified ${paths.length} practice pages and ${total} questions.`);
