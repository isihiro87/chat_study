// node --import tsx scripts/install-chat-readings.mjs
// Publish complete lessons locally while keeping indexes and reviewed audio intact.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { chatLoaders } from '../src/data/generated/topic-registry.generated.ts';
const file = 'scripts/chat-recordings.json';
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'));
const drafts = JSON.parse(
  fs.readFileSync('tmp/chat-reading-drafts.json', 'utf8')
);
const existing = new Set(catalog.map((row) => row.id));
const groups = new Map();
for (const r of drafts) {
  if (existing.has(r.id)) continue;
  if (!groups.has(r.id)) groups.set(r.id, []);
  groups.get(r.id).push(r);
}
const installed = [];
for (const [id, rows] of groups) {
  const files = rows.map(
    (row) =>
      'tmp/chat-renders/' +
      createHash('sha256')
        .update(JSON.stringify(['gemini-3.8-flash-tts', row]))
        .digest('hex') +
      '.mp3'
  );
  if (
    !files.every((path) => fs.existsSync(path) && fs.statSync(path).size > 3000)
  )
    continue;
  const chat = await chatLoaders[id]();
  const indexes = chat.content.flatMap((c, i) =>
    ['message', 'narrator'].includes(c.type) ? [i] : []
  );
  if (
    indexes.length !== rows.length ||
    rows.some(
      (row, n) =>
        indexes[n] !== row.i || chat.content[row.i].text !== row.source
    )
  )
    throw Error('Source changed ' + id);
  const dir = 'public/audio/chat/' + id;
  fs.mkdirSync(dir, { recursive: true });
  for (const [n, r] of rows.entries()) {
    const path = dir + '/' + r.i + '.mp3';
    if (fs.existsSync(path)) {
      if (!fs.readFileSync(files[n]).equals(fs.readFileSync(path)))
        throw Error('File conflict ' + path);
    } else fs.copyFileSync(files[n], path, fs.constants.COPYFILE_EXCL);
  }
  catalog.push(...rows);
  installed.push(id);
}
const clips = {};
for (const { id, i } of catalog) (clips[id] ??= []).push(i);
const registry = 'src/utils/recordedChats.ts';
const original = fs.readFileSync(registry, 'utf8');
const updated =
  original.slice(0, original.indexOf('= {') + 2) +
  '{\n' +
  Object.entries(clips)
    .map(([id, list]) => "  '" + id + "': [" + list.join(', ') + '],')
    .join('\n') +
  '\n};\n' +
  original.slice(original.indexOf('export function hasRecordings'));
for (const [path, body] of [
  [file, JSON.stringify(catalog, null, 2) + '\n'],
  [registry, updated],
]) {
  if (fs.readFileSync(path, 'utf8') === body) continue;
  fs.writeFileSync(path + '.tmp', body);
  fs.renameSync(path + '.tmp', path);
}
console.log(
  Object.keys(clips).length,
  'lessons',
  catalog.length,
  'clips',
  installed.length,
  'new'
);
