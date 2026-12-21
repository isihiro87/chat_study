// 自動生成: scripts/generate-typing-drills.mjs が study.js から切り出し（直接編集しない）
(function(){
/* @engine-start（単元ページの生成でも使う） */
const BASE = {
  'あ':['a'],'い':['i'],'う':['u','wu','whu'],'え':['e'],'お':['o'],
  'か':['ka','ca'],'き':['ki'],'く':['ku','cu','qu'],'け':['ke'],'こ':['ko','co'],
  'が':['ga'],'ぎ':['gi'],'ぐ':['gu'],'げ':['ge'],'ご':['go'],
  'さ':['sa'],'し':['shi','si','ci'],'す':['su'],'せ':['se'],'そ':['so'],
  'ざ':['za'],'じ':['ji','zi'],'ず':['zu'],'ぜ':['ze'],'ぞ':['zo'],
  'た':['ta'],'ち':['chi','ti','ci'],'つ':['tsu','tu'],'て':['te'],'と':['to'],
  'だ':['da'],'ぢ':['di','dzi'],'づ':['du','dzu'],'で':['de'],'ど':['do'],
  'な':['na'],'に':['ni'],'ぬ':['nu'],'ね':['ne'],'の':['no'],
  'は':['ha'],'ひ':['hi'],'ふ':['fu','hu'],'へ':['he'],'ほ':['ho'],
  'ば':['ba'],'び':['bi'],'ぶ':['bu'],'べ':['be'],'ぼ':['bo'],
  'ぱ':['pa'],'ぴ':['pi'],'ぷ':['pu'],'ぺ':['pe'],'ぽ':['po'],
  'ま':['ma'],'み':['mi'],'む':['mu'],'め':['me'],'も':['mo'],
  'や':['ya'],'ゆ':['yu'],'よ':['yo'],
  'ら':['ra'],'り':['ri'],'る':['ru'],'れ':['re'],'ろ':['ro'],
  'わ':['wa'],'を':['wo','o'],'ゔ':['vu'],
  'ぁ':['la','xa'],'ぃ':['li','xi','lyi','xyi'],'ぅ':['lu','xu'],'ぇ':['le','xe','lye','xye'],'ぉ':['lo','xo'],
  'ゃ':['lya','xya'],'ゅ':['lyu','xyu'],'ょ':['lyo','xyo'],'ゎ':['lwa','xwa'],
};
const YOUON_PREFIX = {
  'き':['ky'],'ぎ':['gy'],'し':['sh','sy'],'じ':['j','jy','zy'],'ち':['ch','ty','cy'],
  'ぢ':['dy'],'に':['ny'],'ひ':['hy'],'び':['by'],'ぴ':['py'],'み':['my'],'り':['ry'],
  'ふ':['fy'],'ゔ':['vy'],
};
const SMALLY = {'ゃ':'a','ゅ':'u','ょ':'o'};
const FOREIGN = {
  'ふぁ':['fa'],'ふぃ':['fi'],'ふぇ':['fe'],'ふぉ':['fo'],'ふゅ':['fyu'],
  'うぃ':['wi'],'うぇ':['we'],'うぉ':['who'],
  'ゔぁ':['va'],'ゔぃ':['vi'],'ゔぇ':['ve'],'ゔぉ':['vo'],
  'てぃ':['thi'],'てゅ':['thu'],'でぃ':['dhi'],'でゅ':['dhu'],
  'とぅ':['twu'],'どぅ':['dwu'],'ぐぁ':['gwa'],'くぁ':['qa','kwa'],
  'つぁ':['tsa'],'つぃ':['tsi'],'つぇ':['tse'],'つぉ':['tso'],
  'いぇ':['ye'],'じぇ':['je','zye'],'ちぇ':['che','tye'],'しぇ':['she','sye'],
};
const SMALL_SET = new Set(['ぁ','ぃ','ぅ','ぇ','ぉ','ゃ','ゅ','ょ','ゎ']);
const uniq = a => [...new Set(a)];

function mergeRomans(k1,k2){
  let out=[];
  const key=k1+k2;
  if(FOREIGN[key]) out.push(...FOREIGN[key]);
  if(SMALLY[k2] && YOUON_PREFIX[k1]) for(const p of YOUON_PREFIX[k1]) out.push(p+SMALLY[k2]);
  const a1=BASE[k1]||[], a2=BASE[k2]||[];
  for(const a of a1) for(const b of a2) out.push(a+b);
  return uniq(out);
}
const canMerge = (k1,k2) => SMALL_SET.has(k2) && !!BASE[k1];

function compileKana(s){
  const raw=[];
  for(let i=0;i<s.length;i++){
    const c=s[i], n=s[i+1];
    if(c==='ー'){ raw.push({kind:'cho'}); continue; }
    if(c==='っ'){ raw.push({kind:'sokuon'}); continue; }
    if(c==='ん'){ raw.push({kind:'n'}); continue; }
    if(n && canMerge(c,n)){ raw.push({kind:'kana',kana:c+n,romans:mergeRomans(c,n)}); i++; continue; }
    raw.push({kind:'kana',kana:c,romans:(BASE[c]||[c]).slice()});
  }
  const units=[];
  for(let i=0;i<raw.length;i++){
    const t=raw[i], next=raw[i+1];
    if(t.kind==='kana'){
      units.push({kana:t.kana,romans:t.romans.slice(),disp:t.romans[0]});
    } else if(t.kind==='cho'){
      units.push({kana:'ー',romans:['-'],disp:'-'});
    } else if(t.kind==='sokuon'){
      let romans=['ltu','xtu','ltsu','xtsu'], disp='tsu';
      if(next && next.kind==='kana'){
        const heads=uniq(next.romans.map(r=>r[0]).filter(h=>/[a-z]/.test(h)));
        const dbl=heads.filter(h=>!'aiueo'.includes(h));
        if(dbl.length){ romans=uniq([...dbl,...romans]); disp=dbl[0]; }
      }
      units.push({kana:'っ',romans,disp});
    } else if(t.kind==='n'){
      let romans=['nn','xn'], allowSingle=false;
      if(next && next.kind==='kana') allowSingle = next.romans.every(r=>!'aiueony'.includes(r[0]));
      else if(next && next.kind==='sokuon') allowSingle=true;
      if(allowSingle) romans=['nn','n','xn'];
      units.push({kana:'ん',romans,disp: allowSingle?'n':'nn'});
    }
  }
  return units;
}
function compileRaw(s){
  return [...s].map(ch => ({kana:'',romans:[ch.toLowerCase()],disp:ch}));
}
function compileAnswer(ans, mode){ return mode==='kana' ? compileKana(ans) : compileRaw(ans); }


window.TDS_ROMAJI={compileKana,compileRaw};
})();
