// node --import tsx scripts/verify-chat-audio.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chatLoaders } from '../src/data/generated/topic-registry.generated.ts';
import { recordingAt } from '../src/utils/recordedChats.ts';
const rows = JSON.parse(
  fs.readFileSync('scripts/chat-recordings.json', 'utf8')
);
const ids = [...new Set(rows.map((r) => r.id))];
let count = 0;
for (const id of ids) {
  const chat = await chatLoaders[id]();
  const matches = rows.filter((x) => x.id === id);
  const indexes = chat.content.flatMap((item, i) =>
    item.type === 'narrator' || item.type === 'message' ? [i] : []
  );
  assert.deepEqual(
    matches.map((x) => x.i),
    indexes,
    id
  );
  for (const { i, source, text, voice } of matches) {
    assert.equal(
      chat.content[i].text,
      source,
      id + ' ' + i + ' changed; review the recording'
    );
    assert.ok(
      text && voice && !/[<>\\$]|双子葉類|単子葉類/.test(text),
      id + ' ' + i
    );
    const path = recordingAt(id, i);
    assert.ok(path && fs.statSync('public' + path).size > 1000, id + ' ' + i);
    count++;
  }
}
console.log(ids.length + ' lessons, ' + count + ' recorded segments verified');
