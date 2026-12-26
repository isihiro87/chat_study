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
  if (path.startsWith('/practice/terms/') && path !== '/practice/terms/') {
    const rows = html.match(/<li>/g) || [];
    assert.ok(
      rows.length > 0 && html.includes('全' + rows.length + '件'),
      path
    );
    assert.ok(!html.includes('undefined'), path);
    if (path.endsWith('/kenchou/'))
      assert.match(html, /香川県<\/span><strong>高松市/);
    for (const [, anchor, quiz] of html.matchAll(
      /<section id="([^"]+)"><h2>.*?<\/h2><a class="check-unit" href="([^"]+)"/g
    )) {
      const detail = read('.' + quiz + 'index.html');
      assert.ok(
        detail.includes('href="' + path + '#' + anchor + '"') ||
          detail.includes('href="' + path + '"'),
        quiz
      );
    }
  }
  if (path.startsWith('/practice/qa/')) {
    const rows = [
      ...html.matchAll(
        /<article[^>]*data-index="(\d+)">.*?<ol>(.*?)<\/ol><details><summary>答え<\/summary><strong>(.*?)<\/strong>/gs
      ),
    ];
    if (html.includes('id="bank"'))
      assert.ok(
        rows.length > 0 &&
          rows.length === (html.match(/<article/g) || []).length,
        path
      );
    if (rows.length) {
      assert.match(html, /name="pace" value="continuous" checked/, path);
      assert.match(html, /name="pace" value="each"/, path);
    }
    for (const [, index, list, answer] of rows) {
      const options = [...list.matchAll(/<li>(.*?)<\/li>/gs)].map((m) => m[1]);
      assert.equal(options.length, 4, path);
      assert.equal(new Set(options).size, 4, path);
      assert.equal(options[index], answer, path);
      if (path.includes('/eitango/') && answer === 'has')
        assert.deepEqual(
          options.sort(),
          ['had', 'has', 'have', 'having'],
          path
        );
      if (path.includes('/shuto/') && answer === '東京')
        assert.deepEqual(
          options.sort(),
          ['東京', '大阪', '北京', 'ソウル'].sort(),
          path
        );
      if (path.includes('/kenchou/') && answer === '高松市')
        assert.deepEqual(
          options.sort(),
          ['高松市', '香川市', '丸亀市', '坂出市'].sort(),
          path
        );
      if (
        path.includes('/rika/') &&
        ['黄色', '緑色', '赤色', '青色'].includes(answer)
      )
        assert.ok(
          options.every((o) => o.endsWith('色')),
          path + ' ' + options
        );

      total++;
    }
  }
  for (const [, index, opts] of html.matchAll(
    /data-index="(\d+)">.*?<div class="opts">(.*?)<\/div>/gs
  )) {
    assert.ok(Number(index) < opts.match(/<button>/g).length, path);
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
