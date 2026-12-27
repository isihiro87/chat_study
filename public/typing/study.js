"use strict";
/* =========================================================================
   ローマ字入力エンジン（全問の打鍵可能性を検証済み）
   ========================================================================= */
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

/* @engine-end */

// 1キー処理: {type:'progress'|'complete'|'carry'|'mistake', buf?}
function feed(units, idx, buf, key){
  key=key.toLowerCase();
  const u=units[idx];
  const t=buf+key;
  if(u.romans.some(r=>r.startsWith(t)&&r.length>t.length)) return {type:'progress',buf:t};
  if(u.romans.includes(t)) return {type:'complete'};
  if(buf && u.romans.includes(buf)) return {type:'carry'};
  return {type:'mistake'};
}

/* =========================================================================
   科目データ構築（歴史: 時代ごと ＋ おまかせ全時代）
   ========================================================================= */
const SUBJECTS_ALL_KEY = 'all-history', PEOPLE_KEY = 'people';
/* @people-start（単元ページの生成でも使う） */
// 答えが人名の問題か。問いの終わり方で拾い、人名でないものを除く
const PERSON_ASK=/(だれ|誰|人物は|将軍は|天皇は|上皇は|皇帝は|王は|女王は|僧は|武将は|武士は|家人は|画家は|作家は|歌人は|俳人は|仏師は|大名は|首相は|大統領は|学者は|者は|家は|人は|医師は|執権は|大臣は|軍人は|老中は)？?$/;
const NOT_PERSON=new Set(['豪族','東国','郡司','中央集権国家','惣領','琵琶法師','馬借','行商人','問','土倉','酒屋','町衆','ローマ教皇','マゼランの船隊','北条氏','譜代大名','外様大名','両替商','資本家','県令','満州国']);
function isPersonQuestion(q){ return PERSON_ASK.test(q[0]) && !NOT_PERSON.has(q[2]||q[1]); }
/* @people-end */
const SUBJECTS = Object.assign({}, window.HISTORY_SUBJECTS || {});
// おまかせ（全時代ミックス）
(function(){
  if(!window.HISTORY_SUBJECTS) return;
  const all=[];
  for(const id in window.HISTORY_SUBJECTS) all.push(...window.HISTORY_SUBJECTS[id].q);
  SUBJECTS[SUBJECTS_ALL_KEY] = {
    name:'おまかせ（全時代）', tag:'ALL HISTORY', color:'#ffd34d', big:'全', mode:'kana',
    hint:'', q:all, _all:true
  };
  SUBJECTS[PEOPLE_KEY] = { name:'歴史人物', tag:'PEOPLE', color:'#2f7df0', big:'人', mode:'kana', hint:'', q:all.filter(isPersonQuestion) };
})();

/* =========================================================================
   単元の階層（時代区分・学年）— 教材に合わせて編集できます
   ・ERA_META: 各時代を「時代区分(period)」と「学年(grade)」に対応づけ
   ・グループ全体（例：古代ぜんぶ）をまとめて出題範囲にできる
   ========================================================================= */
const ERA_META = {
  'history-basics':   {period:'古代', grade:'中1'},
  'ancient-world':    {period:'古代', grade:'中1'},
  'japanese-origins': {period:'古代', grade:'中1'},
  'ancient-state':    {period:'古代', grade:'中1'},
  'warrior-kamakura': {period:'中世', grade:'中1'},
  'medieval-world':   {period:'中世', grade:'中1'},
  'early-modern':     {period:'近世', grade:'中2'},
  'edo-establishment':{period:'近世', grade:'中2'},
  'modern-era':       {period:'近代', grade:'中2'},
  'bakumatsu':        {period:'近代', grade:'中2'},
  'meiji-early':      {period:'近代', grade:'中2'},
  'meiji-late':       {period:'近代', grade:'中2'},
  'ww1-japan':        {period:'近代', grade:'中3'},
  'taisho-democracy': {period:'近代', grade:'中3'},
  'showa-crisis':     {period:'近代', grade:'中3'},
  'ww2-japan':        {period:'近代', grade:'中3'},
  'postwar-japan':    {period:'現代', grade:'中3'},
  'cold-war-era':     {period:'現代', grade:'中3'},
  'modern-world':     {period:'現代', grade:'中3'},
};
const PERIOD_ORDER = ['古代','中世','近世','近代','現代'];
const GRADE_ORDER  = ['中1','中2','中3'];
const GROUP_COLOR = { '古代':'#c77d3a','中世':'#3a8fc7','近世':'#7d5fc7','近代':'#1aa861','現代':'#e5894d',
                      '中1':'#2f7df0','中2':'#1aa861','中3':'#e5484d' };
const GROUP_BIG   = { '古代':'古','中世':'中','近世':'近','近代':'代','現代':'今',
                      '中1':'1','中2':'2','中3':'3' };

// 年表タイムトラベルの駅。[始まりの年, 短い名前, 時代名, {単元ID:[節番号]（省略＝全部）}]
// 世界史の単元は年表の順に並べにくいので、ここには入れない（大正・昭和・戦後の単元に含まれるものは出る）
const STATIONS=[
  [57,  '弥生','弥生・古墳時代', {'japanese-origins':[1,2]}],
  [593, '飛鳥','飛鳥時代',       {'ancient-state':[5,6]}],
  [710, '奈良','奈良時代',       {'ancient-state':[0,3,7]}],
  [794, '平安','平安時代',       {'ancient-state':[1,2,4], 'warrior-kamakura':[0,4]}],
  [1185,'鎌倉','鎌倉時代',       {'warrior-kamakura':[1,2,3], 'medieval-world':[3,4]}],
  [1338,'室町','室町時代',       {'medieval-world':[0,1,2,5,6,7]}],
  [1573,'桃山','安土桃山時代',   {'early-modern':[2,3,4,5]}],
  [1603,'江戸','江戸時代',       {'edo-establishment':null}],
  [1853,'幕末','幕末',           {'bakumatsu':null}],
  [1868,'明治','明治時代',       {'meiji-early':null, 'meiji-late':null}],
  [1912,'大正','大正時代',       {'ww1-japan':null, 'taisho-democracy':null}],
  [1926,'昭和','昭和時代',       {'showa-crisis':null, 'ww2-japan':null}],
  [1945,'戦後','戦後',           {'postwar-japan':null, 'cold-war-era':null}],
  [1989,'平成','平成',           {'modern-world':null}],
  [2019,'令和','令和',           {}],   // ゴール
];
const GAME_KEY='nenpyo', GOAL_YEAR=2019;
document.getElementById('gameBtn').hidden=!localGame;
document.getElementById('gameHelp').hidden=!localGame;
const stationQuestions = localGame && window.HISTORY_SUBJECTS ? STATIONS.map(([,,,src])=>Object.entries(src).flatMap(([id,secs])=>{
  const s=window.HISTORY_SUBJECTS[id]; let pos=0;
  return s.sections.flatMap(([,n],i)=>{ const q=s.q.slice(pos, pos+=n); return !secs||secs.includes(i) ? q : []; });
}).filter(q=>q[1].length<=9)) : [];   // 長すぎる答えは、運の差になるので出さない
if(localGame) SUBJECTS[GAME_KEY]={ name:'年表タイムトラベル', tag:'NENPYO', color:'#f0a020', big:'年', mode:'kana', hint:'', _game:true, q:stationQuestions.flat() };
// 記録の見せかた：年表は「1603年」、ゴールしたら「令和 のこり9秒」（点数はゴールの年＋のこり秒数）
function scoreText(mode, score){
  if(mode!==GAME_KEY) return String(score);
  return score<GOAL_YEAR ? score+'年' : '令和 のこり'+(score-GOAL_YEAR)+'秒';
}

function eraIdsInOrder(){ return Object.keys(window.HISTORY_SUBJECTS||{}); }
// 現在の分け方(period/grade)で、グループ→配下の時代ID配列 を返す
function groupsFor(mode){
  const order = mode==='grade' ? GRADE_ORDER : PERIOD_ORDER;
  const key   = mode==='grade' ? 'grade' : 'period';
  const map={};
  for(const id of eraIdsInOrder()){
    const meta=ERA_META[id]; const g = meta ? meta[key] : 'その他';
    (map[g] || (map[g]=[])).push(id);
  }
  const known = order.filter(k=>map[k]&&map[k].length).map(k=>({name:k, ids:map[k]}));
  if(map['その他']) known.push({name:'その他', ids:map['その他']});
  return known;
}
/* ---------- にがて練習（記録の苦手問題から動的に出題） ---------- */
function dueItems(st){
  const today=todayStr();
  return Object.values(st.weak||{}).filter(w=>weakNet(w)<0 && (!w.dueDate || w.dueDate<=today))
    .sort((a,b)=>(a.dueDate||'').localeCompare(b.dueDate||'') || weakNet(a)-weakNet(b));
}
function buildWeakSubject(limit, dueOnly=false){
  if(typeof getStats!=='function') return null;
  const st=getStats();
  const weak=dueOnly ? dueItems(st) : Object.values(st.weak||{}).filter(w=>weakNet(w)<0).sort((a,b)=>weakNet(a)-weakNet(b)).slice(0, limit||20);
  if(!weak.length) return null;
  const q=weak.map(w=>[w.ask, currentReading.get(w.ans)||w.ans, w.term||w.ans]);
  SUBJECTS[WEAK_KEY]={ name:dueOnly?'今日の復習':'にがて練習', _due:dueOnly, tag:'WEAK DRILL', color:'#e5484d', big:'弱',
    mode:'kana', hint:'まちがえやすい問題を集中練習！', q, _weak:true };
  return SUBJECTS[WEAK_KEY];
}
// 苦手集中モードの「全部をもう一度」で戻る、元の単元（全問の出題対象）
let weakDrillOrigin=null;
function startWeakPractice(){
  if(!buildWeakSubject(20)) return;
  weakDrillOrigin = lastUnitId();
  startGame(WEAK_KEY);
}
// リザルトの「にがてを集中練習」：その回にまちがえた問題だけを出題
let lastSessionWeak=[];
function startSessionWeakPractice(){
  if(!lastSessionWeak.length) return;
  // 直前が通常プレイなら、その単元を復習後のもどり先として覚える
  if(S.subject && S.subject._game) weakDrillOrigin = lastUnitId();
  else if(!(S.subject && S.subject._weak)) weakDrillOrigin = cfg.subjectId;
  SUBJECTS[WEAK_KEY]={ name:'今回の復習', tag:'WEAK DRILL', color:'#e5484d', big:'弱',
    mode:'kana', hint:'', q:lastSessionWeak.map(w=>[w.ask, w.ans, w.term||w.ans]), _weak:true };
  // 復習を繰り返しても、最初に出題した問題と順番を残す。
  const original=S.original || {id:cfg.subjectId, subject:S.subject, test:S.forceTest, deck:S.deck};
  startGame(WEAK_KEY, {now:true, original});
}

/* =========================================================================
   ゲーム状態・定数
   ========================================================================= */
const cfg = { count:10, flow:'auto', sound:true, keyboard:false, subjectId:null };
const S = {
  running:false, subject:null, forceTest:false, flow:'auto', hide:false, deck:[], deckPos:0, testTotal:0,
  score:0, combo:0, maxCombo:0, cleared:0, correct:0, wrong:0, hiddenClear:0,
  cur:null, review:new Map(), clearedItems:[], keyMisses:{},
  startAt:0, revealTimeout:null,
};
const $ = id => document.getElementById(id);
const screens = { title:$('title'), play:$('play'), result:$('result'), records:$('records') };
function show(name){
  if(document.activeElement) document.activeElement.blur();   // 前の画面のボタンに Enter が効かないように
  for(const k in screens) screens[k].classList.toggle('active', k===name);
  window.scrollTo(0,0);
}

/* ---------- 設定（スタート確認の「設定を変える」だけに置く） ---------- */
function bindChips(rowId, cb){
  $(rowId).querySelectorAll('.chip').forEach(c=>c.addEventListener('click', e=>{
    cb(c); saveCfg(); applyCfgToUI();
    if(e.detail) c.blur();   // マウスで選んだあとは、Enter ですぐ始められるように
  }));
}
const chooseCount = addCountShortcut($('backBtn'));
const syncCounts = setupTypingCounts($('countRow'));
bindChips('countRow', c=>{ cfg.count=+c.dataset.count; if(S.forceTest){ cfg.flow='test'; S.forceTest=false; } });
bindChips('flowRow', c=>{ cfg.flow=c.dataset.flow; S.forceTest=false; });
bindChips('kbRow', c=>{ cfg.keyboard = c.dataset.kb==='1'; });

const ALLQ=99999;   // 「全問」を表す問題数
function saveCfg(){ LS.set(CFG_KEY, {count:cfg.count, flow:cfg.flow, sound:cfg.sound, keyboard:cfg.keyboard}); }
function loadCfg(){
  const c=LS.get(CFG_KEY, {})||{};
  if(c.count===ALLQ || typingCounts.includes(c.count)) cfg.count=c.count;
  cfg.flow = (c.flow==='test' || (!c.flow && c.hide)) ? 'test' : 'auto';   // 旧「テストモード」は引きつぐ
  if(typeof c.sound==='boolean') cfg.sound=c.sound;
  if(typeof c.keyboard==='boolean') cfg.keyboard=c.keyboard;
}
function setChipPressed(rowId, attr, val){
  $(rowId).querySelectorAll('.chip').forEach(x=> x.setAttribute('aria-pressed', String(x.dataset[attr]===String(val))));
}
function applyCfgToUI(){
  setChipPressed('flowRow','flow', S.forceTest?'test':cfg.flow);
  setChipPressed('kbRow','kb', cfg.keyboard?'1':'0');
  updateSoundBtn();
  applyKbGuide();
  updateReadyText();
}

/* ---------- 効果音（WebAudio・軽量シンセ） ---------- */
let actx=null;
function audioCtx(){
  if(actx) return actx;
  try{ actx=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ actx=null; }
  return actx;
}
// 音の準備が終わるまで待つ（起動中に鳴らすと、出だしが欠けて違う音に聞こえる）。0.3秒で見切る
function audioReady(){
  const ac=cfg.sound ? audioCtx() : null;
  if(!ac || ac.state==='running') return Promise.resolve();
  return Promise.race([ac.resume().catch(()=>{}), new Promise(r=>setTimeout(r, 300))]);
}
// 最初の操作で起こしておき、スタートを押したときには準備ができているようにする
for(const ev of ['pointerdown','keydown']) window.addEventListener(ev, ()=>{ audioReady(); }, {once:true, capture:true});
function beep(freq, dur, type, vol, delay){
  if(!cfg.sound) return;
  const ac=audioCtx(); if(!ac) return;
  if(ac.state==='suspended') ac.resume();
  const t=ac.currentTime+0.015+(delay||0);   // 少し先に予約して、音の立ち上がりが欠けないようにする
  const o=ac.createOscillator(), g=ac.createGain();
  o.type=type||'square'; o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol||0.06, t+0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t+(dur||0.08));
  o.connect(g); g.connect(ac.destination);
  o.start(t); o.stop(t+(dur||0.08)+0.03);
}
const SFX = {
  key()   { beep(880, 0.035, 'square', 0.035); },
  clear() { beep(660,0.08,'triangle',0.08); beep(990,0.10,'triangle',0.08,0.05); },
  bonus() { beep(880,0.07,'triangle',0.09); beep(1320,0.10,'triangle',0.09,0.06); beep(1760,0.12,'triangle',0.08,0.12); },
  combo() { beep(1175,0.09,'triangle',0.07); },
  miss()  { beep(150,0.13,'sawtooth',0.05); },
  count() { beep(523,0.12,'sine',0.10); },
  go()    { beep(1047,0.28,'sine',0.12); },
  timeup(){ beep(392,0.18,'sawtooth',0.09); beep(294,0.30,'sawtooth',0.09,0.16); },
};
function updateSoundBtn(){
  // トップ・スタート確認・プレイ中の3か所にある音ボタンを同じ表示にそろえる（アイコンだけ。読み上げは aria-label="音"＋aria-pressed）
  for(const b of document.querySelectorAll('[data-sound-toggle]')){
    b.setAttribute('aria-pressed', String(!!cfg.sound));
    b.textContent = cfg.sound ? '🔊' : '🔇';
  }
}
function toggleSound(){ cfg.sound=!cfg.sound; saveCfg(); updateSoundBtn(); if(cfg.sound) SFX.go(); }

/* ---------- 運指ガイド（オンスクリーンキーボード／タッチタイピング） ---------- */
const KB_ROWS=[
  ['q','w','e','r','t','y','u','i','o','p'],
  ['a','s','d','f','g','h','j','k','l'],
  ['z','x','c','v','b','n','m'],
];
const KEY_FINGER={ q:0,a:0,z:0, w:1,s:1,x:1, e:2,d:2,c:2, r:3,f:3,v:3,t:3,g:3,b:3,
  y:4,h:4,n:4,u:4,j:4,m:4, i:5,k:5, o:6,l:6, p:7 };
const FINGER_NAME=['左手 こ指','左手 くすり指','左手 中指','左手 ひとさし指','右手 ひとさし指','右手 中指','右手 くすり指','右手 こ指'];
const HOME_KEYS=new Set(['a','s','d','f','j','k','l']);
const keyEls={};
function buildKeyboard(){
  const g=$('kbGuide'); if(!g) return;
  g.innerHTML='';
  for(const row of KB_ROWS){
    const r=document.createElement('div'); r.className='krow';
    for(const k of row){
      const el=document.createElement('div');
      el.className='key f'+KEY_FINGER[k]+(HOME_KEYS.has(k)?' home':'');
      el.textContent=k; keyEls[k]=el; r.appendChild(el);
    }
    g.appendChild(r);
  }
  const fh=document.createElement('div'); fh.className='fingerhint'; fh.id='fingerHint'; g.appendChild(fh);
}
function highlightKey(ch){
  for(const k in keyEls) keyEls[k].classList.remove('next');
  const fh=$('fingerHint');
  if(ch && keyEls[ch]){
    keyEls[ch].classList.add('next');
    if(fh) fh.innerHTML = `つぎは <b>${ch.toUpperCase()}</b>（${FINGER_NAME[KEY_FINGER[ch]]}）`;
  } else if(fh){ fh.textContent=''; }
}
function nextExpectedKey(){
  const c=S.cur; if(!c || c.idx>=c.units.length) return '';
  const u=c.units[c.idx];
  const cand=u.romans.find(r=>r.startsWith(c.buf)) || u.disp;
  return (cand[c.buf.length]||'').toLowerCase();
}
function applyKbGuide(){
  $('kbGuide').style.display = cfg.keyboard ? '' : 'none';
}

/* ---------- 単元の進みぐあい ---------- */
// 読みの訂正後も既存のクリア・苦手記録と同じキーを使う。
const previousReadings = new Map([
  ['てつせいのうぐ','てっせいのうぐ'],
  ['ねんぎょうじ','としぎょうじ'],
  ['ひらつからいちょう','ひらつからいてう'],
  ['きたさとしばさぶろう','きたざとしばさぶろう'],
]);
const currentReading = new Map([...previousReadings].map(([now,old])=>[old,now]));
const qKey = q => q[0]+'\u0001'+(previousReadings.get(q[1]) || q[1]);
const _eraKeyCache={};
function eraKeys(id){
  if(_eraKeyCache[id]) return _eraKeyCache[id];
  const s=window.HISTORY_SUBJECTS[id];
  return (_eraKeyCache[id] = s ? s.q.map(qKey) : []);
}
const ERA_IDS = ()=>Object.keys(window.HISTORY_SUBJECTS||{});
function eraProgress(id, st){
  const keys=eraKeys(id), total=keys.length, ck=(st&&st.clearedKeys)||{};
  let done=0; for(const k of keys) if(ck[k]) done++;
  return { done, total, pct: total?Math.round(done/total*100):0, cleared: total>0 && done>=total };
}
/* ---------- 宝物と★ ----------
   答えを見ずにできた用語がふえると★がつく。1つめで宝物が手に入る。
   1つめは10問（＝1回ぶん）までに必ず届くようにして、最初の1回でごほうびが出る */
const TREASURES={
  'history-basics':['scroll','年表の巻物'], 'ancient-world':['pyramid','ピラミッド'], 'japanese-origins':['dogu','土偶'],
  'ancient-state':['pagoda','五重塔'], 'warrior-kamakura':['kabuto','武士のかぶと'], 'medieval-world':['kinkaku','金閣'],
  'early-modern':['castle','お城'], 'edo-establishment':['chochin','江戸のちょうちん'], 'modern-era':['steam','蒸気機関'],
  'bakumatsu':['kurofune','黒船'], 'meiji-early':['gaslamp','ガス灯'], 'meiji-late':['train','蒸気機関車'],
  'ww1-japan':['plane','飛行機'], 'taisho-democracy':['gramophone','蓄音機'], 'showa-crisis':['radio','ラジオ'],
  'ww2-japan':['crane','折り鶴'], 'postwar-japan':['book','憲法の本'], 'cold-war-era':['tower','東京タワー'], 'modern-world':['phone','携帯電話'],
};
function starGoals(total){ return [Math.min(10, Math.ceil(total/3)), Math.ceil(total*2/3), total]; }
function starInfo(id, st){
  const {done,total}=eraProgress(id, st), goals=starGoals(total), stars=goals.filter(g=>done>=g).length;
  return {id, done, total, stars, next: stars<3 ? goals[stars] : total};
}
function starMap(st){ const m={}; for(const id in TREASURES) m[id]=starInfo(id, st); return m; }
const starsHtml = n => `<span class="stars" role="img" aria-label="★${n}つ"><b>${'★'.repeat(n)}</b>${'★'.repeat(3-n)}</span>`;
// 5列×4行の宝物画像。単元の並び替えに依存しないよう絵の名前で位置を指定する。
const TREASURE_SPRITES = 'scroll pyramid dogu pagoda kabuto kinkaku castle chochin steam kurofune gaslamp train gramophone radio plane crane book tower phone'.split(' ');
function treasureImg({id, stars}){
  const [key,name]=TREASURES[id];
  if(stars<2) return '<img class="tr'+(stars?'':' locked')+'" src="art/'+key+'.webp" alt="'+(stars?name:'未獲得')+'" width="60" height="60">';
  const index=TREASURE_SPRITES.indexOf(key);
  const label=(stars===2?'銀の':'金の')+name;
  const pos=(index%5)*25+'% '+Math.floor(index/5)*100/3+'%';
  return '<span role="img" aria-label="'+label+'" title="'+label+'" class="tr tier-'+stars+'" style="background-position:'+pos+'"></span>';
}
// 結果画面：新しい★があればそれを、なければ次の★にいちばん近い時代を見せる
function renderTreasure(before, after){
  const box=$('treasureBox'), moved=Object.values(after).filter(a=>a.done>before[a.id].done);
  box.style.display = moved.length ? '' : 'none';
  if(!moved.length) return false;
  const gain=a=>a.stars-before[a.id].stars, left=a=>a.next-a.done;
  moved.sort((a,b)=>gain(b)-gain(a) || left(a)-left(b));
  const a=moved[0], isNew=gain(a)>0, name=TREASURES[a.id][1], others=moved.slice(1).filter(x=>gain(x)>0).length;
  const t1 = !isNew ? SUBJECTS[a.id].name : a.stars===3 ? `全問クリア！「金の${name}」を手に入れた！` : a.stars===2 ? `「銀の${name}」に進化した！` : `「${name}」を手に入れた！`;
  // 次の★が遠いときも近い目標が見えるように、遊んでいる単元の残りを先に出す
  const m=/^part:([^:]+):(\d+)$/.exec(cfg.subjectId), part=m && m[1]===a.id && eraParts(a.id)[+m[2]];
  const ck=getStats().clearedKeys||{}, rest=part ? S.subject.q.filter(q=>!ck[qKey(q)]).length : 0;
  const star=`つぎの★まで ${left(a)}問`;
  const t2 = a.stars===3 ? 'この時代はカンペキ！' : rest ? `あと${rest}問で「${part.title}」クリア！（${star}）`
    : part ? `「${part.title}」をクリア！（${star}）` : `あと${left(a)}問で、つぎの★`;
  box.className='panel treasure'+(isNew?' is-new':'')+(a.stars===2?' silver':'');
  box.innerHTML=treasureImg(a)+`<div class="tx"><div class="t1">${esc(t1)}</div>${starsHtml(a.stars)}
    <span class="st-bar"><span class="st-fill" style="width:${before[a.id].done/a.total*100}%"></span></span>
    <div class="t2">${esc(t2+(others?`（ほかにも★が${others}つ）`:''))}</div></div>`;
  setTimeout(()=>{ const f=box.querySelector('.st-fill'); if(f) f.style.width=a.done/a.total*100+'%'; }, 120);
  return isNew;
}
function tierForCount(count){ return count>=ALLQ?'all':(count===10?'10':null); }
// 時代を開いたときの最初の範囲。全範囲はその時代を全部クリアしてから
function defaultRangeOf(eraId, st=getStats()){
  const parts=eraParts(eraId);
  if(!parts.length || eraProgress(eraId, st).cleared) return eraId;
  const next=parts.find(p=>!partCleared(eraId, p, st));
  return next ? partKeyOf(eraId, next.idx) : eraId;
}
const allRangeLocked=(eraId, st=getStats())=>eraParts(eraId).length>0 && !eraProgress(eraId, st).cleared;
function partCleared(eraId, part, st){
  const ck=(st&&st.clearedKeys)||{}, keys=eraKeys(eraId);
  for(let i=part.from;i<part.to;i++){ if(!ck[keys[i]]) return false; }
  return true;
}

/* ---------- パート分割（内容＝セクション単位。最初以外は10〜30問が原則） ---------- */
const PART_MIN = 10, PART_MAX = 30, PART_TOL = 3;   // 下限/上限/許容誤差（数問）
const CIRCLED = ['①','②','③','④','⑤','⑥','⑦','⑧','⑨','⑩','⑪','⑫','⑬','⑭'];
function circled(i){ return CIRCLED[i] || ('('+(i+1)+')'); }
function partKeyOf(eraId, idx){ return 'part:'+eraId+':'+idx; }
function eraParts(eraId){
  const s=window.HISTORY_SUBJECTS[eraId]; if(!s) return [];
  const secs=s.sections;
  if(!secs || !secs.length){
    // セクション情報が無い時のフォールバック（均等割り）
    const n=s.q.length; if(n<=PART_MAX) return [];
    const count=Math.ceil(n/PART_MAX), base=Math.floor(n/count), rem=n%count;
    const out=[]; let a=0;
    for(let i=0;i<count;i++){ const sz=base+(i<rem?1:0); out.push({idx:i, from:a, to:a+sz, title:'パート'+(i+1)}); a+=sz; }
    return out;
  }
  // セクションを範囲に展開
  let pos=0; const S=secs.map(arr=>{ const r={name:arr[0], from:pos, to:pos+arr[1], cnt:arr[1]}; pos+=arr[1]; return r; });
  // 小さいセクションだけ後続と結合し、各かたまりを10〜30問に寄せる（内容の区切りは保つ）
  const groups=[]; let i=0;
  while(i<S.length){
    const g=[S[i]]; let cnt=S[i].cnt; i++;
    while(cnt<PART_MIN && i<S.length && cnt+S[i].cnt<=PART_MAX+PART_TOL){ g.push(S[i]); cnt+=S[i].cnt; i++; }
    groups.push(g);
  }
  // 末尾が小さすぎる場合は直前に寄せる（先頭は小さくてもよい）
  const sum=g=>g.reduce((n,x)=>n+x.cnt,0);
  if(groups.length>=2){
    const last=groups[groups.length-1], prev=groups[groups.length-2];
    if(sum(last)<PART_MIN && sum(prev)+sum(last)<=PART_MAX+PART_TOL){ prev.push.apply(prev,last); groups.pop(); }
  }
  if(groups.length<=1) return [];   // 1かたまり＝分割不要（時代まるごと）
  return groups.map((g,idx)=>({
    idx, from:g[0].from, to:g[g.length-1].to, count:sum(g),
    title: g.length===1 ? g[0].name : (g[0].name+'〜'+g[g.length-1].name)
  }));
}
function buildPartSubject(eraId, part){
  const s=window.HISTORY_SUBJECTS[eraId];
  const key=partKeyOf(eraId, part.idx);
  SUBJECTS[key]={ name:s.name+' '+circled(part.idx)+'：'+part.title,
    tag:s.tag+' '+(part.idx+1), color:s.color, big:s.big, mode:'kana',
    hint:esc(part.title)+'を集中練習！', q:s.q.slice(part.from, part.to), _part:true };
  return key;
}
function clearSelection(){
  $('quickStartBtn').hidden=true;
  $('subjectGrid').querySelectorAll('[aria-pressed="true"]').forEach(b=>b.setAttribute('aria-pressed','false'));
}
function chooseUnit(id,button){
  if(window.typingStudyOnly) return startGame(id);
  // 選んである単元をもう一度押したら、そのままスタート画面へ
  if(button.getAttribute('aria-pressed')==='true') return startGame(id);
  clearSelection();
  const selected=resolveSubject(id), bar=$('quickStartBtn');
  button.setAttribute('aria-pressed','true');
  $('quickStartMain').textContent=selected.name;
  $('quickStartSub').textContent='歴史 ・ '+Math.min(cfg.count,selected.q.length)+'問';
  bar.hidden=false;
  bar.onclick=()=>startGame(id);
  if(button.getBoundingClientRect().bottom>bar.getBoundingClientRect().top-12) button.scrollIntoView({block:'center'});
  if(button.matches(':focus-visible')) bar.focus({preventScroll:true});
}

/* ---------- 単元IDの解決と「つぎの単元」 ---------- */
// 'part:時代ID:番号' は必要になったときに作る
function resolveSubject(id){
  if(!id) return null;
  if(Object.prototype.hasOwnProperty.call(SUBJECTS, id)) return SUBJECTS[id];
  const m=/^part:([^:]+):(\d+)$/.exec(id);
  if(m && Object.prototype.hasOwnProperty.call(window.HISTORY_SUBJECTS, m[1])){
    const part=eraParts(m[1])[+m[2]];
    if(part) return SUBJECTS[buildPartSubject(m[1], part)];
  }
  return null;
}
function unitDone(id, st){
  const s=resolveSubject(id), ck=st.clearedKeys||{};
  return !!s && s.q.every(q=>ck[qKey(q)]);
}
function unitSequence(){
  const out=[];
  for(const id of ERA_IDS()){
    const parts=eraParts(id);
    if(parts.length) parts.forEach(p=>out.push(partKeyOf(id, p.idx))); else out.push(id);
  }
  return out;
}
// まだ残りがあれば同じ単元、終わっていれば次の単元
function nextUnitId(cur, st){
  const s=resolveSubject(cur);
  if(s && !s._weak && !s._all && !s._mix && !unitDone(cur, st)) return cur;
  const seq=unitSequence();
  let i=seq.indexOf(cur);
  if(i<0 && s) seq.forEach((id,n)=>{ if(id.startsWith('part:'+cur+':')) i=n; });   // 時代まるごと→その最後のパート
  for(let k=1;k<=seq.length;k++){ const id=seq[(i+k)%seq.length]; if(!unitDone(id, st)) return id; }
  return seq[0];
}
function eraOfUnit(id){ const m=/^part:([^:]+):/.exec(id||''); return m ? m[1] : id; }
function lastUnitId(){
  const h=LS.get(HIST_KEY, []).find(e=>{ const s=resolveSubject(e.subjectId); return s && !s._weak && !s._game && !s._all && !s._mix; });
  return h ? h.subjectId : null;
}

/* ---------- トップ：すぐはじめる・時代タブ・単元 ---------- */
let curPeriod=null;
function buildSubjectGrid(){
  if(!window.HISTORY_SUBJECTS) return;   // データ未読込時はエラー表示を残す
  const st=getStats(), last=lastUnitId(), quick=nextUnitId(last, st);
  const due=dueItems(st);
  $('dueBtn').hidden=!due.length;
  $('dueBtn').textContent='今日の復習 ・ '+due.length+'問';
  $('dueBtn').onclick=()=>{
    if(!buildWeakSubject(null,true)){ buildSubjectGrid(); return; }
    weakDrillOrigin=lastUnitId();
    startGame(WEAK_KEY);
  };
  const best=((st.byEra||{})[GAME_KEY]||{}).bestScore||0;
  if(localGame) $('gameSub').textContent = best ? `自己ベスト ${scoreText(GAME_KEY, best)}` : '弥生時代から出発！ 60秒で何年まで進める？';

  const all=Object.values(starMap(st));
  $('haul').textContent=`宝物 ${all.filter(a=>a.stars).length}/${all.length}　★ ${all.reduce((n,a)=>n+a.stars,0)}/${all.length*3}`;

  const groups=groupsFor('period');
  if(!curPeriod){ const m=ERA_META[eraOfUnit(quick)]; curPeriod = m ? m.period : groups[0].name; }
  const tabs=$('periodTabs'); tabs.innerHTML='';
  for(const g of groups){
    const b=document.createElement('button');
    b.type='button'; b.className='ptab'; b.textContent=g.name;
    b.setAttribute('aria-pressed', String(g.name===curPeriod));
    b.addEventListener('click', ()=>{
      curPeriod=g.name;
      tabs.querySelectorAll('.ptab').forEach(x=>x.setAttribute('aria-pressed', String(x===b)));
      renderPeriod(g, getStats());
    });
    tabs.appendChild(b);
  }
  renderPeriod(groups.find(g=>g.name===curPeriod)||groups[0], st);

  const extra=$('extraRow'); extra.innerHTML='';
  const weakCount=Object.values(st.weak||{}).filter(w=>weakNet(w)<0).length;
  const add=(label, fn)=>{ const b=document.createElement('button'); b.type='button'; b.className='btn'; b.textContent=label; b.addEventListener('click', fn); extra.appendChild(b); };
  if(weakCount) add(`にがてを復習（${weakCount}問）`, startWeakPractice);
}
const MIX_KEY='cleared-mix';
// 全部の時代のカードを描いて、えらんだタブ以外はかくす。
// 最初のHTMLに全単元へのリンクがそろうので、タブを押さない検索エンジンも各単元ページをたどれる。
function previousTimings(st){
  const timings={};
  for(const entry of LS.get(HIST_KEY,[])){
    if(!entry.subjectId || !entry.date || timings[entry.subjectId]) continue;
    timings[entry.subjectId]=reviewTiming.record(null,entry.recalled,entry.cleared,entry.date);
  }
  for(const [id,era] of Object.entries(st.byEra||{})) if(era.timing) timings[id]=era.timing;
  return timings;
}
function renderPeriod(g, st){
  clearSelection();
  const root=$('subjectGrid'); root.innerHTML='';
  const timings=previousTimings(st);
  const recommended=nextUnitId(lastUnitId(),st);
  for(const group of groupsFor('period')){
    const box=document.createElement('div');
    box.className='period-group'; box.hidden=group.name!==g.name;
    root.appendChild(box);
    for(const id of group.ids) renderEra(box, id, st, recommended, timings);
  }
  reviewTiming.guide(root);
}
// 時代カードのリンク先（/typing/単元/）。Ctrl や中ボタンで押したときは、ふつうのリンクとして別タブで開く
let _unitSlugs=null;
function unitHref(id){
  _unitSlugs ||= new Map(JSON.parse(document.getElementById('unitRoutes')?.textContent||'[]'));
  const slug=_unitSlugs.get(id);
  return slug ? '/typing/'+slug+'/' : '#';
}
const newTabClick=e=>e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0;
// 1つの時代。小さい時代はすぐ開始、大きい時代は中の単元を開く
function renderEra(root, id, st, recommended, timings){
  const s=SUBJECTS[id], parts=eraParts(id), pr=eraProgress(id, st), info=starInfo(id, st);
  // カードは本物のリンク（検索エンジンが単元ページをたどれるように）。ふつうに押したときはこれまでどおりその場で選ぶ
  const card=document.createElement('a');
  card.href=unitHref(id); card.setAttribute('role','button');
  card.className='era'+(pr.cleared?' is-clear':'');
  card.addEventListener('keydown', e=>{ if(e.key===' '){ e.preventDefault(); card.click(); } });
  card.innerHTML=treasureImg(info)+`<span class="era-tx"><span class="st-name">${esc(s.name)}${parts.length?'<span class="ex-caret" aria-hidden="true">▾</span>':''}</span>`
    + `<span class="st-bar"><span class="st-fill" style="width:${pr.pct}%"></span></span>`
    + `<span class="era-foot">${starsHtml(info.stars)}<span class="st-lv">${pr.cleared?'全問クリア':(pr.done+' / '+pr.total+'問')}</span></span></span>`;
  const first=reviewTiming.earliest([timings[id], ...parts.map(p=>timings[partKeyOf(id,p.idx)])]);
  if(!first && id===eraOfUnit(recommended) && !pr.cleared) card.classList.add('suggested');
  reviewTiming.mark(card,first,card.querySelector('.era-tx'));
  root.appendChild(card);
  if(!parts.length){ card.addEventListener('click', e=>{ if(newTabClick(e)) return; e.preventDefault(); chooseUnit(id,card); }); return; }

  const panel=document.createElement('div'); panel.className='parts-panel'; panel.hidden=true;
  for(const part of parts){
    const b=document.createElement('button'); b.type='button'; b.className='part';
    b.innerHTML=`<span>${esc(part.title)}</span><span class="st-lv">${partCleared(id, part, st)?'✓ ':''}${part.count||(part.to-part.from)}問</span>`;
    if(!timings[partKeyOf(id,part.idx)] && partKeyOf(id,part.idx)===recommended && !pr.cleared) b.classList.add('suggested');
    b.addEventListener('click', ()=>chooseUnit(buildPartSubject(id,part),b));
    reviewTiming.mark(b,timings[partKeyOf(id,part.idx)],b.firstElementChild);
    panel.appendChild(b);
  }
  const all=document.createElement('button'); all.type='button'; all.className='part part-all';
  if(pr.cleared){
    all.innerHTML=`<span>${esc(s.name)}の全部から</span><span class="st-lv">${s.q.length}問</span>`;
    all.addEventListener('click', ()=>chooseUnit(id,all));
  }else{
    // 全範囲は、この時代のパートを全部クリアしてから
    all.disabled=true; all.classList.add('is-locked');
    all.innerHTML=`<span>🔒 ${esc(s.name)}の全部から</span><span class="st-lv">パートを全部クリアで解放</span>`;
  }
  if(pr.cleared) reviewTiming.mark(all,timings[id],all.firstElementChild);
  panel.appendChild(all);
  card.setAttribute('aria-expanded','false');
  card.addEventListener('click', e=>{
    if(newTabClick(e)) return;
    e.preventDefault();
    clearSelection();
    const open=panel.hidden;
    $('subjectGrid').querySelectorAll('.parts-panel').forEach(p=>{ p.hidden=true; });
    $('subjectGrid').querySelectorAll('.era[aria-expanded]').forEach(c=>c.setAttribute('aria-expanded','false'));
    panel.hidden=!open; card.setAttribute('aria-expanded', String(open));
  });
  root.appendChild(panel);
}

/* =========================================================================
   ゲーム開始フロー
   ========================================================================= */
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; }

// opt.test=ランキング用（答えをかくして10問） / opt.now=確認画面をとばす
function startGame(subjectId, opt){
  const s=resolveSubject(subjectId); if(!s || (subjectId===GAME_KEY && !localGame)) return;
  cfg.subjectId=subjectId;
  S.original=opt?.original || null;
  S.subject=s; S.forceTest=!!(opt&&opt.test);
  $('plName').textContent=s.name;
  setStudyRoute(subjectId);
  show('play');
  openStartOverlay();
  if(opt&&opt.now) beginPlay(false, opt.deck);
}
function currentFlow(){
  if(S.subject && S.subject._game) return GAME_KEY;
  return (S.forceTest || cfg.flow==='test' || (S.subject&&S.subject._weak)) ? 'test' : 'auto';
}
function playCount(){ return Math.min(S.forceTest?10:cfg.count, S.subject.q.length); }

/* ---------- スタート確認 ---------- */
function openStartOverlay(){
  S.running=false; clearPlayTimers();
  $('countdownOverlay').style.display='none';
  $('play').classList.add('ready');
  updatePartSelect();
  $('startOverlay').style.display='flex';
  $('overlaySettings').open=false;
  applyCfgToUI();
}
function updateReadyText(){
  if(!S.subject) return;
  const flow=currentFlow(), n=playCount(), game=flow===GAME_KEY;
  $('readyName').textContent = S.subject._part ? SUBJECTS[eraOfUnit(cfg.subjectId)].name : S.subject.name;
  $('readyFlow').innerHTML =
    game          ? '西暦57年、弥生時代から出発。60秒で何年まで行ける？<br><b>答えを見ずに打てたら、1問でつぎの時代へ！</b><br>正しいキーを3秒間打てないと答えが出るよ。スペースキーでも表示できます。見て打つと半分だけ進む。' :
    n+'問';
  if(S.subject.mixNames){const label=document.createElement('div');label.className='mix-label';label.textContent=S.subject.mixNames;$('readyFlow').append(label);}
  syncCounts(S.subject.q.length, S.forceTest ? 10 : cfg.count);
  if(game) $('countRow').hidden=true;
  $('flowRow').hidden=game || !!S.subject._weak;
}

/* ---------- キー入力（物理キー e.code なので、日本語入力のオン/オフに関係なく打てる） ---------- */
const CODE_CHAR={KeyA:'a',KeyB:'b',KeyC:'c',KeyD:'d',KeyE:'e',KeyF:'f',KeyG:'g',KeyH:'h',KeyI:'i',KeyJ:'j',KeyK:'k',KeyL:'l',KeyM:'m',KeyN:'n',KeyO:'o',KeyP:'p',KeyQ:'q',KeyR:'r',KeyS:'s',KeyT:'t',KeyU:'u',KeyV:'v',KeyW:'w',KeyX:'x',KeyY:'y',KeyZ:'z',Minus:'-',Digit0:'0',Digit1:'1',Digit2:'2',Digit3:'3',Digit4:'4',Digit5:'5',Digit6:'6',Digit7:'7',Digit8:'8',Digit9:'9'};
function physKey(e){ if(e.ctrlKey||e.metaKey||e.altKey) return ''; return CODE_CHAR[e.code]||''; }
window.addEventListener('keydown', e=>{
  if(window.typingStudyOnly || document.querySelector('.modal.show') || $('gameMenu')?.getClientRects().length) return;
  if(S.running){
    if(e.target.closest?.('#siteHeader') && (e.key==='Enter'||e.code==='Space')) return;
    if(e.target.closest?.('button') && e.key==='Enter') return;
    if($('pauseDialog').open && e.key!=='Escape') return;
    if(e.key==='Escape'){ e.preventDefault(); if(!e.repeat) restartUnit(); return; }
    if(e.code==='Space' || e.key===' '){ e.preventDefault(); if(!e.repeat) revealAnswer(); return; }
    const ch=physKey(e);
    if(!ch) return;
    e.preventDefault();
    if(!e.repeat && S.cur){ S.session.observe(e); handleChar(ch); }
    return;
  }
  const go = e.key==='Enter' || e.code==='Space' || e.code==='Enter' || e.code==='NumpadEnter';
  const onControl = e.target && e.target.closest && e.target.closest('button,a,summary,select,input,textarea,#guide');
  if(screens.play.classList.contains('active')){
    if(e.key==='Escape' && !e.repeat){ e.preventDefault(); goHome(); }
    else if(go && !e.repeat && !onControl){ e.preventDefault(); beginPlay(); }
  } else if(screens.result.classList.contains('active')){
    if(go && !e.repeat && !onControl){ e.preventDefault(); $('resPrimaryBtn').click(); }
  }
});

/* ---------- プレイ開始 ---------- */
// 保存済み設定の auto は「見て打つ」の1回分。
function buildDeck(){
  if(S.flow===GAME_KEY) return [pickTravelQuestion()];
  const ck=getStats().clearedKeys||{}, n=playCount();
  let pool=S.subject._due ? S.subject.q.slice() : shuffle(S.subject.q);
  if(S.flow!=='test') pool.sort((a,b)=>(ck[qKey(a)]?1:0)-(ck[qKey(b)]?1:0));   // まだの問題を先に
  pool=pool.slice(0, n);
  S.testTotal=pool.length;
  return pool.map((item,i)=>({item, hide:S.flow==='test', pos:i+1, of:pool.length}));
}
function beginPlay(retest, originalDeck){
  if(window.typingStudyOnly) return;
  if(S.running || !S.subject) return;
  if(document.activeElement) document.activeElement.blur();
  $('play').classList.remove('ready');
  $('startOverlay').style.display='none';
  window.scrollTo(0,0);
  Object.assign(S, {running:true, flow:currentFlow(), score:0, combo:0, maxCombo:0, cleared:0, correct:0, wrong:0,
    hiddenClear:0, clearedItems:[], keyMisses:{}, cur:null, deckPos:0});
  S.review.clear();
  S.session=new TypingSession();
  S.metrics=window.itemStats?.typing();
  $('studyActions').hidden=true;
  if(S.flow===GAME_KEY) initTravel();
  if(originalDeck && S.flow!==GAME_KEY){
    S.flow='test';
    S.deck=originalDeck;
    S.testTotal=S.deck.length;
  }else if(retest===true){
    S.flow='test';
    S.deck=shuffle(S.deck).map((d,i)=>({...d,hide:true,pos:i+1}));
  }else S.deck=buildDeck();
  S.hide=S.deck[0].hide;
  $('nenpyo').style.display = S.flow===GAME_KEY ? '' : 'none';
  for(const id of ['ask','kanaLine','romanLine','hintLine']) $(id).textContent='';
  S.firstPlay=(getStats().plays||0)===0;
  applyKbGuide(); highlightKey('');
  updateStats();
  if(!S.subject._weak&&!S.subject._mix)
    S.session.begin(cfg.subjectId,S.flow===GAME_KEY?GAME_KEY:S.flow==='test'?'recall-v2':'copy-v2',S.flow===GAME_KEY?TRAVEL_SEC:S.testTotal);
  runCountdown(()=>{ S.startAt=performance.now(); if(S.flow===GAME_KEY) startTravelClock(); nextQuestion(); });
}

/* ---------- カウントダウン（3・2・1） ---------- */
let countdownTimer=null, countdownRun=0;
function pulse(el){ el.style.animation='none'; void el.offsetWidth; el.style.animation=''; }
function runCountdown(done){
  const ov=$('countdownOverlay'), num=$('countNum');
  clearTimeout(countdownTimer);
  let n=3;
  num.className=''; num.textContent=''; ov.style.display='flex';
  const tick=()=>{
    n--;
    if(n>0){ num.textContent=n; pulse(num); SFX.count(); countdownTimer=setTimeout(tick, 650); }
    else { countdownTimer=null; ov.style.display='none'; SFX.go(); done(); }
  };
  // 「3」が実際に描かれてから数え始める（描画が遅れた回だけ「3」が短く見えるのを防ぐ）
  const run=++countdownRun;
  audioReady().then(()=>{
    if(run!==countdownRun) return;
    num.textContent=n; pulse(num); SFX.count();
    let started=false;
    const start=()=>{ if(started || run!==countdownRun) return; started=true; countdownTimer=setTimeout(tick, 650); };
    requestAnimationFrame(()=>requestAnimationFrame(start));
    setTimeout(start, 150);   // 描画の知らせが来ないときも、ここで数え始める
  });
}
function clearRevealTimer(){
  clearTimeout(S.revealTimeout); S.revealTimeout=null;
  const bar=$('revealBar'); if(bar){ bar.style.width=getComputedStyle(bar).width; bar.style.transition='none'; }   // 一時停止中はその場で止める
}
function clearPlayTimers(){
  clearRevealTimer();
  clearTimeout(countdownTimer); countdownTimer=null; countdownRun++;
  cancelAnimationFrame(G.raf); G.raf=0;
}

/* ---------- 出題 ---------- */
function nextQuestion(){
  if(S.flow===GAME_KEY){   // 今いる時代から1問ずつ選ぶ
    if(G.step>=GOAL_STEP){ endGame(); return; }
    if(S.deckPos){ S.deck=buildDeck(); S.deckPos=0; }
  } else if(S.deckPos>=S.deck.length){ endGame(); return; }
  const d=S.deck[S.deckPos++];
  if(S.hide!==d.hide) S.combo=0;
  S.hide=d.hide;
  const [ask, ans, term] = d.item;
  const units=compileAnswer(ans, S.subject.mode);
  S.metrics?.begin(qKey(d.item),ask,term||ans,d.hide);
  S.cur={ ask, ans, term:term||ans, units, idx:0, buf:'', revealed: d.hide?0:units.length, missed:false, missRun:0 };
  clearTimeout(missTimer); $('romanLine').classList.remove('bad'); $('stage').classList.remove('shake');
  $('ask').textContent=ask;
  // はじめての人には、最初の1問だけ打ちかたを添える
  $('hintLine').textContent = (S.firstPlay && S.deckPos===1 && S.flow==='auto') ? '緑のローマ字のとおりに、キーボードで打ってみよう' : '';
  updateStats();
  armRevealTimer();
  renderGuide();
}
// かくして打つときの制限時間（1問ごと）。考える時間4秒＋1キーあたり0.9秒（1分に約67キー）。
// 中学生の平均は1分に約23字（文部科学省 情報活用能力調査 R4・漢字かなまじりの視写）なので、
// それよりゆとりを持たせ、ふつうの中学生が思い出して打ち切れる長さにしている。最低8秒、0.5秒きざみ
// 年表ゲームだけは、最後の正しい打鍵から3秒（急いで進むゲームなので）。
// かくしているとき、3回続けてまちがえても答えを出す。
function revealAnswer(reason='manual'){
  if(!S.running || !S.hide || !S.cur || S.cur.revealed || $('pauseDialog').open) return;
  clearRevealTimer();
  $('revealBar').style.width='0';
  S.metrics?.reveal(typeof reason==='string'?reason:'manual');
  S.cur.revealed=S.cur.units.length;
  renderGuide();
}
const REVEAL_MISSES=3;
const revealSecOf=(units)=>Math.max(8, Math.ceil((4+0.9*units.reduce((n,u)=>n+u.disp.length,0))*2)/2);
function armRevealTimer(remaining){
  clearRevealTimer();
  if(!S.hide || !S.cur || S.cur.revealed) return;
  const total=(S.flow===GAME_KEY ? TRAVEL_REVEAL_SEC : revealSecOf(S.cur.units))*1000;
  const ms=remaining ?? total;
  S.revealAt=performance.now()+ms;
  S.revealTimeout=setTimeout(()=>revealAnswer('timeout'), ms);
  // 残り時間のバー（のこりから0まで、一定の速さで減る）
  const bar=$('revealBar');
  bar.style.transition='none'; bar.style.width=(ms/total*100)+'%'; void bar.offsetWidth;
  bar.style.transition='width '+(ms/1000)+'s linear'; bar.style.width='0';
}

function renderGuide(){
  const c=S.cur; if(!c) return;
  const kana=$('kanaLine'), roman=$('romanLine');
  const isKana = S.subject.mode==='kana';
  kana.style.display = isKana ? 'flex':'none';
  const revealed = c.revealed>0;
  $('studyActions').hidden=!S.hide;
  $('revealBtn').hidden=revealed;
  if(isKana){
    if(revealed) kana.innerHTML=`<span class="u">${esc(c.term)}</span>`;
    else {
      // よみを打ち切ったぶんだけ、漢字を左から見せる
      const term=[...c.term];
      const head=term.slice(0, Math.floor(term.length*c.idx/c.units.length)).join('');
      kana.innerHTML = head ? `<span class="u">${esc(head)}</span>` : '';
    }
  }
  // ローマ字：公開前は読みの文字数だけ点を並べる。拗音の小さい文字も1文字として数える。
  roman.innerHTML=c.units.map((u,i)=>{
    if(i<c.idx) return `<span class="u done">${esc(u.disp)}</span>`;
    const mask = revealed ? '' : '・'.repeat(u.kana?.length || 1);
    if(i>c.idx) return revealed ? `<span class="u">${esc(u.disp)}</span>` : `<span class="u masked">${mask}</span>`;
    const full = u.disp.startsWith(c.buf) ? u.disp : (u.romans.find(r=>r.startsWith(c.buf)) || u.disp);
    return `<span class="u cur"><span class="typed">${esc(c.buf)}</span>${revealed ? esc(full.slice(c.buf.length)) : mask}</span>`;
  }).join('');
  // かくしているときは、キーの案内で答えを教えない
  if(cfg.keyboard) highlightKey(revealed ? nextExpectedKey() : '');
}
const esc = s => String(s==null?'':s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));

/* ---------- 年表タイムトラベル（60秒ゲーム） ----------
   ・西暦57年から出発し、今いる時代の用語に答えて年表を進む。着いた西暦が記録になる
   ・答えを見ずに打てたら1時代ぶん（2歩）、3秒たって出た答えを見て打ったら半分（1歩）進む
   ・令和まで着いたらゴール。のこり秒数が記録に足される */
const TRAVEL_SEC=60, TRAVEL_REVEAL_SEC=3, GOAL_STEP=(STATIONS.length-1)*2;
const G={raf:0, step:0, endAt:0, used:new Set()};
const stationAt = step => STATIONS[step>>1];
function yearAt(step){
  const from=stationAt(step)[0];
  return step%2 ? Math.round((from+STATIONS[(step>>1)+1][0])/2) : from;
}
function initTravel(){ G.step=0; G.endAt=0; G.used.clear(); renderNenpyo(); }
function startTravelClock(){ G.endAt=performance.now()+TRAVEL_SEC*1000; G.raf=requestAnimationFrame(travelFrame); }
function travelFrame(now){
  if(!S.running || S.flow!==GAME_KEY) return;
  if(now>=G.endAt && G.step<GOAL_STEP){ endGame(); return; }
  updateStats();
  G.raf=requestAnimationFrame(travelFrame);
}
function pickTravelQuestion(){
  const all=stationQuestions[G.step>>1], fresh=all.filter(q=>!G.used.has(qKey(q)));
  const item=shuffle(fresh.length?fresh:all)[0];
  G.used.add(qKey(item));
  return {item, hide:true, pos:0, of:0};
}
function travelOn(knew){
  G.step=Math.min(GOAL_STEP, G.step+(knew?2:1));
  S.score=yearAt(G.step);
  if(G.step>=GOAL_STEP) S.score+=Math.max(0, Math.floor((G.endAt-performance.now())/1000));
  renderNenpyo();
}
function renderNenpyo(){
  const here=G.step>>1;
  const best=((getStats().byEra||{})[GAME_KEY]||{}).bestScore||0;
  const bestAt=best ? STATIONS.filter(s=>s[0]<=best).length-1 : -1;
  if(!$('nenpyo').children.length) $('nenpyo').innerHTML=STATIONS.map(s=>`<li>${s[1]}</li>`).join('')+'<img class="runner" src="art/noa-run.webp" alt="">';
  $('nenpyo').querySelectorAll('li').forEach((li,i)=>{ li.className = i<here?'past':i===here?'here':i===bestAt?'best':''; li.title = i===bestAt?'自己ベスト':''; });
  $('nenpyo').querySelector('.runner').style.left=(G.step/2+0.5)/STATIONS.length*100+'%';
}

/* ---------- 入力処理 ---------- */
const alternateReadings = new Map([
  ['といやせいかないこうぎょう','とんやせいかないこうぎょう'],
  ['てんじてんのう','てんぢてんのう'],
  ['だいにほんていこくけんぽう','だいにっぽんていこくけんぽう'],
  ['きたさとしばさぶろう','きたざとしばさぶろう'],
  ['なかつぎぼうえき','ちゅうけいぼうえき'],
  ['ひらつからいちょう','ひらつからいてう'], // 表記どおりの入力も許可
]);
function feedReading(c,ch){
  const result=feed(c.units,c.idx,c.buf,ch);
  if(result.type!=='mistake' || !alternateReadings.has(c.ans)) return result;
  // 確定したかなを変えずに別読みが成立するときだけ切り替える。
  const alt=compileKana(alternateReadings.get(c.ans));
  if(!alt[c.idx] || c.units.slice(0,c.idx).some((u,i)=>u.kana!==alt[i].kana)) return result;
  const next=feed(alt,c.idx,c.buf,ch);
  if(next.type!=='mistake') c.units=alt;
  return next;
}
function handleChar(ch){
  const c=S.cur; if(!S.running || !c) return;
  const expected=nextExpectedKey();
  const r=feedReading(c,ch);
  if(r.type==='progress'){ c.buf=r.buf; c.missRun=0; S.correct++; SFX.key(); if(S.flow===GAME_KEY) armRevealTimer(); renderGuide(); }
  else if(r.type==='complete'){
    c.missRun=0; S.correct++; SFX.key(); if(S.flow===GAME_KEY) armRevealTimer(); c.idx++; c.buf='';
    if(c.idx>=c.units.length) onClear(); else renderGuide();
  }
  else if(r.type==='carry'){ c.idx++; c.buf=''; handleChar(ch); }
  else {
    S.metrics?.miss(c.idx,c.units[c.idx]?.disp);
    S.wrong++; c.missed=true; S.combo=0;
    if(expected && /[a-z-]/.test(expected)) S.keyMisses[expected]=(S.keyMisses[expected]||0)+1;
    SFX.miss(); updateStats(); shake(); flashMiss();
    if(++c.missRun>=REVEAL_MISSES) revealAnswer('misses');
  }
}
function onClear(){
  S.metrics?.complete();
  const c=S.cur;
  clearRevealTimer();
  if(S.hide){   // 点数と記録は「かくして答える」ときだけ
    const knew=c.revealed===0;
    if(S.flow===GAME_KEY) travelOn(knew);

    S.cleared++;
    if(knew) S.hiddenClear++; else addReview(c);
    S.clearedItems.push({key:qKey([c.ask,c.ans]), ask:c.ask, term:c.term, ans:c.ans, knew, missed:!!c.missed});
    S.combo++; S.maxCombo=Math.max(S.maxCombo, S.combo);
    if(knew) SFX.bonus(); else SFX.clear();
  } else { S.combo++; SFX.clear(); }
  nextQuestion();
}
function addReview(c,reason='答えを見て入力'){
  const key=qKey([c.ask,c.ans]);
  if(!S.review.has(key)) S.review.set(key, {key, reason, ask:c.ask, ans:c.ans, term:c.term, mode:S.subject.mode});
}

function updateStats(){
  // かくして打つときは、進捗の代わりにその問題の残り時間を表示する。
  const timed = S.hide && S.flow!==GAME_KEY;
  $('timebar').hidden=timed;
  $('revealBar').hidden=!timed;
  if(S.flow===GAME_KEY){
    const left=G.endAt ? Math.max(0, G.endAt-performance.now()) : TRAVEL_SEC*1000;
    $('plPhase').textContent='のこり '+Math.ceil(left/1000)+'秒';
    $('plPhase').className='phase'+(left<=10000?' is-low':'');
    $('plPos').textContent='西暦'+yearAt(G.step)+'年';
    $('combo').style.visibility='visible';
    $('combo').textContent=stationAt(G.step)[2];
    $('timebar').style.width=left/(TRAVEL_SEC*10)+'%';
    return;
  }
  const d=S.deck[Math.max(0,S.deckPos-1)]; if(!d) return;
  $('combo').innerHTML=`<b class="mono">${S.combo}</b> コンボ`;
  $('combo').style.visibility = S.combo>=2 ? 'visible' : 'hidden';
  $('plPhase').textContent = d.hide ? 'かくして打つ' : '見て打つ';
  $('plPhase').className='phase'+(d.hide?' is-test':'');
  $('plPos').textContent=`${d.pos} / ${d.of}`;
  $('timebar').style.width=((S.deckPos-(S.cur?1:0))/S.deck.length*100)+'%';
}
function shake(){
  const st=$('stage');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  st.classList.remove('shake'); void st.offsetWidth; st.classList.add('shake');
}
let missTimer=null;
function flashMiss(){
  const rl=$('romanLine'); rl.classList.add('bad');
  clearTimeout(missTimer); missTimer=setTimeout(()=>rl.classList.remove('bad'), 220);
}

/* =========================================================================
   終了・リザルト
   ========================================================================= */
// 順番通りに進む。ホームの「つづきから」と違い、未出題の残りや過去の成績には左右されない。
function followingUnit(id){
  const seq=unitSequence();
  let index=seq.indexOf(id);
  if(index<0 && ERA_IDS().includes(id)){
    seq.forEach((key,i)=>{ if(eraOfUnit(key)===id) index=i; });
  }
  return index<0 ? null : seq[index+1] || null;
}
let resNext=null;   // 主ボタンの動き
function endGame(){
  S.running=false; clearPlayTimers();
  SFX.timeup();
  const game=S.flow===GAME_KEY, isWeak=!!S.subject._weak;
  const total=S.correct+S.wrong;
  const acc = total ? (S.wrong ? Math.min(99,Math.round(S.correct/total*100)) : 100) : 0;
  const elapsed = Math.max(1,Math.round(performance.now()-S.startAt)/1000);
  const kpm = Math.round(S.correct/(elapsed/60));
  // ランクは「答えを見ずに言えた割合」で決める
  const knew=S.hiddenClear, n=game?S.cleared:S.testTotal, rate=n?knew/n:0;
  const outcome=typingResult(S.flow==='test',knew,n,acc,kpm);
  if(!game) S.score=outcome.score;
  const rank = game ? stationAt(G.step)[2] : outcome.rank;
  const goal=game && G.step>=GOAL_STEP, next=game && !goal && STATIONS[(G.step>>1)+1];
  if(game && !S.cleared) S.score=yearAt(0);
  $('rank').textContent = game ? yearAt(G.step)+'年' : rank; $('rank').className = game ? 'rank year' : 'rank '+rank;
  $('rankMsg').textContent = goal ? `令和に到着！ のこり${S.score-GOAL_YEAR}秒でゴール`
    : game ? `${rank}まで来た！ つぎは${next[2]}（${next[0]}年〜）`
    : rate>=1 ? `${n}問ぜんぶ、答えを見ずにできた！` : `${n}問中 ${knew}問、答えを見ずにできた`;
  $('resLine').textContent = game ? `${S.cleared}問クリア（見ずに打てた ${knew}問） ・ 1分に${kpm}キー`
    : `${S.score}点 ・ ミス ${S.wrong}回 ・ ${kpm}打/分`;
  $('recallSummary').textContent=total?'正確さ '+acc+'%':'入力なし';
  const practice=S.flow==='auto';
  if(practice){
    $('rankMsg').textContent=n+'問、見て打てた！';
  }
  const unit=eraOfUnit(isWeak ? weakDrillOrigin : cfg.subjectId);
  $('unitLink').hidden=isWeak || !units.has(unit);
  if(!$('unitLink').hidden){
    $('unitLink').href=location.href.split('#')[0]+'#guide';
    $('unitLink').textContent=SUBJECTS[unit].name+'の用語一覧を確認する';
  }
  const mode=game?GAME_KEY:outcome.mode;
  const bestKey=mode+'-'+(game?TRAVEL_SEC:n);
  const candidate={score:S.score,subjectId:cfg.subjectId,era:S.subject.name,mode,param:game?TRAVEL_SEC:n,acc,kpm,rank};
  S.session.finish(candidate,S.correct,S.wrong,knew,game?S.cleared:n,elapsed);
  const counted=!S.session.excluded;
  S.metrics?.finish('history/'+cfg.subjectId,isWeak||!!S.original||!!S.subject._mix,!counted);
  const prevBest=getStats().byEra[cfg.subjectId]?.bests?.[bestKey]||0;
  $('bestBanner').style.display = (counted && !isWeak && !S.subject._mix && prevBest>0 && S.score>prevBest) ? '' : 'none';
  renderReview();

  // ---- 記録 ----
  const perfect = !game && knew===n, param = game ? TRAVEL_SEC : (S.forceTest?10:cfg.count);
  const weakItems=[...S.review.values()].map(v=>({key:v.key, ask:v.ask, term:v.term, ans:v.ans}));
  const starsBefore=starMap(getStats());
  newBadges=[];
  if(counted) recordSession({
    subjectId:cfg.subjectId, eraName:S.subject.name, weakDrill:isWeak, perfect, perfectTier:perfect?tierForCount(param):null,
    mode, param, bestKey,
    score:S.score, rank, acc, kpm, recalled:knew, cleared:S.cleared, maxCombo:S.maxCombo, elapsed,
    weakItems, clearedItems:S.clearedItems.slice(), keyMisses:Object.assign({}, S.keyMisses)
  });
  renderNewBadges();
  const newStar=renderTreasure(starsBefore, starMap(getStats()));
  $('resArt').src='art/'+(practice||goal||rate>=1 ? 'haru-joy' : newStar ? 'noa-joy' : (game ? S.cleared>=5 : rate>=0.5) ? 'noa-guide' : 'haru-again')+'.webp';

  // 復習・続きの候補がある場合も次の単元に直接進める。
  lastSessionWeak=[...S.review.values()];
  const pb=$('resPrimaryBtn'), advance=$('nextUnitBtn');
  const from=isWeak ? weakDrillOrigin : cfg.subjectId;
  const regular=ERA_IDS().includes(eraOfUnit(from));
  const following=game ? null : regular ? followingUnit(from) : nextUnitId(null,getStats());
  const canContinue=regular && !unitDone(from,getStats());
  advance.hidden=true;
  advance.onclick=null;
  const nextLabel=following ? '<span>次の単元へ →</span><small>'+esc(resolveSubject(following).name)+'</small>' : '';
  const startNext=()=>startGame(following,{now:true});
  if(practice){
    pb.textContent='同じ問題をかくして打つ';
    resNext=()=>{ show('play'); beginPlay(true); };
  }else if(game){
    pb.textContent='もう一回';
    resNext=()=>startGame(cfg.subjectId,{now:true});
  }else if(lastSessionWeak.length){
    pb.textContent='復習する（'+lastSessionWeak.length+'問）';
    resNext=startSessionWeakPractice;
  }else if(canContinue){
    pb.textContent='この単元の続きへ';
    resNext=()=>startGame(from,{now:true});
  }else if(following){
    pb.innerHTML=nextLabel;
    resNext=startNext;
  }else{
    pb.textContent='最後の単元までクリア！ 時代をえらぶ';
    resNext=goHome;
  }
  if(following && resNext!==startNext){
    advance.hidden=false;
    advance.innerHTML=nextLabel;
    advance.onclick=startNext;
  }
  $('backBtn').hidden=resNext===goHome;

  // 年表タイムトラベルでは「もう一回」が主ボタンなので、横のボタンは復習にする（まちがいがなければ隠す）
  $('againBtn').textContent = game ? '見て打った用語を練習' : 'もう一回';
  $('againBtn').hidden=game && !lastSessionWeak.length;
  const range = S.original?.subject || S.subject;
  chooseCount.hidden = !!range._game || range.q.length <= 10;
  $('retryAllBtn').hidden=!S.original;
  if(S.original){
    $('retryAllBtn').textContent=S.original.subject._game ? '年表タイムトラベルをはじめから' : '全'+S.original.deck.length+'問をはじめから';
    $('againBtn').textContent='復習した'+n+'問をもう一回';
  }

  // 通常の単元はモードと問題数ごとに集計。
  const rankable = counted && (game ? S.cleared>0 : (!isWeak && !S.subject._mix && n>0));
  lastResult = rankable ? {name:playerName(),...candidate} : null;
  $('submitNote-practice')?.remove();
  const sb=$('submitScoreBtn');
  sb.style.display = rankable ? '' : 'none'; sb.disabled=false;
  sb.textContent = (onlineReady?'全国':'端末内')+'ランキングに登録';
  $('submitNote').textContent=counted?'':uncountedMessage; $('submitNote').className='submit-note';
  show('result');
}
function renderNewBadges(){
  const box=$('newBadges');
  box.style.display = newBadges.length ? '' : 'none';
  box.textContent = newBadges.length ? 'バッジ獲得：'+newBadges.map(b=>b.icon+' '+b.name).join('、') : '';
}
function renderReview(){
  $('reviewBox').style.display = S.review.size ? '' : 'none';
  $('reviewList').innerHTML=[...S.review.values()].map(({ask, ans, term, mode, reason})=>{
    const answer = mode==='kana'
      ? `<b>${esc(term)}</b>（${esc(ans)}　<span class="rm">${esc(compileKana(ans).map(u=>u.disp).join(''))}</span>）`
      : `<b>${esc(ans)}</b>`;
    return `<div class="item"><div class="q"><small>${esc(reason)}</small>　${esc(ask)}</div><div class="a">${answer}</div></div>`;
  }).join('');
}

/* ---------- 画面ボタン ---------- */
function restartUnit(){
  if(!S.running) return;
  if($('pauseDialog').open) $('pauseDialog').close();
  if(S.flow==='test' && !S.forceTest && !S.subject._weak) cfg.flow='test';
  openStartOverlay();
  $('startBtn').focus({preventScroll:true});
}
$('restartBtn').addEventListener('click', restartUnit);
$('startBtn').addEventListener('click', ()=>beginPlay());
function pauseStudy(){
  if(!S.running || !S.cur || S.flow===GAME_KEY || $('pauseDialog').open) return;
  window.itemStats?.pause(true);
  S.pauseAt=performance.now();
  clearRevealTimer();
  $('pauseDialog').showModal();
}
function resumeStudy(){
  if(!$('pauseDialog').open) return;
  window.itemStats?.pause(false);
  $('pauseDialog').close();
  $('homeBtn').blur();
  S.startAt+=performance.now()-S.pauseAt;
  armRevealTimer(Math.max(0,S.revealAt-S.pauseAt));
}
// プレイ中の「← やめる」は、その単元のスタート画面へ（トップには戻さない）。スタート画面で押したときはトップへ
$('homeBtn').addEventListener('click', ()=>{ if(S.running) restartUnit(); else goHome(); });
$('resumeBtn').addEventListener('click', resumeStudy);
$('pauseDialog').addEventListener('cancel', e=>{ e.preventDefault(); resumeStudy(); });
$('quitBtn').addEventListener('click', ()=>{ $('pauseDialog').close(); goHome(); });
$('revealBtn').addEventListener('click', revealAnswer);
document.addEventListener('visibilitychange', ()=>{ if(document.hidden) pauseStudy(); });
if(location.pathname.startsWith('/typing/jinbutsu/')){
  document.querySelector('#gameMenu [aria-current]')?.removeAttribute('aria-current');
  document.querySelector('#gameMenu a[href="/typing/jinbutsu/"]')?.setAttribute('aria-current','page');
}
$('siteHeader').addEventListener('click',e=>{
  if(!e.target.closest('a') || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if(!e.target.closest('.brand')) return;
  e.preventDefault();
  goHome();
});
$('resPrimaryBtn').addEventListener('click', ()=>{ if(resNext) resNext(); });
$('retryAllBtn').addEventListener('click', ()=>{
  const original=S.original;
  if(!original) return;
  if(original.id===WEAK_KEY) SUBJECTS[WEAK_KEY]=original.subject;
  startGame(original.id, {now:true, test:original.test, deck:original.deck});
});
$('againBtn').addEventListener('click', ()=>{
  if(S.flow===GAME_KEY) startSessionWeakPractice();
  else if(S.flow==='test'){ show('play'); beginPlay(true); }
  else startGame(cfg.subjectId, {now:true, test:S.forceTest});
});
$('gameBtn').addEventListener('click', ()=>startGame(GAME_KEY));
$('backBtn').addEventListener('click', goHome);
$('backToSettings').addEventListener('click', ()=>{
  const original=S.original;
  if(original?.id===WEAK_KEY) SUBJECTS[WEAK_KEY]=original.subject;
  if(S.flow==='test' && !(original?.subject || S.subject)._weak) cfg.flow='test';
  startGame(original?.id || cfg.subjectId, {test:original?.test ?? S.forceTest});
  $('startBtn').focus({preventScroll:true});
});
function goHome(){
  S.running=false; clearPlayTimers();
  $('countdownOverlay').style.display='none';
  setStudyRoute(null);
  buildSubjectGrid();
  renderStreak();
  show('title');
}

/* =========================================================================
   プレイヤーデータ蓄積（localStorage）＋ 全国ランキング
   ========================================================================= */
function blankStats(){ return {plays:0, totalTimeSec:0, bestScore:0, lastPlayDate:'', streak:0, maxCombo:0, gotS:false, gotPerfect:false, didWeak:false, byEra:{}, weak:{}, keyStats:{}, clearedKeys:{}, masteredKeys:{}, badges:{}, todayDate:'', todayPlays:0}; }
function getStats(){ return Object.assign(blankStats(), LS.get(STATS_KEY, {})); }

/* ---------- 実績バッジ ---------- */
function totalEras(){ return Object.keys(window.HISTORY_SUBJECTS||{}).length; }
function eraCount(st){ const set=window.HISTORY_SUBJECTS||{}; return Object.keys(st.byEra||{}).filter(k=>k in set).length; }
const BADGES=[
  {id:'first',     icon:'🎮', name:'はじめの一歩', desc:'はじめてプレイ',         test:st=>st.plays>=1},
  {id:'streak3',   icon:'📅', name:'3日れんぞく',  desc:'3日連続でプレイ',        test:st=>st.streak>=3},
  {id:'streak7',   icon:'🗓️', name:'1週間れんぞく',desc:'7日連続でプレイ',        test:st=>st.streak>=7},
  {id:'perfect',   icon:'✨', name:'パーフェクト', desc:'正確率100%でクリア',     test:st=>!!st.gotPerfect},
  {id:'allEra',    icon:'🗾', name:'全時代制覇',   desc:'すべての時代をプレイ',   test:st=>eraCount(st)>=totalEras() && totalEras()>0},
];
let newBadges=[];
function todayStr(){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function daysBetween(a,b){ return Math.round((new Date(b+'T00:00:00')-new Date(a+'T00:00:00'))/86400000); }
function addDays(dateStr, days){
  const d=new Date(dateStr+'T00:00:00'); d.setDate(d.getDate()+days);
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
// にがて度：できた回数 − できなかった回数（にがては負。0以上で にがて卒業）
function weakNet(w){ return (w.right||0) - (w.wrong||w.count||0); }
function updateWeakSchedule(st, res){
  const today=todayStr();
  const shown=new Set((res.weakItems||[]).map(w=>w.key));   // この回 答えが出てしまった＝できなかった
  for(const w of res.weakItems||[]){
    const cur = st.weak[w.key] || {ask:w.ask, term:w.term, ans:w.ans, subjectId:res.subjectId, wrong:0, right:0};
    cur.term=w.term; cur.ask=w.ask; cur.ans=w.ans; cur.subjectId=res.subjectId;
    cur.wrong=(cur.wrong!=null?cur.wrong:(cur.count||0))+1;   // できなかった +1（旧countはwrongとみなす）
    if(cur.right==null) cur.right=0;
    cur.streak=0; cur.interval=1; // 連続正解リセット
    delete cur.count;
    cur.dueDate=addDays(today, 1);
    cur.lastMissedAt=today;
    st.weak[w.key]=cur;
  }
  for(const c of res.clearedItems||[]){
    // 答えを見ずに（表示前に）思い出して正解できた＝できた +1・連続正解 +1。
    // net(できた−できなかった)が0以上、または 3回連続でできたら にがて から除外。
    if(!c.knew || shown.has(c.key) || !st.weak[c.key]) continue;
    const cur=st.weak[c.key];
    if(cur.dueDate && cur.dueDate>today) continue;  // 当日のやり直しでも次回の復習を残す
    cur.wrong=(cur.wrong!=null?cur.wrong:(cur.count||0));
    cur.right=(cur.right||0)+1;
    cur.streak=(cur.streak||0)+1;
    delete cur.count;
    if(weakNet(cur)>=0 || cur.streak>=3){ delete st.weak[c.key]; }   // 追いつく or 3連続正解で にがて卒業
    else { cur.interval=Math.min(14,Math.max(3,(cur.interval||1)*2)); cur.dueDate=addDays(today, cur.interval); st.weak[c.key]=cur; }
  }
}
function recordSession(res){
  const st=getStats();
  st.plays++;
  st.totalTimeSec += Math.round(res.elapsed);
  st.bestScore = Math.max(st.bestScore, res.score);
  const t=todayStr();
  if(st.lastPlayDate){
    const gap=daysBetween(st.lastPlayDate, t);
    if(gap===0){/* 同日はそのまま */}
    else if(gap===1) st.streak++;
    else st.streak=1;
  } else st.streak=1;
  st.lastPlayDate=t;
  // 今日のもくひょう用：日付が変わったらリセットして当日プレイ数を加算
  if(st.todayDate!==t){ st.todayDate=t; st.todayPlays=0; }
  st.todayPlays=(st.todayPlays||0)+1;
  // にがて練習は時代別成績・にがて集計に混ぜない（プレイ回数/時間/連続日数だけ加算）
  if(!res.weakDrill && res.subjectId!==MIX_KEY){
    const e = st.byEra[res.subjectId] || {name:res.eraName, plays:0, bestScore:0, bestAcc:0, totalCleared:0};
    e.name=res.eraName; e.plays++;
    e.timing=reviewTiming.record(e.timing,res.recalled,res.cleared);
    e.bests=e.bests||{};
    const category=res.bestKey;
    e.bests[category]=Math.max(e.bests[category]||0,res.score);
    e.bestScore=Math.max(e.bestScore,res.score);
    e.bestAcc=Math.max(e.bestAcc,res.acc);
    e.totalCleared+=res.cleared;
    if(res.perfect){ e.perfect=true; if(res.perfectTier){ e.perfectTiers=e.perfectTiers||{}; e.perfectTiers[res.perfectTier]=true; } }
    st.byEra[res.subjectId]=e;
  }
  updateWeakSchedule(st, res);
  // 各時代の進捗用：一度でも正解した問題のキーを蓄積（答えを見ずに入力できたとき）
  st.clearedKeys = st.clearedKeys||{};
  st.masteredKeys = st.masteredKeys||{};
  for(const it of (res.clearedItems||[])){
    if(!it || !it.key) continue;
    if(it.knew) st.clearedKeys[it.key]=1;
    if(it.knew) st.masteredKeys[it.key]=1;   // 攻略＝答えが出る前に入力しきった
  }
  st.keyStats=st.keyStats||{};
  for(const k in (res.keyMisses||{})){
    st.keyStats[k]=(st.keyStats[k]||0)+res.keyMisses[k];
  }
  // 実績の更新・新規解除の判定
  st.maxCombo = Math.max(st.maxCombo||0, res.maxCombo||0);
  if(res.rank==='S') st.gotS=true;
  if(res.mode!==GAME_KEY && res.acc>=100 && res.cleared>0) st.gotPerfect=true;
  if(res.weakDrill) st.didWeak=true;
  st.badges = st.badges||{};
  newBadges=[];
  for(const b of BADGES){ if(!st.badges[b.id] && b.test(st)){ st.badges[b.id]=todayStr(); newBadges.push(b); } }
  LS.set(STATS_KEY, st);
  const hist=LS.get(HIST_KEY, []);
  hist.unshift({date:new Date().toISOString(), subjectId:res.subjectId, eraName:res.eraName,
                mode:res.mode, param:res.param, score:res.score, rank:res.rank, acc:res.acc, kpm:res.kpm, recalled:res.recalled, cleared:res.cleared});
  LS.set(HIST_KEY, hist.slice(0,100));
  // クラウドにも保存（オンライン設定時のみ・失敗してもプレイには影響しない）
  syncPlayerToCloud();
  logSession(res);   // 分析用セッションログを追記（追記専用 sessions コレクション）
}

/* --- 任意のJS値 ↔ Firestore値 の変換（players ドキュメント＝全データ保存用） --- */
function fbEnc(v){
  if(v===null || v===undefined) return {nullValue:null};
  if(typeof v==='boolean') return {booleanValue:v};
  if(typeof v==='number')  return Number.isInteger(v) ? {integerValue:String(v)} : {doubleValue:v};
  if(typeof v==='string')  return {stringValue:v};
  if(Array.isArray(v))     return {arrayValue:{values:v.map(fbEnc)}};
  if(typeof v==='object'){ const fields={}; for(const k in v) fields[k]=fbEnc(v[k]); return {mapValue:{fields}}; }
  return {stringValue:String(v)};
}
function fbDec(f){
  if(!f) return undefined;
  if('nullValue'      in f) return null;
  if('booleanValue'   in f) return f.booleanValue;
  if('integerValue'   in f) return Number(f.integerValue);
  if('doubleValue'    in f) return f.doubleValue;
  if('stringValue'    in f) return f.stringValue;
  if('timestampValue' in f) return f.timestampValue;
  if('arrayValue'     in f) return (f.arrayValue.values||[]).map(fbDec);
  if('mapValue'       in f){ const o={}, fl=f.mapValue.fields||{}; for(const k in fl) o[k]=fbDec(fl[k]); return o; }
  return undefined;
}

/* --- 全データをクラウドへ保存（players/{playerId} に1ドキュメントでupsert） --- */
let cloudSyncing=false;
async function syncPlayerToCloud(){
  if(!(onlineReady && RC.provider==='firebase')) return;   // 現状クラウド保存はFirebaseのみ対応
  if(cloudSyncing) return; cloudSyncing=true;
  try{
    const pid=getPlayerId();
    const doc={
      playerId: pid,
      name:     playerName(),
      profile:  getProfile() || {},
      stats:    getStats(),               // プレイ回数/累計時間/連続日数/最高/時代別/にがて
      history:  LS.get(HIST_KEY, []),     // プレイ履歴（最新100件）
      updatedAt:new Date().toISOString(),
    };
    const fields={}; for(const k in doc) fields[k]=fbEnc(doc[k]);
    if(!canRegisterName(doc.name))return;
    if(doc.name===CREATOR_NAME){await writeCreatorDocument('players/'+pid, fields);return;}
    const url=fbBase()+'/players/'+encodeURIComponent(pid)+'?key='+RC.firebaseApiKey;
    const r=await fetch(url, {method:'PATCH', headers:Object.assign({'Content-Type':'application/json'}, await appCheckHeader()), body: JSON.stringify({fields})});
    if(!r.ok) throw new Error('HTTP '+r.status);
  }catch(e){ /* オフライン等。次回プレイ時にまるごと再アップロードされる */ }
  finally{ cloudSyncing=false; }
}

/* --- セッションログ（分析用・追記専用 sessions/{自動ID}） ---
   1プレイ＝1ドキュメント。集計・継続率・単元別の正答率/人気・教材の弱点分析に使う。
   read不可（rulesで封鎖）＝取り出しは Admin SDK 経由。Spark無料枠で十分（1書き込み/プレイ）。 */
function envMeta(){
  try{
    return {
      ua: String(navigator.userAgent||'').slice(0,300),
      lang: String(navigator.language||''),
      screen: (window.screen ? (screen.width+'x'+screen.height) : ''),
      referrer: String(document.referrer||'').slice(0,200),
    };
  }catch(e){ return {}; }
}
async function logSession(res){
  try{
    if(!(onlineReady && RC.provider==='firebase')) return;
    // 問題別の結果（教材の弱点分析用）。端末を識別しない・容量も小さく上限つき。
    const items=[];
    for(const c of (res.clearedItems||[])){
      if(items.length>=60) break;
      items.push({ t:String(c.term||c.ans||'').slice(0,40), knew:!!c.knew, missed:!!c.missed, revealed:false });
    }
    const clearedKeys=new Set((res.clearedItems||[]).map(c=>c.key));
    for(const w of (res.weakItems||[])){           // 答えが出てしまった＝思い出せなかった問題
      if(items.length>=60) break;
      if(clearedKeys.has(w.key)) continue;
      items.push({ t:String(w.term||w.ans||'').slice(0,40), knew:false, missed:false, revealed:true });
    }
    const e=envMeta();
    const doc={
      pid: getPlayerId(),
      date: new Date().toISOString(),
      subjectId: String(res.subjectId||''),
      eraName: String(res.eraName||''),
      mode: String(res.mode||''),
      param: res.param|0,
      score: res.score|0,
      rank: String(res.rank||''),
      acc: res.acc|0,
      kpm: res.kpm|0,
      cleared: res.cleared|0,
      elapsed: Math.round(res.elapsed||0),
      maxCombo: res.maxCombo|0,
      perfect: !!res.perfect,
      weakDrill: !!res.weakDrill,
      ua: e.ua||'', lang: e.lang||'', screen: e.screen||'', referrer: e.referrer||'',
      items: items,
    };
    const fields={}; for(const k in doc) fields[k]=fbEnc(doc[k]);
    // 自動ID（POST）で追記。失敗してもプレイには影響させない。
    await fetch(fbBase()+'/sessions?key='+RC.firebaseApiKey, {
      method:'POST', headers:Object.assign({'Content-Type':'application/json'}, await appCheckHeader()),
      body: JSON.stringify({fields})
    });
  }catch(e){ /* 失敗は無視（分析用なのでプレイ体験を優先） */ }
}

/* ---------- 名前とうろくモーダル ---------- */
let nameModalCb=null;
// 本名を入れさせないため、未登録時はランダムなニックネームを初期表示する（PII配慮）。
const NICK_ADJ=['すばやい','げんきな','かしこい','ねっしんな','ゆうかんな','しずかな','たのしい','まじめな','つよい','やさしい','ぴかぴか','きらきら'];
const NICK_NOUN=['ネコ','イヌ','パンダ','キツネ','タカ','クマ','ウサギ','リス','イルカ','ペンギン','ロボ','ドラゴン','ホシ','カミナリ','ニンジャ','サムライ'];
function randomNick(){
  const a=NICK_ADJ[Math.floor(Math.random()*NICK_ADJ.length)];
  const n=NICK_NOUN[Math.floor(Math.random()*NICK_NOUN.length)];
  const num=Math.floor(Math.random()*90)+10;
  return cleanName(a+n+num);
}
function openNameModal(cb){
  nameModalCb=cb||null;
  const p=getProfile();
  $('nameInput').value = (p&&p.name) || randomNick();
  const note=$('nameNote'); if(note){ note.style.display='none'; note.textContent=''; }
  $('nameModal').classList.add('show');
  setTimeout(()=>{ $('nameInput').focus(); try{ $('nameInput').select(); }catch(e){} }, 60);
}
function saveNameModal(){
  const v=cleanName($('nameInput').value);
  const note=$('nameNote');
  if(!v){ $('nameInput').focus(); return; }
  // 予約語（管理人名）は、解除済み端末以外は使用不可（なりすまし防止）
  if(!canRegisterName(v)){
    if(note){ note.style.display=''; note.textContent='この名前は使えません。べつの なまえを えらんでね。'; }
    $('nameInput').focus(); try{ $('nameInput').select(); }catch(e){}
    return;
  }
  if(note){ note.style.display='none'; note.textContent=''; }
  setProfile(v);
  $('nameModal').classList.remove('show');

  const cb=nameModalCb; nameModalCb=null; if(cb) cb();
}
$('nameSaveBtn').addEventListener('click', saveNameModal);
$('nameRerollBtn').addEventListener('click', ()=>{ $('nameInput').value=randomNick(); $('nameInput').focus(); try{ $('nameInput').select(); }catch(e){} });
$('nameInput').addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); saveNameModal(); } });

/* ---------- ひきつぎ（端末間のデータ移行・クラウド読取なし） ---------- */
// localStorage の主要キーだけを1つのコードに固めて持ち運ぶ（players の read には依存しない）。
const TRANSFER_KEYS=[PROFILE_KEY, STATS_KEY, HIST_KEY, PID_KEY, CFG_KEY, SUBMITTED_BEST_KEY];
function b64enc(s){ return btoa(unescape(encodeURIComponent(s))); }
function b64dec(s){ return decodeURIComponent(escape(atob(s))); }
function buildTransferCode(){
  const d={};
  for(const k of TRANSFER_KEYS){ const v=localStorage.getItem(k); if(v!=null) d[k]=v; }
  return 'TS1.'+b64enc(JSON.stringify({v:1, d}));
}
function applyTransferCode(code){
  code=String(code||'').trim();
  if(!code) return {ok:false, error:'コードが空です。'};
  if(code.indexOf('TS1.')===0) code=code.slice(4);
  let obj;
  try{ obj=JSON.parse(b64dec(code)); }catch(e){ return {ok:false, error:'コードを読み取れません（コピーミスかも）。'}; }
  if(!obj || typeof obj.d!=='object' || obj.d===null) return {ok:false, error:'コードの形式がちがいます。'};
  let n=0;
  for(const k of TRANSFER_KEYS){ if(typeof obj.d[k]==='string'){ localStorage.setItem(k, obj.d[k]); n++; } }
  if(!n) return {ok:false, error:'取り込めるデータがありませんでした。'};
  return {ok:true, count:n};
}
function openTransfer(mode){
  const isExport = mode==='export';
  $('transferTitle').textContent = isExport ? '📤 データを書き出す' : '📥 データを取り込む';
  $('transferDesc').innerHTML = isExport
    ? 'この「ひきつぎコード」をコピーして、メモやLINEの自分宛てに保存してね。<br>別の端末の「取り込む」に貼り付けると、きろくを移せます。'
    : '別の端末で書き出した「ひきつぎコード」を貼り付けて「取り込む」を押してね。<br><b style="color:var(--bad)">いまの端末のきろくは上書きされます。</b>';
  $('transferImportBtn').style.display = isExport ? 'none' : '';
  $('transferCopyBtn').style.display   = isExport ? '' : 'none';
  const ta=$('transferText');
  ta.readOnly = isExport;
  ta.value = isExport ? buildTransferCode() : '';
  $('transferNote').textContent='';
  $('transferModal').classList.add('show');
  setTimeout(()=>{ ta.focus(); if(isExport){ try{ ta.select(); }catch(e){} } }, 60);
}
$('exportDataBtn').addEventListener('click', ()=>openTransfer('export'));
$('importDataBtn').addEventListener('click', ()=>openTransfer('import'));
$('transferCloseBtn').addEventListener('click', ()=>$('transferModal').classList.remove('show'));
$('transferCopyBtn').addEventListener('click', async ()=>{
  const ta=$('transferText'); ta.select();
  try{ await navigator.clipboard.writeText(ta.value); $('transferNote').className='submit-note ok'; $('transferNote').textContent='コピーしました。安全な場所に保存してね。'; }
  catch(e){ try{ document.execCommand('copy'); $('transferNote').className='submit-note ok'; $('transferNote').textContent='コピーしました。'; }
            catch(e2){ $('transferNote').className='submit-note ng'; $('transferNote').textContent='コピーできませんでした。手動で選んでコピーしてね。'; } }
});
$('transferImportBtn').addEventListener('click', ()=>{
  if(!confirm('いまの端末のきろくを、貼り付けたコードの内容で上書きします。よろしいですか？')) return;
  const r=applyTransferCode($('transferText').value);
  if(!r.ok){ $('transferNote').className='submit-note ng'; $('transferNote').textContent=r.error; return; }
  $('transferNote').className='submit-note ok'; $('transferNote').textContent='取り込みました。画面を更新します…';
  setTimeout(()=>location.reload(), 800);
});
// 2日以上続いているときだけ、連続日数を出す（きのうまで遊んでいれば有効）
function renderStreak(){
  const st=getStats(), alive=st.lastPlayDate && daysBetween(st.lastPlayDate, todayStr())<=1;
  $('dailyStreak').textContent = (alive && st.streak>=2) ? `${st.streak}日れんぞく` : '';
}

/* ---------- リザルトのランキング登録 ---------- */
let lastResult=null;
$('submitScoreBtn').addEventListener('click', ()=>{
  if(!lastResult) return;
  if(!getProfile() || !canRegisterName(playerName())){ openNameModal(doSubmit); return; }
  doSubmit();
});
function condLabel(mode, param){return mode===GAME_KEY?'60秒':rankingLabel(mode,param);}
async function doSubmit(){
  if(!lastResult) return;
  const btn=$('submitScoreBtn'), note=$('submitNote');
  btn.disabled=true; note.className='submit-note'; note.textContent='登録中…';
  const entry=lastResult;
  entry.name=playerName();
  const r=await submitScore(entry,S.session);
  if(entry!==lastResult) return;
  if(!r.ok){
    note.className='submit-note ng'; note.textContent=r.error||'登録できませんでした。';
    btn.disabled=false; return;
  }
  renderPractice(note,entry.subjectId,entry.mode,entry.param,entry.score);
  if(r.skipped){
    note.className='submit-note';
    note.textContent=`自己ベスト未更新のため全国ランキングはそのまま（自己ベスト ${r.best}点）。今回の記録は端末に保存しました。`;
    btn.textContent='登録ずみ ✓'; return;
  }
  if(!r.online && onlineReady){
    note.className='submit-note ng'; note.textContent='⚠ 通信に失敗。この端末に保存しました。';
    btn.textContent='登録ずみ ✓'; return;
  }
  // このカテゴリ（単元×条件）の中で何位かを計算して表示
  const filter={era:lastResult.era, mode:lastResult.mode, param:lastResult.param};
  const board=await fetchBoard(filter);
  if(entry!==lastResult) return;
  const cat = `${lastResult.era}・${condLabel(lastResult.mode,lastResult.param)}`;
  let posText='';
  if(board.rows.length){
    const pos = board.rows.filter(x=>x.score>lastResult.score).length + 1;
    posText = pos>100 ? '　上位100位圏外' : `　${board.online?'🌐全国':'📱端末内'} ${pos}位`;
  }
  note.className='submit-note ok';
  note.textContent = (board.online?'🎉 全国ランキングに登録！':'登録しました（この端末内）') + `（${cat}）` + posText;
  btn.textContent='登録ずみ ✓';
}

/* ---------- きろく＆ランキング画面 ---------- */
let boardEra='', boardMode='count', boardParam=10;
let _weakCache=[];   // にがて一覧の表示中データ（克服ボタン用）
let _rankCats=[];    // 自分が登録済みのランキング区分
// 自分が登録した（リザルトで登録した）ランキング区分だけを集める
function myRankCategories(){
  const me=playerName(), seen={}, cats=[];
  for(const e of localBoard()){
    if(e.name!==me) continue;
    const mode=e.mode||'count';
    if(!['count','copy-v1','recall-v1','copy-v2','recall-v2'].includes(mode) && !(localGame && mode===GAME_KEY)) continue;   // 昔の秒数ランキングは出さない
    const key=(e.era||'')+'|'+mode+'|'+e.param;
    if(!seen[key]){ seen[key]=1; cats.push({era:e.era, mode, param:e.param}); }
  }
  return cats;
}
function renderPractice(anchor,subjectId,mode,param,score){
  const travel=mode===GAME_KEY;
  showPracticeBoard(anchor,subjectId,mode,param,score,
    travel ? [16,15,14,13,12,11,10,9,8,7,6,5,4,2].map(yearAt) : null,
    travel ? value => scoreText(mode,value) : undefined, resolveSubject(subjectId)?.name);
}
function renderMyRankCats(){
  $('boardScope-practice')?.remove();
  const sel=$('boardCatSel'); if(!sel) return;
  const cats=_rankCats=myRankCategories();
  if(!cats.length){
    sel.innerHTML=''; sel.style.display='none';
    $('boardScope').textContent='';
    $('boardList').innerHTML='<p class="board-note">プレイ後にスコアを登録すると、ここで順位を確認できます。</p>';
    return;
  }
  sel.style.display='';
  if(!cats.some(c=>c.era===boardEra && c.mode===boardMode && +c.param===+boardParam)){ boardEra=cats[0].era; boardMode=cats[0].mode; boardParam=cats[0].param; }
  sel.innerHTML = cats.map((c,i)=>{
    const on = (c.era===boardEra && c.mode===boardMode && +c.param===+boardParam);
    return `<option value="${i}"${on?' selected':''}>${esc(c.era)}・${condLabel(c.mode,c.param)}</option>`;
  }).join('');
  loadBoard();
}
function openRecords(){ S.running=false; clearPlayTimers(); $('countdownOverlay').style.display='none'; setStudyRoute('records'); renderRecords(); renderMyRankCats(); show('records'); }
function renderRecords(){
  const st=getStats();
  $('recName').textContent=playerName();
  $('myPlays').textContent=st.plays;
  $('myStreak').textContent=st.streak+'日';
  const prog=ERA_IDS().map(id=>({name:SUBJECTS[id].name, p:eraProgress(id, st)}));
  $('myCleared').textContent=prog.reduce((n,x)=>n+x.p.done, 0);
  const started=prog.filter(x=>x.p.done>0);
  $('eraStats').innerHTML = started.length
    ? started.map(x=>`<div class="era-item"><span class="nm">${esc(x.name)}</span><span class="st-bar"><span class="st-fill" style="width:${x.p.pct}%"></span></span><span class="sc">${x.p.done}/${x.p.total}</span></div>`).join('')
    : '<p class="board-note">まだ記録がありません。まずは10問やってみよう。</p>';
  // にがて（できた−できなかった がマイナスのものだけ）
  const weak=Object.values(st.weak).filter(w=>weakNet(w)<0).sort((a,b)=>weakNet(a)-weakNet(b)).slice(0,10);
  $('weakStats').innerHTML = weak.length
    ? weak.map(w=>`<div class="weak-item"><span class="term">${esc(w.term||w.ans)}</span><span class="q">${esc(w.ask)}<br><small>復習日　${esc(w.dueDate || todayStr())}</small></span></div>`).join('')
    : '<div class="perfect">にがてな用語はありません</div>';
  $('weakDrillBtn').style.display = weak.length ? '' : 'none';
  const owned=st.badges||{};
  $('badgeGrid').innerHTML = BADGES.map(b=>{
    const has=!!owned[b.id];
    return `<div class="badge${has?'':' locked'}"><span class="bi">${has?b.icon:'🔒'}</span>`
      + `<span class="bn">${esc(b.name)}</span><span class="bd">${esc(b.desc)}</span></div>`;
  }).join('');
  const keys=Object.entries(st.keyStats||{}).sort((a,b)=>b[1]-a[1]).slice(0,5);
  $('keyStats').innerHTML = keys.length
    ? keys.map(([k,n])=>`<div class="weak-item"><span class="term mono">${esc(k.toUpperCase())}</span><span class="q">${esc(keyFingerLabel(k))}</span><span class="ct">${n}回</span></div>`).join('')
    : '<p class="board-note">まだありません。</p>';
}
function keyFingerLabel(k){
  return KEY_FINGER[k]!=null ? FINGER_NAME[KEY_FINGER[k]] : '記号キー';
}
async function loadBoard(){
  $('boardList').innerHTML='<p class="board-note">読み込み中…</p>';
  const filter={era:boardEra, mode:boardMode, param:boardParam};
  $('boardScope-practice')?.remove();
  const own=localBoard().find(r=>r.name===playerName() && matchCat(r,filter));
  if(!own){
    $('boardList').replaceChildren();
    return;
  }
  if(['copy-v2','recall-v2',GAME_KEY].includes(boardMode)){
    renderPractice($('boardScope'), own.subjectId||own.era, boardMode, boardParam, own.score);
  }
  const {online, rows} = await fetchBoard(filter);
  if(own.name!==playerName()) return;
  if(!matchCat(filter,{era:boardEra,mode:boardMode,param:boardParam})) return;
  const me=playerName();
  const scope = online ? '🌐 全国' : (onlineReady ? '📱 端末内（オフライン）' : '📱 端末内');
  $('boardScope').textContent = `${scope}／${boardEra} ${condLabel(boardMode,boardParam)}`;
  if(!rows.length){
    $('boardList').innerHTML='<p class="board-note">この単元・条件ではまだ登録がありません。プレイして「全国ランキングに登録」しよう！</p>';
    return;
  }
  $('boardList').innerHTML = rows.map((r,i)=>{
    const admin=isAdminName(r.name);
    const cls='board-row'+(i<3?' top'+(i+1):'')+(r.name===me?' me':'')+(admin?' admin':'');
    return `<div class="${cls}"><span class="pos">${placeAt(rows,i)}</span>`
      + `<span class="bn">${admin?CREATOR_NAME+CREATOR_BADGE:esc(r.name)}</span>`
      + `<span class="bs">${scoreText(boardMode, r.score)}</span></div>`;
  }).join('');
}
$('boardCatSel').addEventListener('change', e=>{
  const c=_rankCats[+e.target.value]; if(!c) return;
  boardEra=c.era; boardMode=c.mode; boardParam=c.param;
  loadBoard();
});
$('openRecordsBtn').addEventListener('click', openRecords);
$('editNameBtn').addEventListener('click', ()=> openNameModal(()=>{ renderRecords(); }));
// プレイ中に押してもキー入力が続けられるよう、押したらフォーカスを外す
for(const b of document.querySelectorAll('[data-sound-toggle]')) b.addEventListener('click', e=>{ toggleSound(); e.currentTarget.blur(); });
$('weakDrillBtn').addEventListener('click', startWeakPractice);

// Direct links use the same static unit pages as the study guide.
const rootUrl=new URL('./',document.currentScript.src);
document.querySelector('base').href=rootUrl.href;
const webRoutes=/^https?:$/.test(location.protocol);
const units=new Map(JSON.parse($('unitRoutes').textContent));
const bySlug=new Map([...units].map(([id,slug])=>[slug,id]));
const description=document.querySelector('meta[name="description"]') || document.head.appendChild(document.createElement('meta'));
description.name='description';
const homeTitle=$('title').dataset.homeTitle || document.title;
const homeDescription=$('title').dataset.homeDescription || description.content;
let restoring=false, routeVersion=0;
const guide=$('guide');
if(guide.dataset.unit){
  guide.dataset.title=document.title;
  guide.dataset.description=description.content;
}

function updatePartSelect(){
  const id=eraOfUnit(cfg.subjectId), picker=$('partPicker');
  const parts=ERA_IDS().includes(id)?eraParts(id):[];
  picker.open=false;
  picker.hidden=!parts.length;
  $('partChoices').replaceChildren();
  if(!parts.length) return;
  const timings=previousTimings(getStats());
  function choice(key,label,count,locked){
    const b=document.createElement('button');
    b.type='button';
    if(locked){ b.disabled=true; b.title='この時代のパートを全部クリアすると選べます'; }
    b.setAttribute('aria-pressed',String(cfg.subjectId===key));
    b.innerHTML='<span>'+esc(label)+'</span><small>'+count+'問</small>';
    if(cfg.subjectId===key) $('partValue').textContent=label;
    b.onclick=()=>{ startGame(key); picker.querySelector('summary').focus({preventScroll:true}); };
    reviewTiming.mark(b,timings[key],b.firstElementChild);
    $('partChoices').append(b);
  }
  const locked=allRangeLocked(id);
  choice(id,locked?'🔒 全範囲（パートを全部クリアで解放）':'全範囲',SUBJECTS[id].q.length,locked);
  for(const part of parts) choice(partKeyOf(id,part.idx),circled(part.idx)+' '+part.title,part.count);
}
document.addEventListener('click',e=>{
  if(!$('partPicker').contains(e.target)) $('partPicker').open=false;
});
$('partPicker').addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('partPicker').open){
    e.stopPropagation();
    $('partPicker').open=false;
    $('partPicker').querySelector('summary').focus();
  }
});

// パートは出題と同じ配列を使う。教材の目次順とパート順は単元によって異なる。
function syncGuide(){
  const unit=eraOfUnit(cfg.subjectId);
  if(!units.has(unit) || guide.dataset.unit!==unit) return;
  const part=!!S.subject._part;
  const list=guide.querySelector('.terms');
  if(!list) return;
  const heading=guide.querySelector('h1');
  if(!guide.fullList){
    guide.fullList=list.cloneNode(true);
    guide.fullHeading=heading.textContent;
  }
  $('unitIntro').hidden=part;
  $('termCount').textContent=S.subject.q.length+'問';
  heading.textContent=part?S.subject.name+'の用語一覧':guide.fullHeading;
  if(part){
    list.innerHTML=S.subject.q.map(([ask,ans,term])=>{
      const roman=compileKana(ans).map(u=>u.disp).join('');
      return '<li><button type="button" class="term-question" aria-expanded="true">'+esc(ask)+'</button><div class="term-answer"><b>'+esc(term||ans)+'</b><span>'+esc(ans)+'</span><span class="r">'+esc(roman)+'</span></div></li>';
    }).join('');
  }else list.replaceWith(guide.fullList.cloneNode(true));
  if($('toggleAnswers').getAttribute('aria-pressed')==='true') setAnswersHidden(true);
  decorateKnown();
}
// 用語一覧の「覚えた」チェック（この端末に保存）。「覚えていないものだけ表示」で覚えた用語をかくす。
// キーは単元＋用語名（パート表示でも全範囲表示でも同じ用語は同じ印になる）
const KNOWN_KEY='tds-history-known-v1';
const knownStore=()=>{ try{ return JSON.parse(localStorage.getItem(KNOWN_KEY))||{}; }catch(e){ return {}; } };
const knownKeyOf=row=>(guide.dataset.unit||'')+':'+(row.querySelector('.term-answer b')?.textContent||'');
function decorateKnown(){
  const list=guide.querySelector('.terms');
  if(!list) return;
  const store=knownStore();
  if(!$('knownTools')){
    const tools=guide.querySelector('.answer-tools');
    if(!tools) return;
    const mix=document.createElement('button');
    mix.type='button'; mix.className='btn'; mix.id='shuffleTerms';
    mix.textContent='順番シャッフル';
    mix.setAttribute('aria-controls','termList');
    mix.onclick=()=>{
      const current=guide.querySelector('.terms');
      const rows=[...current.children];
      const visible=rows.filter(row=>row.offsetParent!==null);
      if(visible.length<2) return;
      const mixed=shuffle(visible);
      if(mixed[0]===visible[0]) mixed.push(mixed.shift());
      const order=rows.map(row=>row.offsetParent===null?row:mixed.shift());
      current.replaceChildren(...order);
      current.scrollTop=0;
      const delta=current.getBoundingClientRect().top-tools.getBoundingClientRect().bottom;
      if(delta < -1) window.scrollBy(0,delta);
    };
    $('toggleAnswers').after(mix);
    const box=document.createElement('div');
    box.id='knownTools'; box.className='known-tools';
    box.innerHTML='<label><input type="checkbox" id="onlyUnknown"> 覚えていないものだけ表示</label><span id="knownCount"></span><button type="button" class="known-reset" id="knownReset">リセット</button>';
    tools.appendChild(box);
    box.style.flexWrap='wrap';
    const printButton = document.createElement('button');
    printButton.type = 'button';
    printButton.id = 'printUnknown';
    printButton.className = 'btn';
    printButton.setAttribute('aria-haspopup', 'dialog');
    printButton.style.cssText = 'display:block;margin:16px auto 0;max-width:100%;padding:11px 20px;background:#eaf3ff;color:#175ab4;border-color:#aacdfb';
    $('termList').after(printButton);
    printButton.onclick=async()=>{
      const rows=[...guide.querySelectorAll('.terms li')].filter(row=>!row.classList.contains('known'));
      if(!rows.length)return;
      try{
        const {preview}=await import('/typing/worksheet.js');
        await preview(guide.querySelector('h1').textContent.trim(), rows);
      }catch(error){
        console.error(error);
        alert('印刷プレビューを開けませんでした。通信環境を確認してから、もう一度お試しください。');
      }
    };
    $('onlyUnknown').addEventListener('change',()=>updateKnown());
    // 「リセット」: この一覧（単元・パート）の「覚えた」をぜんぶ外す
  {
    $('knownReset').addEventListener('click', () => {
      const store=knownStore();
      guide.querySelectorAll('.terms li').forEach(row=>{
        delete store[knownKeyOf(row)];
        row.classList.remove('known');
        row.querySelector('.known-btn')?.setAttribute('aria-pressed','false');
      });
      try{ localStorage.setItem(KNOWN_KEY,JSON.stringify(store)); }catch(err){}
      updateKnown();
    });
  }
  }
  list.querySelectorAll('li').forEach(row=>{
    if(!row.querySelector('.known-btn')){
      const b=document.createElement('button');
      b.type='button'; b.className='known-btn'; b.title='覚えた'; b.setAttribute('aria-label','覚えた');
      row.insertBefore(b,row.querySelector('.term-answer'));
    }
    const on=!!store[knownKeyOf(row)];
    row.querySelector('.known-btn').setAttribute('aria-pressed',String(on));
    row.classList.toggle('known',on);
  });
  updateKnown();
}
function updateKnown(){
  const list=guide.querySelector('.terms');
  if(!list || !$('knownCount')) return;
  list.classList.toggle('only-unknown',$('onlyUnknown').checked);
  const rows=[...list.querySelectorAll('li')];
  const remaining=rows.filter(row=>!row.classList.contains('known')).length;
  $('printUnknown').disabled=!remaining;
  $('printUnknown').style.opacity=remaining?'1':'.5';
  $('printUnknown').textContent=remaining?'未暗記の'+remaining+'件を印刷':'未暗記の項目はありません';
  $('knownCount').textContent='覚えた '+rows.filter(r=>r.classList.contains('known')).length+' / '+rows.length;
  syncAnswers();
}
function setStudyRoute(id){
  const version=++routeVersion;
  const unit=eraOfUnit(id), slug=units.get(unit);
  let path=slug?slug+'/':'', params=new URLSearchParams();
  if(slug && id!==unit) params.set('part',String(+id.split(':')[2]+1));
  if(id==='records') path='records/';
  if(id===GAME_KEY) path='time-travel/';
  if(id===MIX_KEY){
    if(S.subject.mixQuery)params=new URLSearchParams(S.subject.mixQuery);
    else{path='random/';params.set('eras',S.subject.ids.map(k=>units.get(k)).join(','));}
  }
  if(id===WEAK_KEY) path=S.subject._due?'review/?today=1':'review/';
  const url=new URL(path,rootUrl);
  if(params.size) url.search=params.toString();
  if(webRoutes && (url.pathname!==location.pathname || url.search!==location.search)){
    history[restoring?'replaceState':'pushState'](null,'',url);
  }
  currentRoute=location.pathname+location.search;
  window.updateQuizLink?.();
  document.title=id?(id==='records'?'学習記録':S.subject.name)+'｜中学歴史タイピング｜タイプでスタディ':homeTitle;
  document.querySelector('link[rel=canonical]').href='https://www.chatstudy.jp/typing/'+(slug?slug+'/':'');
  document.querySelector('meta[name=robots]').content=id&&!slug?'noindex,follow':'index,follow,max-image-preview:large';
  description.content=slug ? '' : homeDescription;
  guide.hidden=!slug;
  if(!slug) return;
  if(guide.dataset.unit===unit){
    syncGuide();
    description.content=guide.dataset.description;
    if(id===unit) document.title=guide.dataset.title;
    return;
  }
  guide.replaceChildren();
  guide.dataset.unit='';
  const target=new URL(slug+'/',rootUrl);
  if(!webRoutes) target.pathname+='index.html';
  const link=document.createElement('a');
  link.href=target.href;
  link.textContent='この単元の用語一覧を開く';
  guide.append(link);
  // 「/単元/」で単元ページが返らないサーバー（手元の確認用など）では index.html をつけて取り直す
  const getPage=u=>fetch(u).then(r=>{ if(!r.ok) throw Error(r.status); return r.text(); })
    .then(html=>new DOMParser().parseFromString(html,'text/html'));
  getPage(target).then(doc=>{
    if(doc.getElementById('guide') || target.pathname.endsWith('index.html')) return doc;
    return getPage(new URL('index.html',target));
  }).then(doc=>{
    if(version!==routeVersion) return;
    const content=doc.getElementById('guide');
    if(content?.dataset.unit!==unit) return;
    guide.replaceChildren(...content.childNodes);
    guide.dataset.unit=unit;
    guide.dataset.title=doc.title;
    guide.dataset.description=doc.querySelector('meta[name="description"]').content;
    description.content=guide.dataset.description;
    guide.fullList=null;
    syncGuide();
    if(id===unit) document.title=doc.title;
  }).catch(()=>{}); // Leave the direct link available offline.
}

function restoreRoute(){
  if(!window.HISTORY_SUBJECTS) return;
  restoring=true;
  try{
    S.running=false;
    clearPlayTimers();
    $('pauseDialog').close();
    $('countdownOverlay').style.display='none';
    document.querySelectorAll('.modal.show').forEach(m=>m.classList.remove('show'));
    const params=new URLSearchParams(location.search);
    const slug=location.pathname.slice(rootUrl.pathname.length).split('/')[0];
    const id=bySlug.get(slug) || params.get('unit');
    if(slug==='records') return openRecords();
    if(localGame && (slug==='time-travel'||id===GAME_KEY)) return startGame(GAME_KEY);
    if(slug==='review'){
      const due=params.has('today');
      if(buildWeakSubject(20,due)){ weakDrillOrigin=lastUnitId(); return startGame(WEAK_KEY); }
    }
    if(slug==='random'){
      const wanted=params.get('eras')?.split(',');
      // 以前に保存したランダム練習のURLは引き続き使える。
      const st=getStats();
      const ids=ERA_IDS().filter(id=>eraProgress(id,st).cleared && (!wanted || wanted.includes(units.get(id))));
      if(!ids.length) return goHome();
      SUBJECTS[MIX_KEY]={name:'ランダム練習（'+ids.length+'時代）',mode:'kana',_mix:true,ids,
        q:ids.flatMap(id=>SUBJECTS[id].q)};
      return startGame(MIX_KEY);
    }
    if(units.has(id)){
      const part=params.get('part');
      // 範囲の指定がなければ、まだクリアしていない最初のパートから（全部クリア済みなら全範囲）
      const key=part && /^[1-9]\d*$/.test(part)?partKeyOf(id,+part-1):defaultRangeOf(id);
      return startGame(resolveSubject(key)?key:id);
    }
    if(!slug && !id && !params.has('unit') && screens.title.classList.contains('active')) return;
    goHome();
  }finally{ restoring=false; }
}
let currentRoute=location.pathname+location.search;
window.addEventListener('popstate',()=>{
  if(currentRoute===location.pathname+location.search) return;
  restoreRoute();
});
function maskAnswer(row,hidden){
  row.querySelector('.term-question').setAttribute('aria-expanded',String(!hidden));
  row.querySelector('.term-answer').setAttribute('aria-hidden',String(hidden));
}
function setAnswersHidden(hidden){
  setAnswerButton(hidden);
  guide.querySelectorAll('.terms li').forEach(row=>maskAnswer(row,hidden));
}
function setAnswerButton(hidden){
  const btn=$('toggleAnswers');
  btn.setAttribute('aria-pressed',String(hidden));
  btn.textContent=hidden?'答えをすべて見る':'答えをかくす';
}
function syncAnswers(){
  const rows=[...guide.querySelectorAll('.terms li')].filter(r=>r.offsetParent!==null);
  if(rows.length) setAnswerButton(rows.some(r=>r.querySelector('.term-question').getAttribute('aria-expanded')==='false'));
}
guide.addEventListener('click',e=>{
  const kb=e.target.closest('.known-btn');
  if(kb){
    const row=kb.closest('li'), on=kb.getAttribute('aria-pressed')!=='true', store=knownStore();
    kb.setAttribute('aria-pressed',String(on)); row.classList.toggle('known',on);
    if(on) store[knownKeyOf(row)]=1; else delete store[knownKeyOf(row)];
    try{ localStorage.setItem(KNOWN_KEY,JSON.stringify(store)); }catch(err){}
    updateKnown();
    return;
  }
  const row=e.target.closest('.terms li');
  if(row){
    maskAnswer(row,row.querySelector('.term-question').getAttribute('aria-expanded')==='true');
    syncAnswers();
  }
  if(e.target.closest('#toggleAnswers')) setAnswersHidden($('toggleAnswers').getAttribute('aria-pressed')!=='true');
  if(e.target.closest('.play')) startGame(cfg.subjectId,{now:true});
});
/* ---------- 起動 ---------- */
loadCfg();
buildKeyboard();
if(window.typingStudyOnly) $('touchNote').style.display='';
if(!window.HISTORY_SUBJECTS){
  $('subjectGrid').innerHTML='<p style="color:var(--bad)">問題データ（data-history.js）を読み込めませんでした。</p>';
} else {
  buildSubjectGrid();
}
renderStreak();
applyCfgToUI();
window.startTypingMix=(selected,mixQuery)=>{
 const questions=new Map();
 for(const set of selected){
    const [slug,part]=set.unit.split(':');
    const era=bySlug.get(slug);
    const subject=resolveSubject(part?partKeyOf(era,Number(part)-1):era);
    for(const q of subject.q)questions.set(q[0],q);
 }
 if(!questions.size)throw Error('単元データ不一致');
 SUBJECTS[MIX_KEY]={name:'まとめて復習（'+selected.length+'単元）',mode:'kana',_mix:true,mixQuery,mixNames:selected.map(s=>s.name).join(' ／ '),q:[...questions.values()]};
 startGame(MIX_KEY);
};
if(!new URLSearchParams(location.search).has('mix'))restoreRoute();
