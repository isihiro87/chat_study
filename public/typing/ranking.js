'use strict';
// A round starts during the countdown. Only totals are sent, never typed text.
function rankPeriod(gaps) {
  if(gaps.length!==48 || gaps.reduce((sum,n)=>sum+n,0)<1200)return false;
  // Also catch repeating multi-key macros, allowing a little clock jitter.
  for(let period=1;period<=8;period++){
    let same=0;
    for(let i=period;i<gaps.length;i++)
      if(Math.abs(gaps[i]-gaps[i-period])<=2)same++;
    if(same>=gaps.length-period-1)return true;
  }
  return false;
}
function runFields(values) {
 return Object.fromEntries(Object.entries(values).map(([k,v])=>[k,typeof v==='number'?{integerValue:String(v)}:{stringValue:v}]));
}
function runWrite(id,fields,stamp){
 return {update:{name:fbBase().split('/v1/')[1]+'/rankRuns/'+id,fields:runFields(fields)},
 updateTransforms:[{fieldPath:stamp,setToServerValue:'REQUEST_TIME'}],
 currentDocument:{exists:stamp==='finished'}};
}
async function rankCommit(writes){
 const r=await fetch(fbBase()+':commit?key='+RC.firebaseApiKey,{
 method:'POST',headers:{'Content-Type':'application/json',...await appCheckHeader()},
 body:JSON.stringify({writes})
 });
 if(!r.ok)throw Error('HTTP '+r.status);
}
class TypingSession {
  constructor(){
    this.excluded=navigator.webdriver===true;
    this.previous=null;this.gaps=[];this.keys=0;
  }
  begin(subjectId,mode,param){
    if(this.excluded||this.scope)return;
    this.scope={subjectId,mode,param};
    if(onlineReady && RC.provider==='firebase' && crypto.randomUUID){
      this.id=crypto.randomUUID();
      this.opening=rankCommit([runWrite(this.id,this.scope,'started')]).then(()=>true,()=>false);
    }
  }
  observe(event){
    if(this.excluded)return;
    if(!event.isTrusted || navigator.webdriver || this.result){
      this.excluded=true;return;
    }
    this.keys++;
    const now=event.timeStamp;
    const gap=this.previous===null?null:now-this.previous;
    this.previous=now;
    if(gap===null||gap<0)return;
    this.gaps.push(gap);
    if(this.gaps.length>48)this.gaps.shift();
    const recent=this.gaps.slice(-16);
    if((recent.length===16 && recent.reduce((a,b)=>a+b,0)<320)|| (this.gaps.length>=32 && Math.max(...this.gaps.slice(-32))-Math.min(...this.gaps.slice(-32))<=3) ||rankPeriod(this.gaps))
      this.excluded=true;
  }
  finish(entry,correct,misses,recalled,completed,seconds){
    if(this.excluded||!entry||!this.scope||this.result)return;
    if(this.keys!==correct+misses||this.keys===0||entry.kpm>1200||
        Object.entries(this.scope).some(([k,v])=>entry[k]!==v)){
      this.excluded=true;return;
    }
    this.summary={correct,misses,recalled,completed,millis:Math.round(seconds*1000)};
    this.result=Object.freeze({...entry});
  }
  matches(entry){
    return !this.excluded && this.result && Object.keys(this.result).every(k=>k==='name'||entry[k]===this.result[k]);
  }
}
const uncountedMessage = '自動入力の可能性があるため、この回は記録されません。';

// 各教科のスコアとランキング。旧 count の記録とは分ける。
// 全問と重複する問題数は表示しない。短い範囲に移った場合も保存した設定は残す。
const typingCounts = [10, 30, 50];
function setupTypingCounts(row) {
  const all = row.querySelector('[data-count="99999"]');
  for (const count of typingCounts.slice(1)) {
    const button = all.cloneNode(false);
    button.dataset.count = count;
    button.textContent = count + '問';
    all.before(button);
  }
  return (size, preferred) => {
    const active = preferred >= size ? 99999 : preferred;
    for (const button of row.querySelectorAll('[data-count]')) {
      const count = Number(button.dataset.count);
      button.hidden = count !== 99999 && count >= size;
      button.classList.toggle('on', count === active);
      button.setAttribute('aria-pressed', String(count === active));
    }
    row.hidden = size <= 10;
  };
}
// The result shortcut shares the existing back action, including retry context.
function addCountShortcut(before) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn';
  button.id = 'chooseCount';
  button.textContent = '問題数を選ぶ';
  button.addEventListener('click', () => {
    document.getElementById('backToSettings').click();
    document.querySelector('#countRow [aria-pressed="true"]')?.focus();
  });
  before.before(button);
  return button;
}
function typingResult(hidden, recalled, total, acc, kpm) {
  const rate = total ? recalled / total : 0;
  // 正しい打鍵数/分を基準に、正確さと自力で答えた割合を反映する。
  const speedScore = 5 * kpm * (acc / 100) ** 2;
  const score = Math.round(speedScore * (hidden ? .25 + .75 * rate : 1));
  const rank = hidden
    ? (rate === 1 ? 'S' : rate >= .8 ? 'A' : rate >= .5 ? 'B' : 'C')
    : (score >= 1000 ? 'S' : score >= 750 ? 'A' : score >= 500 ? 'B' : 'C');
  return { mode: hidden ? 'recall-v2' : 'copy-v2', score, rank };
}
function rankingLabel(mode,n) {
  const labels={'copy-v2':'見て打つ','recall-v2':'かくして打つ','copy-v1':'見て打つ（旧）','recall-v1':'かくして打つ（旧）'};
  return (labels[mode] || '旧ランキング') + '・' + n + '問';
}
function placeAt(rows,i) {
  while(i > 0 && rows[i-1].score === rows[i].score) i--;
  return i + 1;
}
const localGame=location.protocol==='file:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname);

const RC = Object.assign({provider:'local', supabaseUrl:'', supabaseKey:'', table:'rankings',
  firebaseProjectId:'', firebaseApiKey:'', collection:'rankings',
  appId:'', recaptchaSiteKey:''}, window.RANKING_CONFIG||{});
// 手元で確認するときは、本番のランキングや記録に送らない（端末内だけで動く）
if(localGame) RC.provider='local';

const onlineReady =
  (RC.provider==='supabase' && !!RC.supabaseUrl && !!RC.supabaseKey) ||
  (RC.provider==='firebase' && !!RC.firebaseProjectId && !!RC.firebaseApiKey);

function appCheckHeader(){return window.itemStats?.appCheckHeader() || Promise.resolve({});}

const LS = {
  get(k,d){ try{ const v=localStorage.getItem(k); return v==null? d : JSON.parse(v); }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} },
};
const PROFILE_KEY='tq_profile_v1', STATS_KEY='tq_stats_v1', HIST_KEY='tq_history_v1', LBOARD_KEY='tq_localboard_v1', CFG_KEY='tq_cfg_v1', PID_KEY='tq_pid_v1', SETTINGS_OPEN_KEY='tq_settings_open_v1';
const CREATOR_NAME='いっしー';
const CREATOR_DIGEST='591977396fbdf30d483ab184756041537ade93f3c506020a3512f5c003541569';
const CREATOR_BADGE='<span class="creator-mark">管理人</span>';
let creatorReady=false;
function isAdminUnlocked(){return creatorReady;}
function isReservedName(name){
  const n=String(name||'').normalize('NFKC').toLowerCase().replace(/[\s\p{Cf}\p{Mn}]/gu,'');
  return /いっしー|ishimotty|isimotthy|作成者|管理人/.test(n);
}
function isAdminName(name){
  return name===CREATOR_NAME || name==='いっしー【管理人】';
}
function canRegisterName(name){
  return !isReservedName(name) || (name===CREATOR_NAME && isAdminUnlocked());
}
// One browser profile per origin. No credential in localStorage or transfer codes.
function creatorStore() {
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('typing-creator',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('device');
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
  });
}
async function creatorKey(value){
  const db=await creatorStore();
  try{
    return await new Promise((resolve,reject)=>{
      const tx=db.transaction('device', value?'readwrite':'readonly');
      const store=tx.objectStore('device');
      const req=value?store.put(value,'owner'):store.get('owner');
      tx.oncomplete=()=>resolve(req.result);
      tx.onabort=()=>reject(tx.error);
    });
  }finally{db.close();}
}
async function browserCredential(key){
  const bytes=await crypto.subtle.sign('HMAC',key,new TextEncoder().encode('typing-creator-v2:'+location.origin));
  return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
}
async function registerCreator(){
  const code=prompt('このブラウザを登録するため、管理人専用コードを入力してください。')?.trim();
  if(!code)return;
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(code));
  if(Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')!==CREATOR_DIGEST){
    alert('管理人コードが違います。');return;
  }
  const current=await creatorKey();
  const key=current?.key||await crypto.subtle.generateKey({name:'HMAC',hash:'SHA-256',length:256},false,['sign']);
  // Persist before claiming, so a dropped response can be retried with the same key.
  await creatorKey({key,active:false});
  if(!localGame){
    if(!onlineReady || RC.provider!=='firebase')throw Error('Firebase unavailable');
    const token=await browserCredential(key);
    const r=await fetch(fbBase()+'/creatorPrivate/browser?key='+RC.firebaseApiKey,{
      method:'PATCH',headers:{'Content-Type':'application/json',...await appCheckHeader()},
      body:JSON.stringify({fields:{code:{stringValue:code},token:{stringValue:token}}})
    });
    if(!r.ok){alert('登録できませんでした。登録済みのブラウザか通信状況を確認してください。');return;}
  }
  LS.set('tq_creator_enrolled_v2',true);
  await creatorKey({key,active:true});
  creatorReady=true;
  setProfile(CREATOR_NAME);
  location.reload();
}
window.addEventListener('hashchange',()=>{if(location.hash==='#creator')location.reload();});
const creatorActivation=location.hash==='#creator';
const creatorInit=(async()=>{
  const activate=creatorActivation;
  if(activate) history.replaceState(null,'',location.pathname+location.search);
  try{localStorage.removeItem('tq_creator_v1');}catch{}
  if(!activate&&!LS.get('tq_creator_enrolled_v2',false))return;
  const stored=await creatorKey();
  if(stored?.active && stored.key){
    creatorReady=true;
    if(activate){setProfile(CREATOR_NAME);location.reload();}
    return;
  }
  if(activate) await registerCreator();
})().catch(()=>{if(creatorActivation) alert('ブラウザの登録に失敗しました。');});

// Only the private proof receives the token. Rules require the same atomic write
// and server timestamp for any creator profile or ranking change.
async function writeCreatorDocument(path,fields,checks=[]){
  await creatorInit;
  if(!creatorReady)throw Error('管理人の認証が必要です。');
  const base=fbBase().split('/v1/')[1]+'/';
  const writes=[...checks,
    {update:{name:base+'creatorPrivate/proof',fields:{token:{stringValue:await browserCredential((await creatorKey()).key)}}},
      updateTransforms:[{fieldPath:'at',setToServerValue:'REQUEST_TIME'}]},
    {update:{name:base+path,fields}}
  ];
  const response=await fetch(fbBase()+':commit?key='+RC.firebaseApiKey,{
    method:'POST',headers:{'Content-Type':'application/json',...await appCheckHeader()},
    body:JSON.stringify({writes})
  });
  if(!response.ok)throw Error('管理人の記録を保存できませんでした。');
}

const WEAK_KEY='__weak';

// 端末ごとの匿名ID（クラウド保存のキー。あとから「引き継ぎ」を足すときの土台）
function getPlayerId(){
  let id=LS.get(PID_KEY, null);
  if(!id){
    id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
       : 'p-'+Date.now().toString(36)+'-'+Math.floor(Math.random()*1e9).toString(36);
    LS.set(PID_KEY, id);
  }
  return id;
}

function cleanName(name){
  return String(name||'').replace(/[<>]/g,'').replace(/\s+/g,' ').trim().slice(0,12);
}
function getProfile(){ return LS.get(PROFILE_KEY, null); }
function setProfile(name){
  const old=getProfile();
  name=cleanName(name);
  if(!canRegisterName(name)) return null;
  const p={ name, createdAt: (old&&old.createdAt) || new Date().toISOString() };
  LS.set(PROFILE_KEY, p); return p;
}
function playerName(){ const p=getProfile(); return (p&&p.name) || 'ゲスト'; }


/* ---------- ランキング（オンライン＝Supabase または Firebase / 未設定＝端末内） ---------- */
function saveLocalBoard(entry){
  const b=LS.get(LBOARD_KEY, []);
  const ck = (entry.era||'')+'|'+(entry.mode||'')+'|'+(entry.param||0);
  const row=Object.assign({created_at:new Date().toISOString()}, entry);
  // 同じカテゴリの自分の記録は1件だけ＝高い方を残して上書き
  const idx=b.findIndex(x=> ((x.era||'')+'|'+(x.mode||'')+'|'+(x.param||0))===ck);
  if(idx>=0){ if((entry.score||0) > (b[idx].score||0)) b[idx]=row; }
  else b.push(row);
  b.sort((x,y)=>y.score-x.score);
  LS.set(LBOARD_KEY, b.slice(0,200));
}
function localBoard(){
  return LS.get(LBOARD_KEY, []).slice();
}
// ランキングのカテゴリ一致判定（単元 × モード × 秒数/問題数）
function matchCat(r, f){
  if(!f) return true;
  if(f.era!=null   && String(r.era)!==String(f.era)) return false;
  if(f.mode!=null  && String(r.mode)!==String(f.mode)) return false;
  if(f.param!=null && Number(r.param)!==Number(f.param)) return false;
  return true;
}
/* --- Supabase (PostgREST) --- */
async function sbInsert(entry){
  const r=await fetch(RC.supabaseUrl+'/rest/v1/'+RC.table, {
    method:'POST',
    headers:{'apikey':RC.supabaseKey,'Authorization':'Bearer '+RC.supabaseKey,'Content-Type':'application/json','Prefer':'return=minimal'},
    body: JSON.stringify(entry)
  });
  if(!r.ok) throw new Error('HTTP '+r.status);
}
async function sbFetch(){
  // score 降順でまとめて取得 → カテゴリ絞り込みは端末側で行う
  const url=RC.supabaseUrl+'/rest/v1/'+RC.table+'?select=name,score,subjectId,era,mode,param,acc,kpm,rank,created_at&order=score.desc&limit=500';
  const r=await fetch(url,{headers:{'apikey':RC.supabaseKey,'Authorization':'Bearer '+RC.supabaseKey}});
  if(!r.ok) throw new Error('HTTP '+r.status);
  return await r.json();
}

/* --- Firebase (Firestore REST API) --- */
function fbBase(){ return 'https://firestore.googleapis.com/v1/projects/'+RC.firebaseProjectId+'/databases/(default)/documents'; }
function fbVal(f){
  if(!f) return undefined;
  if('stringValue'    in f) return f.stringValue;
  if('integerValue'   in f) return Number(f.integerValue);
  if('doubleValue'    in f) return f.doubleValue;
  if('timestampValue' in f) return f.timestampValue;
  return undefined;
}
function fbRow(doc){ const fl=(doc&&doc.fields)||{}, o={}; for(const k in fl) o[k]=fbVal(fl[k]); return o; }
// ランキングのドキュメントID＝「プレイヤー×カテゴリ」で固定（1ユーザー1件・自己ベストで上書き）
function rankDocId(entry){
  const raw = getPlayerId()+'__'+(entry.subjectId||'')+'__'+(entry.mode||'')+'__'+(entry.param||0);
  return raw.replace(/[^A-Za-z0-9_-]/g,'_').slice(0,1400);
}
async function fbInsert(entry,session){
  const fields={
    name:      {stringValue: String(entry.name||'')},
    score:     {integerValue: String(entry.score|0)},
    subjectId: {stringValue: String(entry.subjectId||'')},
    era:       {stringValue: String(entry.era||'')},
    mode:      {stringValue: String(entry.mode||'')},
    param:     {integerValue: String(entry.param|0)},
    acc:       {integerValue: String(entry.acc|0)},
    kpm:       {integerValue: String(entry.kpm|0)},
    rank:      {stringValue: String(entry.rank||'')},
    created_at:{timestampValue: new Date().toISOString()},
  };
  const doc=rankDocId(entry);
  fields.runId={stringValue:session.id};
  const finish=runWrite(session.id,{...session.summary,doc},'finished');
  const path=RC.collection+'/'+doc;
  if(entry.name===CREATOR_NAME)return writeCreatorDocument(path,fields,[finish]);
  await rankCommit([finish,{update:{name:fbBase().split('/v1/')[1]+'/'+path,fields}}]);
}
async function fbFetch(filter){
  // 規模対策：カテゴリ（単元×モード×条件）で絞り、そのカテゴリの上位100件だけ取得。
  //  これで1回の表示で読む件数が「全体の最大500」→「そのカテゴリ最大100」に減る。
  //  ※ 複合インデックスが必要（era,mode,param 一致 + score 降順）。未作成時はエラー→端末内表示にフォールバック。
  const f=filter||{};
  let structuredQuery;
  if(f.era){
    structuredQuery={ from:[{collectionId:RC.collection}],
      where:{ compositeFilter:{ op:'AND', filters:[
        {fieldFilter:{field:{fieldPath:'era'},   op:'EQUAL', value:{stringValue:String(f.era)}}},
        {fieldFilter:{field:{fieldPath:'mode'},  op:'EQUAL', value:{stringValue:String(f.mode||'count')}}},
        {fieldFilter:{field:{fieldPath:'param'}, op:'EQUAL', value:{integerValue:String(f.param|0)}}},
      ]}},
      orderBy:[{field:{fieldPath:'score'}, direction:'DESCENDING'}], limit:100 };
  } else {
    structuredQuery={ from:[{collectionId:RC.collection}],
      orderBy:[{field:{fieldPath:'score'}, direction:'DESCENDING'}], limit:100 };
  }
  const r=await fetch(fbBase()+':runQuery?key='+RC.firebaseApiKey, {
    method:'POST', headers:Object.assign({'Content-Type':'application/json'}, await appCheckHeader()), body: JSON.stringify({structuredQuery})
  });
  if(!r.ok) throw new Error('HTTP '+r.status);
  const data=await r.json();
  return data.filter(d=>d.document).map(d=>({...fbRow(d.document),docId:d.document.name.split("/").pop()}));
}


// 全国ランキングに「登録ずみの自己ベスト」をカテゴリ（単元×条件）ごとに端末記録する。
// rankings は追加専用で重複削除できないため、自己ベスト更新時だけクラウド投稿して
// ボードが同一プレイヤーの低スコアで埋まる/肥大するのを抑える。
const SUBMITTED_BEST_KEY='tq_submitted_best_v1';
function catKeyOf(e){ return `${e.subjectId||''}__${e.mode||''}__${e.param||0}`; }
function submittedBestMap(){ return LS.get(SUBMITTED_BEST_KEY, {}); }
async function submitScore(entry,session){
  if(!(session instanceof TypingSession)||!session.matches(entry))
    return {ok:false,online:false,error:uncountedMessage};
  if(onlineReady && RC.provider==='firebase' && !await session.opening)
    return {ok:false,online:false,error:'プレイ開始を確認できませんでした。通信環境を確認してもう一度プレイしてください。'};
  await creatorInit;
  const v=validateRankEntry(entry);
  if(!v.ok) return {ok:false, online:false, error:v.reason};
  entry.name=cleanName(entry.name);
  LS.set('tq_last_submit_at', Date.now());
  if(onlineReady){
    const pb=submittedBestMap(), ck=catKeyOf(entry);
    // 自己ベスト未更新ならクラウド投稿はスキップ（端末内記録だけ残す）
    if(pb[ck]!=null && (entry.score|0)<=pb[ck]){
      saveLocalBoard(entry);
      return {ok:true, online:false, skipped:true, best:pb[ck]};
    }
    try{
      if(RC.provider==='supabase') await sbInsert(entry);
      else if(RC.provider==='firebase') await fbInsert(entry,session);
      saveLocalBoard(entry);   // 自分の記録は端末にも残す
      pb[ck]=Math.max(pb[ck]||0, entry.score|0); LS.set(SUBMITTED_BEST_KEY, pb);
      bustBoardCache();        // 登録直後は再取得して自分のスコアを反映
      return {ok:true, online:true};
    }catch(e){ if(String(e).includes('HTTP 403'))return {ok:false,online:false,error:'記録を確認できないため、ランキングには登録されませんでした。'}; if(entry.name===CREATOR_NAME)return {ok:false,online:false,error:'管理人の登録に失敗しました。認証と通信状況を確認してください。'}; saveLocalBoard(entry); return {ok:true, online:false, error:String(e)}; }
  }
  saveLocalBoard(entry);
  return {ok:true, online:false};
}
function validateRankEntry(entry){
  const now=Date.now();
  const last=LS.get('tq_last_submit_at', 0);
  if(last && now-last<8000) return {ok:false, reason:'連続投稿は少し待ってください。'};
  if(!entry || !cleanName(entry.name)) return {ok:false, reason:'名前を入力してください。'};
  if(!canRegisterName(cleanName(entry.name)))return {ok:false,reason:'この名前は予約されています。別の名前を選んでください。'};
  if(!Number.isFinite(entry.score) || entry.score<0 || entry.score>200000) return {ok:false, reason:'スコア値が不正です。'};
  if(!Number.isFinite(entry.acc) || entry.acc<0 || entry.acc>100) return {ok:false, reason:'正確率が不正です。'};
  if(!Number.isFinite(entry.kpm) || entry.kpm<0 || entry.kpm>1200) return {ok:false, reason:'KEYS/分が不正です。'};
  if(!['count','nenpyo','copy-v1','recall-v1','copy-v2','recall-v2','quiz-v1'].includes(entry.mode)) return {ok:false, reason:'条件が不正です。'};
  return {ok:true};
}
// ランキング表示のクライアントキャッシュ（カテゴリ別・短時間）。
//  カテゴリ切替や数分内の再表示で、同じ内容を何度もサーバから読まないようにする＝読み取り削減。
let _boardCache={};
const BOARD_TTL_MS=180000;   // 3分
function boardCacheKey(f){ return (f&&f.era||'')+'|'+(f&&f.mode||'')+'|'+(f&&f.param||0); }
function bustBoardCache(){ _boardCache={}; }
async function fetchBoard(filter){
  const pick = rows => rows.filter(r=>matchCat(r,filter)).sort((a,b)=>b.score-a.score).slice(0,100);
  if(onlineReady){
    const ck=boardCacheKey(filter), c=_boardCache[ck];
    if(c && (Date.now()-c.t)<BOARD_TTL_MS) return {online:true, rows:c.rows, cached:true};
    try{
      const raw = RC.provider==='supabase' ? await sbFetch() : await fbFetch(filter);
      const rows=pick(raw);
      _boardCache[ck]={t:Date.now(), rows};
      return {online:true, rows};
    }catch(e){ return {online:false, rows: pick(localBoard()), error:String(e)}; }
  }
  return {online:false, rows: pick(localBoard())};
}

// 練習用の人数の目安。実際の登録件数や利用統計とは独立。
function practiceSize(course, title) {
  if (course.startsWith('rika-')) {
    if (/^rika-[123]-(bio|chem|phys|earth)$/.test(course)) return 29;
    if (/flower|volcano|light|cells|fronts|ohms|heredity|solar-system|atom-ion/.test(course)) return 26;
    if (/mix|all|environment|cathode|technology/.test(course)) return 12;
    return 18;
  }
  if (/江戸幕府の成立|信長・秀吉の天下統一|鎌倉幕府の成立|聖徳太子|明治維新と新政府/.test(title)) return 35;
  if (/三大改革|鎖国への道|江戸幕府の滅亡|大化の改新|元寇|日露戦争|フランス革命|古代文明/.test(title)) return 29;
  if (/江戸の文化|身分制度|縄文|弥生|開国と不平等条約|大航海時代|日清戦争/.test(title)) return 23;
  if (/琉球とアイヌ|交通と商業|班田収授法|国境画定|社会不安/.test(title)) return 9;
  if (/^part:/.test(course)) return 14;
  // 英単語は学年・単元別。分割された単元は後半の参加者を少し減らす。
  const english = /^eitango-chu([123])-vocab-lesson(\d+)(?:-(\d+))?$/.exec(course);
  if (english) {
    const [, grade, lesson, part] = english;
    const lessons = {
      1: [null,34,29,26,24,21,15,18,13,23,18],
      2: [24,27,18,23,21,13,22,20],
      3: [19,26,23,14,16,12,11],
    };
    return (lessons[grade][lesson] ?? 16) - (Number(part)>1 ? 4 : 0);
  }
  if (course.startsWith('eitango-')) {
    if (course.includes('-vocab-forms-')) return 28;
    if (course.endsWith('-all')) return 10;
    return 15;
  }
  // 国内は北海道・東北から九州・沖縄、世界は東アジアからオセアニアの順。
  const flagPart = /^kokki-common-(\d+)$/.exec(course);
  if (flagPart) {
    const counts = [32,28,23,21];
    return counts[Number(flagPart[1]) - 1] ?? 14;
  }
  const region = /^(kenchou|chizu-nihon|kokki|chizu-sekai)-r(\d+)(?:-([12]))?$/.exec(course);
  if (region) {
    const byRegion = {
      kenchou: [23,31,19,26,15,21],
      'chizu-nihon': [27,29,18,24,16,20],
      kokki: [30,16,13,27,21,10,9,20,17,12],
      'chizu-sekai': [26,14,12,24,17,9,8,16,14,11],
    };
    return (byRegion[region[1]][region[2]] ?? 14) - (region[3] === '2' ? 2 : 0);
  }
  const sizes = {
    'all-history':30, people:34, 'edo-establishment':33, 'early-modern':31, bakumatsu:27,
    'meiji-early':25, 'warrior-kamakura':26, 'japanese-origins':24, 'history-basics':20,
    'ww2-japan':22, 'cold-war-era':11, 'showa-crisis':9, 'cleared-mix':10,
    'tenno-forward':21, 'tenno-reverse':12, 'souri-forward':25, 'souri-reverse':17,
    'graph-rank':29, 'graph-trade':23, 'graph-farm':24, 'graph-industry':13, 'graph-sector':16, 'graph-sea':11, 'graph-bar':17, 'graph-pie':19, 'graph-all':9,
    'genso-basic':32, 'genso-first':23, 'genso-all':12,
    'kenchou-all':34, 'kenchou-diff':24, 'chizu-nihon-all':29, 'chizu-sekai-all':18,
    'kokki-similar':25, 'shuto-first':34, 'shuto-tricky':21,
    'shuto-east':27, 'shuto-south':14, 'shuto-west':12, 'shuto-euw':24, 'shuto-eue':18,
    'shuto-afn':10, 'shuto-afs':8, 'shuto-amn':17, 'shuto-ams':15, 'shuto-oc':12,
    'kokki-common':32, 'kokki-all':24, 'shuto-common':27, 'shuto-all':19, 'chizu-sekai-common':25,
  };
  return sizes[course] ?? 14;
}

function quizPoints(good, count, millis) {
  // Wrong answers add 10 seconds to the bonus calculation, not the displayed time.
  const seconds = (millis / 1000 + 10 * (count - good)) / count;
  return good * 100 + Math.floor(60 * good * (good / count) ** 2 / Math.sqrt(seconds));
}

function practiceRivals(course, mode, count, years, title = "") {
  const people=['はると','美咲','そうた','ゆい','ひなた','悠真','あかり','りく','結菜','たくみ','さくら','翔太','みお','こうき','れん','七海','ゆうき','かえで','大和','あおい','健太','こころ','陽菜','なつき'];
  const handles=['もちまる','ねこ派','しろくま7','ぽてち','夜ふかしペンギン','からあげ部','そら豆','ラムネ。','寝ぐせ王','ゆずぽん','くろねこ','おにぎり侍','ぱんだ丸','まっちゃラテ','カピバラ好き','たまごやき'];
  const initials=['K.T','R.S','Y.K','H.M','T.N','M.I','S.A','A.O','RK','YU','KH','N.S','M.K','T.Y','R.H','k.s'];
  const casual=['あああ','あいう','aaa','あ','てすと','名無し','123','あいうえお','んんん','abc','ほげ','。。。'];

  let seed = 17;
  for (const ch of course + '|' + mode + '|' + count) seed = (Math.imul(seed,31) + ch.charCodeAt(0)) >>> 0;
  const random = () => ((seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 4294967296);
  const draw = pool => pool.splice(Math.floor(random() * pool.length), 1)[0];
  const hidden = mode === 'recall-v2';
  const factor = (hidden ? .82 : 1) * (count > 30 ? .65 : count > 10 ? .84 : 1);
  // 名前の候補数を超えないよう、8人分の配分を最大5組にする。
  const size = years ? years.length : Math.min(40, Math.max(5, Math.round(practiceSize(course, title)*factor) + Math.floor(random()*7)-3));
  const mix = [people,handles,initials,people,casual,handles,people,initials];
  const names = Array.from({length:size}, (_,i) => draw(mix[i % mix.length]));
  // 人数にかかわらず先頭の目標は同じ水準にし、中間の点差をばらつかせる。
  const pace = course.startsWith('genso-') ? .55 : 1;
  return Array.from({length:size}, (_,i) => {
    const name = draw(names);
    if (years) return { name, score: years[i] };
    const t = i === 0 ? 0 : (i - random()*.8)/(size-1);
    if (mode === 'quiz-v1') {
      const good = Math.max(1, Math.round(count * (1 - t * .67)));
      const average = Math.round(1450 + random() * 1850 + t * 5500);
      return {name, score:quizPoints(good, count, average * count)};
    }
    const kpm = Math.round((132 - 90*t + random()*6) * pace * (hidden ? .84 : 1));
    const recalled = Math.round(count * (.94 - t*.59));
    const acc = Math.round(98 - 7*t - random()*2);
    return {name, score:typingResult(hidden, recalled, count, acc, kpm).score};
  });
}

function showPracticeBoard(anchor, course, mode, count, score, years = null, format = n => n+'点', title = '') {
  const id = anchor.id + '-practice';
  let panel = document.getElementById(id);
  if (!panel) {
    panel = document.createElement('details');
    panel.id = id;
    panel.className = 'panel practice-ranking';
    anchor.before(panel);
  }
  const rows = practiceRivals(course, mode, count, years, title);
  rows.unshift({name:creatorReady && playerName()===CREATOR_NAME ? CREATOR_NAME+CREATOR_BADGE : 'あなた', score, me:true});
  rows.sort((a,b) => b.score-a.score);
  const pos = rows.findIndex(r=>r.me);
  const target = rows[pos-1];
  const goal = !target ? 'トップ達成！' : years ? '次の目標は'+format(target.score) : 'あと'+(target.score-score+1)+'点で上の記録を突破';
  panel.open = true;
  panel.innerHTML = '<summary>練習ランキング　'+(pos+1)+'位 / '+rows.length+'人</summary>'
    + '<p>'+goal+'</p>';
  const renderRows = expanded => {
    panel.querySelectorAll('div,button').forEach(el=>el.remove());
    let omitted = false;
    rows.forEach((row,i)=>{
      if (!expanded && rows.length>10 && i>=3 && Math.abs(i-pos)>2) {
        if (!omitted && i<pos) panel.insertAdjacentHTML('beforeend','<div class="gap">⋮</div>');
        omitted = true;
        return;
      }
      panel.insertAdjacentHTML('beforeend','<div class="'+(row.me?'personal':'')+'"><span>'+placeAt(rows,i)+'位</span><b>'+row.name+'</b><span>'+format(row.score)+'</span></div>');
    });
    if (rows.length<=10) return;
    const btn=document.createElement('button');
    btn.type='button';
    btn.textContent=expanded?'表示を戻す':'全員の順位を見る（'+rows.length+'人）';
    btn.setAttribute('aria-expanded',String(expanded));
    btn.onclick=()=>{
      renderRows(!expanded);
      if(expanded) panel.scrollIntoView({block:'nearest'});
      panel.querySelector('button').focus({preventScroll:true});
    };
    panel.appendChild(btn);
  };
  renderRows(false);
}
