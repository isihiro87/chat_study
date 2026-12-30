// Offline map renderer. See docs/typing-atlas.md for source files.
const fs = require('node:fs'),
  sharp = require('sharp');
const { chromium } = require(process.env.ATLAS_PLAYWRIGHT || 'playwright');
const data = require('./lib/typing-atlas.json');
const load = (name) =>
  JSON.parse(fs.readFileSync('tmp/' + name + '.json', 'utf8')).features;
const boundariesOnly = process.argv.includes('--boundaries');
function paths(features, threshold) {
  const paths = [];
  for (const f of features) {
    const geo = f.geometry;
    for (const [ring] of geo.type === 'Polygon'
      ? [geo.coordinates]
      : geo.coordinates) {
      let x = -999,
        y = -999,
        p = [],
        left = 180,
        right = -180,
        top = -90,
        bottom = 90;
      for (const [a, b] of ring) {
        if (Math.abs(x - a) + Math.abs(y - b) < threshold) continue;
        x = a;
        y = b;
        p.push([a, b]);
        left = Math.min(left, a);
        right = Math.max(right, a);
        top = Math.max(top, b);
        bottom = Math.min(bottom, b);
      }
      if (p.length >= 3) paths.push({ name:f.properties.areaName, p, left, right, top, bottom });
    }
  }
  return paths;
}
(async () => {
  const b = await chromium.launch({ channel: 'msedge' });
  try {
    const page = await b.newPage();
    await page.evaluate(
      ({ data, world, japan, local, towns, cities }) => {
        const canvas = document.createElement('canvas');
        canvas.width = 800;
        canvas.height = 400;
        const ctx = canvas.getContext('2d');
        ctx.scale(2, 2);
        const dot = (x, y, r, color) => {
          ctx.beginPath();
          ctx.arc(x, y, r, 0, 7);
          ctx.fillStyle = color;
          ctx.fill();
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = '#fff';
          ctx.stroke();
        };
        function panel(x0, w, lat, lng, span, shapes, target, refs, localMap, areas) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(x0, 0, w, 200);
          ctx.clip();
          ctx.fillStyle = localMap ? '#f2f6fa' : '#dff3ff';
          ctx.fillRect(x0, 0, w, 200);
          const scale = 200 / span,
            cos = Math.cos((lat * Math.PI) / 180);
          const X = (x) => x0 + w / 2 + (x - lng) * cos * scale,
            Y = (y) => 100 - (y - lat) * scale;
          for (const shape of shapes) {
            if (Y(shape.top) > 200 || Y(shape.bottom) < 0) continue;
            for (const delta of [0, -360, 360]) {
              if (X(shape.left + delta) > x0 + w || X(shape.right + delta) < x0)
                continue;
              ctx.beginPath();
              for (const [x, y] of shape.p) ctx.lineTo(X(x + delta), Y(y));
              ctx.closePath();
              ctx.fillStyle = '#c4e9cd';
              ctx.fill();
              ctx.strokeStyle = '#659e91';
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }

          if (areas) {
            const label = localMap ? target.term : target.ask.split('の')[0]+target.term;
            const visible = areas.filter(s=>Y(s.top)<=200 && Y(s.bottom)>=0 && X(s.left)<=x0+w && X(s.right)>=x0);
            ctx.save();
            for (const s of visible.sort((a,b)=>Number(a.name===label)-Number(b.name===label))) {
              ctx.beginPath();
              for(const [a,b] of s.p) ctx.lineTo(X(a),Y(b));
              ctx.closePath();
              const match = s.name===label;
              ctx.fillStyle=match?'#ffe4a3':'#d7efdb';
              ctx.fill();
              ctx.setLineDash(match?[4,2]:[2,2]);
              ctx.strokeStyle=match?'#ba641d':'#538579';
              ctx.lineWidth=match?1.35:0.75;
              ctx.stroke();
            }
            ctx.restore();
          }
          const x = X(target.lng),
            y = Y(target.lat);
          ctx.font = 'bold 12px "Yu Gothic",sans-serif';
          ctx.textAlign = 'center';
          ctx.lineJoin = 'round';
          const used = [
            [x - 16, y - 18, x + 16, y + 18],
            [x0, 0, x0 + 32, 32],
          ];
          let n = 0;
          for (const r of refs) {
            const a = X(r.lng),
              b = Y(r.lat);
            if (
              r.term === target.term ||
              a < x0 + 5 ||
              b < 7 ||
              a > x0 + w - 5 ||
              b > 193
            )
              continue;
            const h = ctx.measureText(r.term).width / 2 + 4;
            const tx = Math.min(x0 + w - h, Math.max(x0 + h, a)),
              ty = b > 172 ? b - 9 : b + 18;
            const rect = [
              Math.min(tx - h, a - 4),
              Math.min(b - 5, ty - 13),
              Math.max(tx + h, a + 4),
              Math.max(b + 5, ty + 5),
            ];
            if (
              used.some(
                ([l, t, u, v]) =>
                  l < rect[2] && t < rect[3] && u > rect[0] && v > rect[1]
              )
            )
              continue;
            used.push(rect);
            dot(a, b, 3.5, '#286987');
            ctx.strokeStyle = 'white';
            ctx.lineWidth = 3;
            ctx.strokeText(r.term, tx, ty);
            ctx.fillStyle = '#1c4b64';
            ctx.fillText(r.term, tx, ty);
            if (++n === 6) break;
          }
          dot(x, y, 9, '#e22c4d');
          dot(x, y, 2, 'white');
          ctx.fillStyle = '#234a66';
          ctx.fillText('↑北', x0 + 17, 21);
          ctx.restore();
        }
        window.render = (slug, index) => {
          const t = data[slug].items[index],
            ok = slug === 'okazaki',
            jp = slug.startsWith('japan');
          const refs = [
            ...data[ok ? 'okazaki' : jp ? 'japan-city' : 'world-city'].items,
          ];
          const dist = (r) =>
            Math.hypot(
              (r.lng - t.lng) * Math.cos((t.lat * Math.PI) / 180),
              r.lat - t.lat
            );
          refs.sort((a, b) => dist(a) - dist(b));
          if (ok) {
            panel(0, 145, 34.96, 137.285, 0.44, local, t, [], true);
            panel(
              148,
              252,
              t.lat,
              t.lng,
              Math.max(0.018, dist(refs[7]) * 2.3),
              [],
              t,
              refs,
              true, towns
            );
          } else if (slug==='japan-city') {
            panel(0,145,t.lat,t.lng,Math.max(2.5,Math.min(6,dist(refs[6])*3)),japan,t,refs,false);
            const parts=cities.filter(s=>s.name===t.ask.split('の')[0]+t.term);
            const size=Math.max(...parts.map(s=>Math.max(s.right-s.left,s.top-s.bottom)));
            panel(148,252,t.lat,t.lng,Math.max(.24,Math.min(1.6,size*1.8)),[],t,refs,false,cities);
          } else {
            const span = jp
              ? Math.max(0.85, Math.min(4, dist(refs[6]) * 2.2))
              : Math.max(9, Math.min(38, dist(refs[6]) * 2.3));
            panel(
              0,
              400,
              t.lat,
              t.lng,
              span,
              jp ? japan : world,
              t,
              refs,
              false
            );
          }
          return canvas.toDataURL();
        };
      },
      {
        data,
        towns: paths(load('atlas-towns'),0),
        cities: paths(load('atlas-municipal'),0),
        world: boundariesOnly ? [] : paths(load('atlas-world'), 0.03),
        japan: paths(
          load('atlas-pref').filter((f) => f.properties.adm0_a3 === 'JPN'),
          0.002
        ),
        local: paths(load('atlas-municipal').filter(f=>f.properties.areaName==='愛知県岡崎市'), 0),
      }
    );
    for (const [slug, g] of Object.entries(data)) {
      if (boundariesOnly && !['okazaki','japan-city'].includes(slug)) continue;
      if (!g.items[0].mapFile) continue;
      if(process.argv.includes('--towns') && slug!=='okazaki') continue;
      const output = slug === 'okazaki' ? 'local-typing/atlas/' : 'public/typing/atlas/';
      fs.mkdirSync(output,{recursive:true});
      for (const [idx, x] of g.items.entries()) {
        if (
          process.argv.includes('--missing') &&
          fs.existsSync(output + x.mapFile + '.webp')
        )
          continue;
        const url = await page.evaluate(
          ([s, i]) => window.render(s, i),
          [slug, idx]
        );
        const webp=await sharp(Buffer.from(url.split(',')[1], 'base64'))
          .webp({ quality: 82 })
          .toBuffer();
        fs.writeFileSync(output + x.mapFile + '.webp', webp);
      }
      console.log(slug, g.items.length);
    }
  } finally {
    await b.close();
  }
})();
