import { chatLoaders } from '../src/data/generated/topic-registry.generated.ts';
import { lessonPlan } from '../src/utils/estimateReadingTime.ts';
import { chatFigures } from '../src/utils/chatFigures.ts';
import { experiments } from '../src/utils/experimentNotes.ts';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const terrain = JSON.parse(
  fs.readFileSync('src/utils/terrainMaps.json', 'utf8')
);
const seen = [],
  counts = {},
  long = [],
  rows = [];
let maps = 0;
for (const [id, load] of Object.entries(chatLoaders)) {
  const chat = await load(),
    { parts, minutes } = lessonPlan(chat),
    { figures, attached } = chatFigures(chat);
  if (id === 'geo2-kyushu') console.log(parts);
  if (figures.get(0)?.src.includes('atlas-')) {
    assert.equal(chat.content[0].type, 'date', id);
    assert.ok(!/industry|urban|highland|issues|society|development/.test(id));
    assert.ok(terrain[id]?.caption && terrain[id].alt, id);
    assert.ok(fs.statSync('public' + terrain[id].src).size > 0, id);
    maps++;
  }
  for (const [i] of figures)
    if (experiments[id + '/' + i] && chat.content[i]?.type === 'message')
      seen.push(id + '/' + i);
  counts[parts.length] = (counts[parts.length] ?? 0) + 1;
  assert.equal(parts[0].start, 0);
  assert.equal(parts.at(-1).stop, chat.content.length);
  parts.forEach(({ start, stop, minutes: m }, i) => {
    assert.ok(stop > start && !attached.has(start));
    if (i) assert.equal(parts[i - 1].stop, start);
    if (m > 6) long.push([id, start, m]);
  });
  rows.push(
    [
      id,
      minutes,
      parts.length,
      parts.map((p) => p.minutes + '分 ' + p.title).join(' ／ '),
    ].join('\t')
  );
}
console.log({
  counts,
  maps,
  notes: seen.length,
  long: long.slice(0, 15),
  n: long.length,
});
assert.equal(maps, 13);
assert.equal(Object.keys(terrain).length, maps);
assert.deepEqual(
  Object.keys(experiments).filter((k) => !seen.includes(k)),
  []
);
if (process.argv.includes('--report'))
  (await import('node:fs')).writeFileSync(
    'docs/lesson-times.tsv',
    '﻿教材ID\t合計目安（分）\t回数\t各回の目安と開始位置\n' +
      rows.join('\n') +
      '\n'
  );
