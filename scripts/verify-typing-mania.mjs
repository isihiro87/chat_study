import { extraGames } from './lib/typing-extra.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { maniaGames } from './lib/typing-mania.mjs';
const root = (process.argv[2] || 'public')+'/typing/';
const read = name => fs.readFileSync(root+name,'utf8');
const window={};
vm.runInNewContext(read('romaji.js'), {window});
const top=read('top/index.html'), pages=read('pages.json');
let total=0;
const routes = {yamanote:30,meijo:28,'osaka-loop':19,'tokaido-shinkansen':17,'sanyo-shinkansen':19,'kyushu-shinkansen':12};
for(const [slug,{data,icon}] of Object.entries({...maniaGames,...extraGames})){
  const url='/typing/'+slug+'/';
  assert(top.includes('href="'+url+'"') && pages.includes(url), slug);
  assert(fs.existsSync(root+'atlas/'+icon+'.webp'));
  const html=read(slug+'/index.html');
  const {sets,items,mania}=JSON.parse(html.match(/id="drillData">([\s\S]*?)<\/script>/)[1]);
  assert.deepEqual(items,data.items);
  assert.deepEqual(sets,data.sets);
  assert.equal(new Set(sets.flatMap(s=>s.items)).size,items.length);
  for(const s of sets){
    assert.equal(s.items.length,new Set(s.items).size);
    assert(s.items.every(i=>items[i]));
    assert(s.full || (s.items.length>=10 && s.items.length<=20));
  }
  if (data.extra) {
    const ids=items.map((_,i)=>i);
    assert.deepEqual(sets.filter(s=>!s.full).flatMap(s=>s.items),ids,slug);
    if (sets.length>1) assert.deepEqual(sets.at(-1).items,ids,slug);
    assert.equal(new Set(items.map(x=>JSON.stringify([x.ask,x.art]))).size,items.length,slug);
    if (slug==='era-names') {
      for(const x of items) assert(!x.ask.includes(x.term),x.ask);
      for(const set of sets) for(const i of set.items) assert(!set.name.includes(items[i].term),set.name);
    }
    if(slug==='atomic-order') assert.equal(new Set(items.map(x=>x.ans)).size,118);
    if(slug==='pi-digits') assert.match(items.map(x=>x.ans).join(''),/^14159265358979323846[0-9]{980}$/);
  }
  if(routes[slug]){
    assert.equal(items.length,routes[slug]);
    const order=items.map((_,i)=>i);
    for(const id of ['forward','reverse']){
      const full=sets.find(s=>s.id===id);
      assert.deepEqual(full.items,order);
      const sections=sets.filter(s=>s.id.startsWith(id+'-'));
      if(sections.length)assert.deepEqual(sections.flatMap(s=>s.items),order);
      order.reverse();
      if(mania==='loop')order.unshift(order.pop());
    }
  }
  if(slug==='fish-kanji')assert(data.recallOnly && items.every(x=>[...x.ask].length===1));
  assert.equal(new Set(items.map(x=>x.id)).size,items.length);
  for(const item of items){
    if(item.art) assert(fs.existsSync(root+'atlas/'+item.art+'.webp'),item.art);
    if(data.mode!=='kana'){
      const units=window.TDS_ROMAJI.compileRaw(item.ans);
      assert.equal(units.map(u=>u.romans[0]).join(''),item.ans.toLowerCase());
      total++;
      continue;
    }
    const units=window.TDS_ROMAJI.compileKana(item.ans);
    assert.equal(units.map(u=>u.kana).join(''),item.ans);
    assert.match(units.map(u=>u.disp).join(''),/^[a-z-]+$/,item.id);
    total++;
  }
}
console.log(Object.keys({...maniaGames,...extraGames}).length+' games / '+total+' items');
