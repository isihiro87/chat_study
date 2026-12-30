import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

// Local pages live outside public/ so production builds never copy them.
export function localTyping() {
  function configure(server) {
    const dir = resolve(server.config.root, 'local-typing');
    server.middlewares.use(async (req, res, next) => {
      const path = req.url?.split('?')[0] || '';
      const top = /^\/typing\/top(?:\/(?:index\.html)?)?$/.test(path);
      const town = /^\/typing\/okazaki(?:\/(?:index\.html)?)?$/.test(path);
      const map = /^\/typing\/atlas\/(okazaki-\d+\.webp)$/.exec(path);
      const quiz = /^\/practice\/qa\/(?:okazaki(?:\/(?:[a-z0-9-]+\/)?(?:index\.html)?)?|mix-catalog\/okazaki\.json)$/.test(path);
      if (!top && !town && !map && !quiz) return next();

      const local = ['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress)
        && /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(req.headers.host || '')
        && !req.headers.forwarded && !req.headers['x-forwarded-for'] && !req.headers['x-forwarded-host'];
      if (!local) {
        if (top) return next();
        res.writeHead(404).end();
        return;
      }
      const file = map ? 'atlas/'+map[1] : top ? 'top/index.html' : 'okazaki/index.html';
      try {
        const body = await readFile(quiz
          ? resolve(server.config.root, 'tmp/local-qa'+path+(path.endsWith('/')?'index.html':path.endsWith('okazaki')?'/index.html':''))
          : resolve(dir, file));
        res.writeHead(200, {
          'Content-Type': path.endsWith('.json') ? 'application/json' : map ? 'image/webp' : 'text/html; charset=utf-8',
          'Cache-Control': 'private, no-store',
          'X-Robots-Tag': 'noindex',
        });
        res.end(body);
      } catch (error) {
        next(error.code === 'ENOENT' ? undefined : error);
      }
    });
  }
  return {
    name: 'local-typing',
    apply: 'serve',
    configResolved(config) {
      config.server.fs.deny.push('**/local-typing/**','**/scripts/lib/typing-atlas.json');
    },
    configureServer: configure,
    configurePreviewServer: configure,
  };
}
