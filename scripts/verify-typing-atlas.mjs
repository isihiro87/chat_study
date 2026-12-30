import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { atlasGames } from './lib/typing-atlas.mjs';
const root = (process.argv[2] || 'public') + '/typing/';
const read = (f) => fs.readFileSync(root + f, 'utf8');
const window = {};
vm.runInNewContext(read('romaji.js'), { window });
const top = read('top/index.html'),
  pages = JSON.parse(read('pages.json'));
assert(!fs.existsSync(root + 'okazaki/index.html'));
assert(!fs.readdirSync(root + 'atlas').some(name=>name.startsWith('okazaki-')));
assert(!read('shell.js').includes('/typing/okazaki/'));
assert(fs.readFileSync('local-typing/top/index.html','utf8').includes('href="/typing/okazaki/"'));
let count = 0;
const maps = new Set(),
  art = new Set();
for (const [slug, g] of Object.entries(atlasGames)) {
  const local = slug === 'okazaki';
  const base = local ? 'local-typing/' : root;
  const html = fs.readFileSync(base + slug + '/index.html','utf8');
  assert.equal(top.includes('href="/typing/' + slug + '/"'), !local);
  assert.equal(JSON.stringify(pages).includes('/typing/' + slug + '/'), !local);
  const { items, sets } = JSON.parse(
    html.match(/id="drillData">([\s\S]*?)<\/script>/)[1]
  );
  for (const set of sets.filter(x=>x.id!=='all')) {
    assert(set.items.length>=10 && set.items.length<=20, slug+' '+set.name);
  }
  if (g.levels) {
    assert.equal(sets.length, 6);
    for (const [i, set] of sets.slice(0, 5).entries()) {
      assert.equal(set.id, 'level-' + (i + 1));
      assert.equal(set.items.length, 12);
    }
  }
  assert.equal(items.length, g.items.length);
  assert.equal(new Set(items.map((x) => x.id)).size, items.length);
  assert.deepEqual(
    sets
      .filter((s) => s.id !== 'all')
      .flatMap((s) => s.items)
      .sort((a, b) => a - b),
    items.map((_, i) => i)
  );
  assert.deepEqual(
    sets.at(-1).items,
    items.map((_, i) => i)
  );
  for (const [i, x] of items.entries()) {
    const src = g.items[i];
    assert(
      x.note &&
        x.term &&
        x.ask &&
        x.ans &&
        x.ans === src.ans &&
        x.term === src.term,
      x.id
    );
    const units = window.TDS_ROMAJI.compileKana(x.ans);
    assert.equal(units.map((u) => u.kana).join(''), x.ans);
    assert.match(units.map((u) => u.disp).join(''), /^[a-z-]+$/);
    assert(x.art || x.mapFile);
    if (x.mapFile) {
      assert(!maps.has(x.mapFile));
      maps.add(x.mapFile);
      assert(Math.abs(src.lat) <= 90 && Math.abs(src.lng) <= 180);
      if (slug === 'okazaki')
        assert(
          src.lat > 34.86 &&
            src.lat < 35.1 &&
            src.lng > 137.1 &&
            src.lng < 137.47,
          x.term
        );
      const image = sharp(base + 'atlas/' + x.mapFile + '.webp');
      const { width, height } = await image.metadata();
      assert(width === 800 && height === 400);
      const [r, g, b] = await image
        .extract({
          left: ['okazaki', 'japan-city'].includes(slug) ? 548 : 400,
          top: 210,
          width: 1,
          height: 1,
        })
        .raw()
        .toBuffer();
      assert(r > g + 60 && r > b + 40, x.mapFile);
    }
    if (x.art) {
      assert(!art.has(x.art));
      art.add(x.art);
      const { width, height } = await sharp(
        root + 'atlas/' + x.art + '.webp'
      ).metadata();
      assert(width === height && width > 300);
    }
    count++;
  }
}
assert.equal(
  new Set(atlasGames['japan-city'].items.map((x) => x.ask)).size,
  47
);
console.log({
  games: Object.keys(atlasGames).length,
  questions: count,
  maps: maps.size,
  illustrations: art.size,
});
