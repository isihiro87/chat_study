import { createRequire } from 'node:module';
const req = createRequire(import.meta.url);
const f = req('../functions/src/lineScopeFlow.ts');
for (const [sub, gr] of [
  ['history', 1],
  ['history', 3],
  ['science', 3],
  ['geography', 1],
] as [string, number][]) {
  if (!f.supportsEraFlow(sub, gr)) {
    console.log(sub, gr, '→ 非対応');
    continue;
  }
  const t: string = f.buildGuideText(sub, gr);
  const metas = f.getEraMetas(sub, gr);
  console.log('='.repeat(58));
  console.log(
    `${sub} 中${gr}: ${metas.length}単元 / ${t.length}文字 / ${t.split('\n').length}行`
  );
  console.log(t);
}
