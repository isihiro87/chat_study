// Local preview after build: node --import tsx scripts/preview-chat-gallery.mjs
import fs from 'node:fs';
import {chatLoaders,topicMetas} from '../src/data/generated/topic-registry.generated.ts';
import {chatFigures} from '../src/utils/chatFigures.ts';
import {plainLabel} from '../src/utils/ruby.ts';
import {weatherSources} from '../src/components/history-chat/ChatImageBlock.tsx';
const cards=new Map();
const topics=topicMetas.filter(t=>t.chatId);
for(const {chatId:id,name} of topics){
 const c=await chatLoaders[id]();
 const {figures,attached}=chatFigures(c);
 c.content.forEach((item,i)=>{
 const f=figures.get(i)??(item.type==='image'&&!attached.has(i)?item:null);
 if(!f?.src.startsWith('/images/chat/'))return;
 if(!cards.has(f.src))cards.set(f.src,{...f,links:[]});
 cards.get(f.src).links.push({id,name:plainLabel(name)});
 })
}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
let html='<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>教材図の一覧｜チャットでスタディ</title><style>body{background:#f6f6f1;color:#243849;font:15px/1.65 system-ui;margin:0 auto;padding:22px;max-width:1200px}header{color:#14776c;font-weight:700}h1{font-size:25px;margin:6px 0 16px}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:16px}article{background:white;border-radius:16px;padding:18px;box-shadow:0 1px 4px #1c334411}h2{font-size:17px;margin:10px 0}img{width:100%;height:230px;object-fit:contain}button{cursor:pointer;font:inherit;border:0;border-radius:20px;padding:6px 15px;margin:0 6px 14px 0;background:white;color:#165d56}button[aria-pressed=true]{background:#14695e;color:white}article button{width:100%;padding:0;cursor:zoom-in;margin:0}p{font-size:14px;color:#4d606a}a{font-weight:bold;color:#14776c;font-size:13px;display:block}dialog{max-width:94vw;border:0;border-radius:18px;width:950px;padding:14px}dialog img{height:70vh}dialog::backdrop{background:#122333bc}dialog button{float:right;background:#eee}small{color:#53716e}</style><header>チャットでスタディ　／　教材プレビュー</header><h1>教材図の一覧　'+cards.size+'点</h1><input type="search" aria-label="教材図を検索" placeholder="単元・キーワードで検索" style="padding:12px;width:min(100%,360px);font:inherit;border:1px solid #abb;border-radius:12px"> <output></output><nav>';
for(const label of ['すべて','中1理科','中2理科','中3理科','中1地理','中2地理','歴史','その他'])html+='<button aria-pressed="'+(label==='すべて')+'">'+label+'</button>';
html+='</nav><main>';
let n=0;
for(const [src,f] of cards){
 const labels=[...new Set(f.links.map(({id})=>id.startsWith('sci')?'中'+id[3]+'理科':id.startsWith('geo')?'中'+id[3]+'地理':/^(jomon-era|yayoi-era|kofun-era|tenpyo-culture|kamakura-society|three-capitals)$/.test(id)?'歴史':'その他'))].join(' ');
 const data='data:image/webp;base64,'+fs.readFileSync('public'+src).toString('base64');
 html+='<article data-tags="'+labels+'"><small>'+String(++n).padStart(2,'0')+'　'+labels+'</small><button aria-label="図を拡大"><img alt="'+esc(f.alt)+'" src="'+data+'"></button><h2>'+esc(f.alt)+'</h2><p>'+esc(f.caption||'')+(weatherSources[src]?'<br>出典　気象庁「日々の天気図」2024年'+weatherSources[src][1]+'（抜粋）':'')+'</p>'+f.links.map(({id,name})=>'<a href="http://127.0.0.1:4176/chat/'+id+'/" target="_blank">'+esc(name)+' を開く ↗</a>').join('')+'</article>';
}
html+='</main><dialog><button>閉じる ×</button><img><p></p></dialog><script>const d=document.querySelector("dialog");for(const b of document.querySelectorAll("article button"))b.onclick=()=>{d.querySelector("img").src=b.firstChild.src;d.querySelector("p").textContent=b.firstChild.alt;d.showModal()};d.onclick=()=>d.close();for(const b of document.querySelectorAll("nav button"))b.onclick=()=>{for(const c of document.querySelectorAll("nav button"))c.setAttribute("aria-pressed",c===b);filterCards()};const field=document.querySelector("input");function filterCards(){let count=0;const tag=document.querySelector("nav button[aria-pressed=true]").innerText;for(const a of document.querySelectorAll("article")){a.hidden=(tag!=="すべて"&&!a.dataset.tags.includes(tag))||!a.textContent.includes(field.value.trim());if(!a.hidden)count++}document.querySelector("output").textContent=count+"点"}field.oninput=filterCards;filterCards()</script></html>';
fs.mkdirSync('tmp',{recursive:true});
for(const dir of ['tmp','dist'].filter(dir=>fs.existsSync(dir)))fs.writeFileSync(dir+'/chat-gallery.html',html);
console.log(cards.size);
