// node --import tsx scripts/verify-chat-figures.mjs
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { chatLoaders } from '../src/data/generated/topic-registry.generated.ts';
import { chatFigures, figureTiming } from '../src/utils/chatFigures.ts';

const extras = JSON.parse(fs.readFileSync('src/utils/workbookImages.json','utf8'));
for (const id of Object.keys(extras)) assert.ok(chatLoaders[id], id);
for (const prefix of ['geo', 'sci', 'history']) {
  let units = 0, sections = 0, total = 0, mapped = 0;
  for (const [id, load] of Object.entries(chatLoaders)) {
    if (prefix === 'history' ? /^(geo|sci|math-|eng-)/.test(id) : !id.startsWith(prefix)) continue;
    const chat = await load();
    const { figures, attached } = chatFigures(chat);
    units++;
    for (const [index, entry] of Object.entries(extras[id] ?? {})) {
      assert.equal(figures.get(Number(index))?.src, '/images/chat/' + entry.name + '.webp', id + ' anchor ' + index);
      assert.ok(entry.caption && entry.alt, id + ' label ' + index);
      mapped++;
    }
    const counts = [];
    for (const [i, item] of chat.content.entries()) {
      if (item.type === 'date' || !counts.length) counts.push(0);
      const fig = figures.get(i) ?? (item.type === 'image' && !attached.has(i) ? item : null);
      if (!fig) continue;
      assert.ok(fs.statSync('public' + fig.src).size > 0, fig.src);
      counts[counts.length - 1]++;
      total++;
    }
    if (prefix !== 'history') counts.forEach((n,i) => assert.ok(n > 0, id + ' missing in section ' + (i+1)));
    sections += counts.length;
  }
  console.log({prefix, units, sections, total, mapped});
}

let timed = 0;
for (const [id, map] of Object.entries(figureTiming)) {
  const chat = await chatLoaders[id]();
  const {figures, attached} = chatFigures(chat);
  for (const [key, target] of Object.entries(map)) {
    const i = Number(key);
    const label = id + ' ' + i + ' → ' + target;
    assert.equal(chat.content[i]?.type, 'image', label);
    assert.equal(chat.content[target]?.side, 'left', label);
    assert.ok(attached.has(i), label);
    assert.ok(!chat.content.slice(Math.min(i,target),Math.max(i,target)).some(c=>c.type==='quiz'),label);
    const figure = figures.get(target);
    assert.ok(figure && fs.statSync('public' + figure.src).size, label);
    const edit = extras[id]?.[target];
    if (!/^(sci|geo)/.test(id)) assert.equal(edit?.replaces ?? figure.src,chat.content[i].src,label);
    timed++;
  }
}
console.log({timed,lessons:Object.keys(figureTiming).length});
