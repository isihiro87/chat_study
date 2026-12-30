import { localTyping } from './local-typing.mjs';
// Serve a completed build even while Vite is recreating dist.
import { cpSync, existsSync, mkdirSync, mkdtempSync } from 'node:fs';
import { preview } from 'vite';
for (const file of ['index.html','practice/paths.json','flashcards/history/bank.json','game/index.html','sitemap.xml']) {
  if (!existsSync('dist/'+file)) throw Error('Run npm run build first. Missing '+file);
}
mkdirSync('tmp',{recursive:true});
const outDir=mkdtempSync('tmp/preview-');
cpSync('dist',outDir,{recursive:true});
const server=await preview({configFile:false,plugins:[localTyping()],build:{outDir},preview:{host:'127.0.0.1',port:4187,strictPort:true}});
server.printUrls();
