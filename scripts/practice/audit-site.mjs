// Run after npm run build. Check the generated HTML, including non-practice URLs.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('../../', import.meta.url)));
const origin = 'https://www.chatstudy.jp';
const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
const robots = fs.readFileSync('dist/robots.txt', 'utf8');
for (const file of ['SEO改善案.md', 'サーチコンソールランキング.md', 'stats.html']) {
  if (fs.existsSync('dist/' + file)) throw Error('Unexpected public file: ' + file);
}
if (
  !robots.includes('Sitemap: ' + origin + '/sitemap.xml') ||
  /^Disallow:\s*\/\s*$/im.test(robots)
)
  throw Error('robots.txt');
for (const [, loc] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
  const url = new URL(loc);
  if (
    url.origin !== origin ||
    !url.pathname.endsWith('/') ||
    url.search ||
    url.hash
  )
    throw Error('Invalid sitemap URL ' + loc);
}
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname
);
const indexed = new Set(paths);
const links = new Map(),
  titles = new Map(),
  descriptions = new Map(),
  issues = [];
if (!paths.length || new Set(paths).size !== paths.length)
  issues.push('Empty sitemap or duplicate URL');
for (const path of paths) {
  const file = 'dist' + path + 'index.html';
  const fail = (msg) => issues.push(path + ' ' + msg);
  if (!fs.existsSync(file)) {
    fail('missing static HTML');
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');
  if (/&lt;\/?(?:ruby|rt|rp)(?:&gt;|\s)/i.test(html))
    fail('visible ruby markup');
  function unique(pattern, seen, field) {
    const matches = [...html.matchAll(pattern)];
    const value = matches[0]?.[1]?.trim();
    if (matches.length !== 1 || !value) {
      fail('expected one ' + field);
      return;
    }
    if (seen.has(value)) fail(field + ' also used by ' + seen.get(value));
    seen.set(value, path);
  }
  unique(/<title>([^<]+)<\/title>/g, titles, 'title');
  unique(
    /<meta name="description" content="([^"]+)"/g,
    descriptions,
    'description'
  );
  const canonical = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
  if (canonical.length !== 1 || canonical[0][1] !== origin + path)
    fail('canonical');
  if ((html.match(/<h1\b/g) || []).length !== 1) fail('h1');
  if (/<meta[^>]+noindex/i.test(html)) fail('noindex');
  const data = [
    ...html.matchAll(
      /<script[^>]* type="application\/ld\+json">([\s\S]*?)<\/script>/g
    ),
  ];
  if (!data.length) fail('missing structured data');
  for (const [, raw] of data)
    try {
      JSON.parse(raw);
    } catch {
      fail('invalid JSON-LD');
    }
  const targets = [];
  const body = html.replace(/<(noscript|script)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  const base = new URL(
    html.match(/<base href="([^"]+)"/)?.[1] || path,
    origin + path
  );
  for (const [, href] of body.matchAll(/<a\b[^>]*?href="([^"]+)"/g)) {
    const url = new URL(href.replaceAll('&amp;', '&'), base);
    if (
      url.origin === origin &&
      !indexed.has(url.pathname) &&
      !fs.existsSync('dist' + decodeURIComponent(url.pathname)) &&
      ![
        '/privacy/',
        '/terms/',
        '/legal/',
        '/settings/',
        '/welcome/',
        '/parents/',
      ].includes(url.pathname.replace(/\/?$/, '/'))
    )
      fail('missing link: ' + href);
    if (url.origin === origin) targets.push(url.pathname.replace(/\/?$/, '/'));
  }
  links.set(path, targets);
}
const seen = new Set(['/']);

for (const [path, targets] of links) {
  if (!path.startsWith('/chat/') && !path.includes('/topics/')) continue;
  const topic = path.startsWith('/chat/');
  if (
    !targets.some(
      (t) =>
        indexed.has(t) &&
        links.get(t)?.includes(path) &&
        (topic ? t.includes('/topics/') : t.startsWith('/chat/'))
    )
  )
    issues.push(path + ' missing matching lesson or chat');
}
for (const path of seen)
  for (const target of links.get(path) || []) seen.add(target);
for (const path of paths)
  if (!seen.has(path)) issues.push(path + ' unreachable from homepage');
console.log(
  `${paths.length} sitemap URLs, ${titles.size} titles, ${descriptions.size} descriptions, ${issues.length} issues`
);
if (issues.length) {
  console.error(issues);
  process.exitCode = 1;
}
