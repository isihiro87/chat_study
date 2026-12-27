import { chatLoaders } from '../src/data/studyRegistry.ts';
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
    { minutes } = lessonPlan(chat),
    { figures, attached } = chatFigures(chat);
  const key = (i) =>
    (chat.source?.chat.id ?? id) + '/' + ((chat.source?.start ?? 0) + i);
  if (figures.get(0)?.src.includes('atlas-')) {
    assert.equal(chat.content[0].type, 'date', id);
    assert.ok(!/industry|urban|highland|issues|society|development/.test(id));
    assert.ok(terrain[id]?.caption && terrain[id].alt, id);
    assert.ok(fs.statSync('public' + terrain[id].src).size > 0, id);
    maps++;
  }
  for (const [i] of figures)
    if (experiments[key(i)] && chat.content[i]?.type === 'message')
      seen.push(key(i));
  assert.ok(!attached.has(0) && minutes > 0);
  counts[minutes] = (counts[minutes] ?? 0) + 1;
  if (minutes > 6) long.push([id, minutes]);
  rows.push([id, minutes, chat.title].join('\t'));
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
    '﻿教材ID\t目安（分）\t単元名\n' + rows.join('\n') + '\n'
  );
