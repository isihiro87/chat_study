import assert from 'node:assert/strict';
import {
  calculations,
  applications,
  experiments,
  conversations,
  chronology,
  causes,
} from './applied-items.mjs';
import { climate } from './climate.mjs';

const nums = (q) => q.match(/\d+/g).map(Number);
function check(row, expected) {
  const options = row.slice(1, 5).map((v) => {
    const fraction = v.match(/^(\d+)\/(\d+)$/);
    return fraction ? Number(fraction[1]) / Number(fraction[2]) : parseFloat(v);
  });
  assert(options.every(Number.isFinite), row[0]);
  assert.equal(new Set(options).size, 4, row[0]);
  assert(Math.abs(options[0] - expected) < 1e-8, row[0]);
}

for (const g of [1, 2, 3]) {
  const rows = calculations(g);
  assert.equal(rows.length, 20);
  for (const row of rows) {
    const q = row[0],
      [a, b, c, d] = nums(q);
    const expected = q.includes('密度')
      ? b / a
      : q.includes('濃度')
        ? (b / (a + b)) * 100
        : q.includes('山びこ')
          ? (a * b) / 2
          : q.includes('自然長')
            ? d + (c * b) / a
            : q.includes('電圧')
              ? (a * b) / 1000
              : q.includes('消費電力は')
                ? a * b
                : q.includes('電力量')
                  ? a * b * 60
                  : q.includes('湿度')
                    ? (b / c) * 100
                    : q.includes('平均の速さ')
                      ? a / b
                      : q.includes('した仕事')
                        ? (a * b) / 100
                        : q.includes('仕事率')
                          ? a / b
                          : q.includes('浮力')
                            ? a - b
                            : NaN;
    check(row, expected);
  }
  assert.equal(experiments[g - 1].length, 10);
  assert.equal(conversations[g - 1].length, 18);
}
for (const row of Object.values(applications()).flat()) {
  const q = row[0],
    [a, b, c, d, e] = nums(q);
  check(
    row,
    q.includes('テスト')
      ? (a * b + d) / e
      : q.includes('読書')
        ? a * b - d
        : q.includes('くじ')
          ? (a - b) / a
          : q.includes('カード')
            ? e / b
            : q.includes('縮尺')
              ? (a * c) / 100
              : (a * c) / b
  );
}
assert.equal(chronology.length + causes.length, 22);
assert.equal(climate().length, 10);
console.log('Verified 60 science calculations and 30 applied math problems');
