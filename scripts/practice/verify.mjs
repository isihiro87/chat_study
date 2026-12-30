import './verify-applied.mjs';
import './verify-geometry.mjs';
// Run from marutto-study after npm run build with node scripts/practice/verify.mjs
import './verify-algebra.mjs';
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
const prompts = new Map();
const normalize = (text) =>
  text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s?!・「」、]|\.(?!\d)/g, '');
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
    const rows = [
      ...html.matchAll(/<section id="unit-[^>]+>([\s\S]*?)<\/section>/g),
    ].flatMap((m) => m[1].match(/<li>/g) || []);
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
      assert.doesNotMatch(html, /data-prerequisites|id="unlock"/, path);
      if (
        /^\/practice\/qa\/(chizu|kenchou|kokki|genso)\//.test(path) ||
        path.endsWith('/sci2-circulation/') ||
        path.endsWith('/grammar/chu1/can/')
      ) {
        assert.match(html, /<details class="explore">.*?href="\/chat\//, path);
      }
      assert.match(html, /name="pace" value="continuous" checked/, path);
      assert.match(html, /name="pace" value="each"/, path);
    }
    if (rows.length && path.includes('/grammar/')) {
      assert.match(html, /id="levels"/, path);
      const levels = [1, 2, 3].map(
        (level) => html.split('data-level="' + level + '"').length - 1
      );
      assert.equal(
        levels.reduce((a, b) => a + b),
        rows.length,
        path
      );
      const gaps = [1, 2, 3].map(
        (level) =>
          rows.filter(
            ([article]) =>
              article.includes('data-level="' + level + '"') &&
              article.includes('（　　　）')
          ).length
      );
      assert.ok(
        gaps[0] > levels[0] / 2 && gaps[1] > levels[1] / 2 && gaps[2] === 0,
        path
      );
      if (!path.endsWith('/all/'))
        assert(
          levels.every((n) => n >= 6 && n <= 8),
          path
        );
    }
    if (rows.length && /\/(souri|tenno)\//.test(path)) {
      assert.doesNotMatch(html, /name="order"|id="counts"/, path);
      const ids = [...html.matchAll(/data-reign="(\d+)"/g)].map((m) => +m[1]);
      const groups = [...html.matchAll(/<optgroup[^>]*>(.*?)<\/optgroup>/gs)];
      assert.equal(groups.length, 2, path);
      for (const [i, [, group]] of groups.entries()) {
        const spans = [
          ...group.matchAll(/<option value="(\d+)-(\d+)"/g),
        ].flatMap(([, a, b]) => ids.filter((n) => n >= +a && n <= +b));
        assert.equal(ids.length, rows.length, path);
        // The final five can overlap, or appear in the ten-step menu only.
        const expected =
          i === 1 && rows.length % 10 === 5
            ? ids.filter((n) => n <= rows.length - 5)
            : ids;
        assert.deepEqual([...new Set(spans)], expected, path);
      }
    }
    for (const [article, index, list, answer] of rows) {
      const options = [...list.matchAll(/<li>(.*?)<\/li>/gs)].map((m) => m[1]);
      assert.equal(options.length, 4, path);
      assert.equal(new Set(options).size, 4, path);
      assert.equal(options[index], answer, path);
      if (!/\/(kokki|chizu|graph)\//.test(path)) {
        const q = article.match(/<h2>(.*?)<\/h2>/s)[1];
        // The highlighted point or illustrated specimen is part of the question.
        const images = [...article.matchAll(/<img [^>]*src="(\/typing\/atlas\/[^"]+)"/g)].map(m=>m[1]);
        if (article.includes('class="picture-quiz"')) assert.ok(images.length, path);
        const key = path.split('/')[3] + ':' + normalize(q) + images.join('|');
        if (!prompts.has(key))
          prompts.set(key, { right: new Set(), wrong: new Set() });
        const entry = prompts.get(key);
        entry.right.add(normalize(answer));
        options.forEach((v, i) => {
          if (i !== Number(index)) entry.wrong.add(normalize(v));
        });
        // In a comparison, listing only the correct option in the prompt gives it away.
        if (
          path.includes('/rika/') &&
          /^[^、？]+(?:と|・)[^、？]+で/.test(q) &&
          answer.length >= 2 &&
          q.includes(answer)
        ) {
          assert(
            options.some((v) => v !== answer && q.includes(v)),
            path + ' ' + q
          );
        }
        if (q.includes('亜鉛板の表面に付く金属'))
          assert.deepEqual(
            new Set(options),
            new Set(['銅', '鉄', '銀', '亜鉛']),
            path
          );
        if (q.includes('冷戦でアメリカとソ連がそれぞれ'))
          assert.equal(answer, '西側陣営・東側陣営', path);
        if (answer === '黄河')
          assert(!options.includes('長江') && q.includes('畑作'), path);
        if (answer === '快慶')
          assert(!options.includes('湛慶') && !options.includes('定覚'), path);
        if (answer === 'ガンディー' && options.includes('ネルー'))
          assert.match(q, /塩の行進|非暴力/, path);
      }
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
for (const [key, { right, wrong }] of prompts) {
  for (const a of right)
    assert(!wrong.has(a), '別の正答が誤答に含まれています ' + key + ' ' + a);
}
console.log('Checked', prompts.size, 'text prompts for conflicting answers');
assert.ok(total > 0);
console.log(`Verified ${paths.length} practice pages and ${total} questions.`);
