'use strict';
// 1プレイの入力間隔のみ集計する。キーの内容・時刻は保存も送信もしない。
class TypingSession {
  constructor() {
    this.excluded = navigator.webdriver === true;
    this.previous = null;
    this.gaps = [];
  }

  observe(event) {
    if (this.excluded) return;
    if (!event.isTrusted) {
      this.excluded = true;
      return;
    }
    const now = event.timeStamp;
    const gap = this.previous === null ? null : now - this.previous;
    this.previous = now;
    if (gap === null || gap < 0) return;
    // 単発の同時押しや短い連打は判定しない。
    this.gaps.push(gap);
    if (this.gaps.length > 32) this.gaps.shift();
    const recent = this.gaps.slice(-16);
    const burst = recent.length === 16 && recent.reduce((a,b) => a+b, 0) < 320;
    const clockwork = this.gaps.length === 32 && Math.max(...this.gaps) - Math.min(...this.gaps) <= 3;
    if (burst || clockwork) this.excluded = true;
  }
}
const uncountedMessage = '自動入力の可能性があるため、この回は記録されません。';

// 各教科のスコアとランキング。旧 count の記録とは分ける。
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
  firebaseProjectId:'', firebaseApiKey:'', collection:'rankings', adminNames:[],
  appId:'', recaptchaSiteKey:'', adminUnlockHash:''}, window.RANKING_CONFIG||{});
// 手元で確認するときは、本番のランキングや記録に送らない（端末内だけで動く）
if(localGame) RC.provider='local';

/* ---------- 管理人ロック解除（なりすまし防止） ----------
   adminNames は「予約語」。一般ユーザーは設定できない（saveNameModalで弾く）。
   管理人本人は ?admin=（コード）でアクセスすると、その端末で解除フラグが立つ。
   平文コードはソースに無く、SHA-256 ハッシュで照合する。 */
const ADMIN_UNLOCK_KEY='tq_admin_unlock_v1';
function isAdminUnlocked(){ return LS.get(ADMIN_UNLOCK_KEY, 0)===1; }
async function _sha256hex(s){
  try{
    const buf=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
  }catch(e){ return ''; }
}
(async ()=>{
  try{
    const m=/[?&]admin=([^&]+)/.exec(location.search);
    if(!m || !RC.adminUnlockHash) return;
    const code=decodeURIComponent(m[1]);
    const h=await _sha256hex(code);
    if(h && h===String(RC.adminUnlockHash).toLowerCase()){
      LS.set(ADMIN_UNLOCK_KEY, 1);
      try{ alert('管理人モードをこの端末で有効にしました。予約名が使えます。'); }catch(e){}
    }
    // URL から admin パラメータを消す（コードが履歴/共有に残らないように）
    try{ const u=new URL(location.href); u.searchParams.delete('admin'); history.replaceState(null,'',u.toString()); }catch(e){}
  }catch(e){}
})();
// 名前が予約語（管理人名）か。未解除の端末では使用禁止にする。
function isReservedName(name){
  const list=Array.isArray(RC.adminNames)?RC.adminNames:[];
  const n=(name||'').trim();
  return n!=='' && list.some(a=>String(a).trim()===n);
}
// ランキングで「管理人」マークを付ける名前（ranking-config.js の adminNames で設定）
function isAdminName(name){
  const list=Array.isArray(RC.adminNames)?RC.adminNames:[];
  const n=(name||'').trim();
  return list.some(a=>String(a).trim()===n && n!=='');
}
const onlineReady =
  (RC.provider==='supabase' && !!RC.supabaseUrl && !!RC.supabaseKey) ||
  (RC.provider==='firebase' && !!RC.firebaseProjectId && !!RC.firebaseApiKey);

/* ---------- App Check（不正書き込み・コスト悪用の抑止） ----------
   ranking-config.js の recaptchaSiteKey と appId を設定すると有効化。
   未設定なら完全に無効＝従来どおり書き込めます。
   Firestore で App Check を「適用（Enforce）」する前に、このコードを本番反映し、
   App Check の指標が緑（成功）になったのを確認してから適用してください。 */
let _acReady=false;
function _loadScript(src){ return new Promise((res,rej)=>{ const s=document.createElement('script'); s.src=src; s.async=true; s.onload=res; s.onerror=rej; document.head.appendChild(s); }); }
const appCheckInit = (async ()=>{
  try{
    if(RC.provider!=='firebase' || !RC.recaptchaSiteKey || !RC.appId || !RC.firebaseApiKey) return;
    await _loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
    await _loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check-compat.js');
    if(!window.firebase) return;
    firebase.initializeApp({ apiKey:RC.firebaseApiKey, projectId:RC.firebaseProjectId, appId:RC.appId });
    firebase.appCheck().activate(RC.recaptchaSiteKey, true);   // true=トークン自動更新
    _acReady=true;
  }catch(e){ /* 読み込み失敗時は素通り（適用OFFなら従来どおり動く） */ }
})();
// Firestore REST 各呼び出しに付ける App Check ヘッダ（無効時は空オブジェクト）
async function appCheckHeader(){
  try{
    await appCheckInit;
    if(!_acReady || !window.firebase || !firebase.appCheck) return {};
    const t=await firebase.appCheck().getToken(false);
    return (t && t.token) ? {'X-Firebase-AppCheck': t.token} : {};
  }catch(e){ return {}; }
}

const LS = {
  get(k,d){ try{ const v=localStorage.getItem(k); return v==null? d : JSON.parse(v); }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} },
};
const PROFILE_KEY='tq_profile_v1', STATS_KEY='tq_stats_v1', HIST_KEY='tq_history_v1', LBOARD_KEY='tq_localboard_v1', CFG_KEY='tq_cfg_v1', PID_KEY='tq_pid_v1', SETTINGS_OPEN_KEY='tq_settings_open_v1';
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
async function fbInsert(entry){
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
  // 固定IDに PATCH（upsert）＝同じ人の同じカテゴリは1件のまま上書き更新
  const url=fbBase()+'/'+RC.collection+'/'+encodeURIComponent(rankDocId(entry))+'?key='+RC.firebaseApiKey;
  const r=await fetch(url, {
    method:'PATCH', headers:Object.assign({'Content-Type':'application/json'}, await appCheckHeader()), body: JSON.stringify({fields})
  });
  if(!r.ok) throw new Error('HTTP '+r.status);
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
  return data.filter(d=>d.document).map(d=>fbRow(d.document));
}


// 全国ランキングに「登録ずみの自己ベスト」をカテゴリ（単元×条件）ごとに端末記録する。
// rankings は追加専用で重複削除できないため、自己ベスト更新時だけクラウド投稿して
// ボードが同一プレイヤーの低スコアで埋まる/肥大するのを抑える。
const SUBMITTED_BEST_KEY='tq_submitted_best_v1';
function catKeyOf(e){ return `${e.subjectId||''}__${e.mode||''}__${e.param||0}`; }
function submittedBestMap(){ return LS.get(SUBMITTED_BEST_KEY, {}); }
async function submitScore(entry){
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
      else if(RC.provider==='firebase') await fbInsert(entry);
      saveLocalBoard(entry);   // 自分の記録は端末にも残す
      pb[ck]=Math.max(pb[ck]||0, entry.score|0); LS.set(SUBMITTED_BEST_KEY, pb);
      bustBoardCache();        // 登録直後は再取得して自分のスコアを反映
      return {ok:true, online:true};
    }catch(e){ saveLocalBoard(entry); return {ok:true, online:false, error:String(e)}; }
  }
  saveLocalBoard(entry);
  return {ok:true, online:false};
}
function validateRankEntry(entry){
  const now=Date.now();
  const last=LS.get('tq_last_submit_at', 0);
  if(last && now-last<8000) return {ok:false, reason:'連続投稿は少し待ってください。'};
  if(!entry || !cleanName(entry.name)) return {ok:false, reason:'名前を入力してください。'};
  if(!Number.isFinite(entry.score) || entry.score<0 || entry.score>200000) return {ok:false, reason:'スコア値が不正です。'};
  if(!Number.isFinite(entry.acc) || entry.acc<0 || entry.acc>100) return {ok:false, reason:'正確率が不正です。'};
  if(!Number.isFinite(entry.kpm) || entry.kpm<0 || entry.kpm>1200) return {ok:false, reason:'KEYS/分が不正です。'};
  if(!['count','nenpyo','copy-v1','recall-v1','copy-v2','recall-v2'].includes(entry.mode)) return {ok:false, reason:'条件が不正です。'};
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
