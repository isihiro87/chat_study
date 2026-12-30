import { readFileSync } from 'node:fs';
export const atlasGames = JSON.parse(
  readFileSync(new URL('./typing-atlas.json', import.meta.url), 'utf8')
);
export const atlasLinks = (maps) =>
  Object.entries(atlasGames)
    .filter(([, g]) => !!g.items[0].mapFile === maps)
    .map(([slug, g]) => [slug + '/', g.title]);
