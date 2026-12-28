import fs from 'node:fs';
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore, FieldPath } from 'firebase-admin/firestore';
export const argument = (name) =>
  process.argv
    .slice(2)
    .find((x) => x.startsWith('--' + name + '='))
    ?.slice(name.length + 3);
const input = argument('input');
const days = Number(argument('days') || 30);
if (!Number.isFinite(days) || days <= 0) throw Error('Invalid --days');
export async function* batches() {
  if (input) {
    yield* JSON.parse(fs.readFileSync(input, 'utf8'));
    return;
  }
  const db = getFirestore(
    initializeApp({
      credential: applicationDefault(),
      projectId: 'type-study-88ced',
    })
  );
  const query = db
    .collection('itemStats')
    .where('date', '>=', new Date(Date.now() - days * 86400000))
    .where('date', '<=', new Date())
    .orderBy('date')
    .orderBy(FieldPath.documentId())
    .limit(500);
  let last;
  do {
    const page = await (last ? query.startAfter(last) : query).get();
    for (const doc of page.docs) {
      const { unit, review, items } = doc.data();
      let rows;
      try {
        rows = JSON.parse(items);
      } catch {
        continue;
      }
      yield { unit, review, rows };
    }
    last = page.size === 500 ? page.docs.at(-1) : null;
  } while (last);
}
