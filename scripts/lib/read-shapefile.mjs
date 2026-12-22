// 小さな Shapefile 読み取り（ポリゴンだけ）。Natural Earth の .shp / .dbf を読むためのもの。
// 戻り値: [{ props: {列名: 値}, rings: [[[lon, lat], ...], ...] }]
import { readFileSync } from 'node:fs';

export function readShapefile(base, keep = () => true) {
  const dbf = readFileSync(base + '.dbf');
  const n = dbf.readUInt32LE(4), headLen = dbf.readUInt16LE(8), recLen = dbf.readUInt16LE(10);
  const fields = [];
  for (let o = 32; dbf[o] !== 0x0d; o += 32) {
    fields.push({ name: dbf.toString('latin1', o, o + 11).replace(/\0.*$/, ''), len: dbf[o + 16] });
  }
  const dec = new TextDecoder('utf-8');
  const props = [];
  for (let i = 0; i < n; i++) {
    let o = headLen + i * recLen + 1;
    const p = {};
    for (const f of fields) { p[f.name] = dec.decode(dbf.subarray(o, o + f.len)).replace(/[\s\0]+$/, '').trim(); o += f.len; }
    props.push(p);
  }
  const shp = readFileSync(base + '.shp');
  const out = [];
  let o = 100, i = 0;
  while (o < shp.length) {
    const len = shp.readInt32BE(o + 4) * 2;
    const c = o + 8;
    const type = shp.readInt32LE(c);
    if (type === 5 && keep(props[i])) {
      const parts = shp.readInt32LE(c + 36), points = shp.readInt32LE(c + 40);
      const starts = [];
      for (let k = 0; k < parts; k++) starts.push(shp.readInt32LE(c + 44 + k * 4));
      starts.push(points);
      const pt = c + 44 + parts * 4;
      const rings = [];
      for (let k = 0; k < parts; k++) {
        const ring = [];
        for (let j = starts[k]; j < starts[k + 1]; j++) ring.push([shp.readDoubleLE(pt + j * 16), shp.readDoubleLE(pt + j * 16 + 8)]);
        rings.push(ring);
      }
      out.push({ props: props[i], rings });
    }
    o = c + len; i++;
  }
  return out;
}
