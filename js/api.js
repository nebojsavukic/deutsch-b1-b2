/* Veza sa bazom. Ključ ispod je javan; pristup podacima ograničava sama baza. */
const SB_URL='https://yovprhtuwfxkdijketyu.supabase.co',SB_KEY='sb_publishable_ex70OHDTAgyuhMazShalZg_-F8fQmog';
const sb=supabase.createClient(SB_URL,SB_KEY,{auth:{detectSessionInUrl:false}});
const nickKey=s=>s.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
async function nickMail(n){const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(nickKey(n)));
 return'u'+[...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,40)+'@players.invalid'}

// poziv funkcije "account"; baca Error sa oznakom greške (e_...)
async function account(body){
 const {data,error}=await sb.functions.invoke('account',{body});
 if(!error)return data;
 let code='net';try{code=(await error.context.json()).error}catch(e){}
 throw new Error(UI['e_'+code]?code:'net')}
async function signIn(nick,password){
 const {data,error}=await sb.auth.signInWithPassword({email:await nickMail(nick),password});
 if(error)throw new Error(error.code==='invalid_credentials'?'login':error.status===429?'too_many':'net');
 const uid=data.user.id;
 // reči sačuvane bez naloga dodaju se onima sa naloga
 const guestWords=S.user?[]:S.saved;
 if(S.user!==uid){S.user=uid;S.done={};S.saved=[];S.dirty=false}
 S.nick=nick.trim();save();
 await refreshMe();
 const add=guestWords.filter(w=>!S.saved.includes(w));
 if(add.length){S.saved=[...add,...S.saved];savedChanged();onMe()}
 flush()}
// spisak reči se šalje ceo; dirty ostaje dok baza ne potvrdi
let savedRev=0,pushing=null;
function savedChanged(){savedRev++;S.dirty=true;save();pushSaved()}
// jedno slanje u isto vreme, inače stariji spisak može da stigne posle novijeg
function pushSaved(){return pushing||=(async()=>{
 while(S.user&&S.dirty){
  const rev=savedRev,{error}=await sb.rpc('set_saved',{words:S.saved});
  if(error)break;
  if(rev===savedRev){S.dirty=false;save()}
 }})().finally(()=>{pushing=null})}
// ulazak samo sa imenom; ključ se pamti dok prijava ne uspe, da ime ne ostane zauzeto posle prekida veze
async function join(nick){
 if(S.pend?.nick!==nick){S.pend={nick,key:(await account({action:'join',nick})).key};save()}
 await signIn(nick,S.pend.key);delete S.pend;save()}
// vreme u aplikaciji: jednom u minutu, samo dok je na ekranu i neko je koristi
let touched=Date.now();
for(const e of['pointerdown','keydown','scroll'])addEventListener(e,()=>{touched=Date.now()},{passive:true,capture:true});
const ping=active=>{if(S.user&&document.visibilityState==='visible')sb.rpc('ping',{active}).then(()=>{})};
setInterval(()=>{if(Date.now()-touched<180000)ping(true)},60000);
addEventListener('visibilitychange',()=>ping(false));
function forget(){S.user=null;S.admin=false;delete S.secured;S.nick='';S.pts=0;S.streak=0;S.done={};S.miss={};S.saved=[];S.dirty=false;save();render()}
async function signOut(){await sb.auth.signOut({scope:'local'});forget()}
function takeMe(m,rev){if(!m)return;S.nick=m.nick;S.admin=!!m.admin;S.secured=m.secured;S.pts=m.points;S.streak=m.streak;if(!S.dirty&&rev===savedRev)S.saved=m.saved;m.done.forEach(k=>S.done[k]=1);save();onMe()}
async function refreshMe(){if(!S.user)return;await pushSaved();const rev=savedRev,{data,error}=await sb.rpc('my_stats');if(error)return;if(data)takeMe(data,rev);else await signOut()}

/* Red za slanje: vežbe urađene bez interneta ili pre prijave čekaju ovde. */
const QKEY='deB1B2q',waiters={};
const readQ=()=>{try{return JSON.parse(localStorage.getItem(QKEY))||[]}catch(e){return[]}};
const writeQ=q=>{try{localStorage.setItem(QKEY,JSON.stringify(q))}catch(e){}};
function score(item,mistakes){
 const id=crypto.randomUUID();
 writeQ([...readQ(),{id,item,mistakes,user:S.user}].slice(-300));
 if(!S.user)return Promise.resolve('guest');
 return new Promise(ok=>{waiters[id]=ok;setTimeout(()=>settle(id,'offline'),8000);flush()})}
function settle(id,r){const f=waiters[id];if(f){delete waiters[id];f(r)}}
let busy=false,again=false;
async function flush(){
 if(busy){again=true;return}
 if(!S.user)return;
 busy=true;
 try{for(;;){
  const uid=S.user,batch=readQ().filter(x=>!x.user||x.user===uid).slice(0,50);
  if(!uid||!batch.length)break;
  const rev=savedRev,{data,error}=await sb.rpc('submit_attempts',{batch:batch.map(({id,item,mistakes})=>({id,item,mistakes}))});
  if(error){batch.forEach(x=>settle(x.id,'offline'));if(/no_profile/.test(error.message))await signOut();break}
  const sent=new Set(batch.map(x=>x.id));writeQ(readQ().filter(x=>!sent.has(x.id)));
  data.results.forEach(r=>settle(r.id,r));takeMe(data.me,rev);
  if(data.bonus)toast(`${t('bonus')} +${data.bonus}`);
 }}finally{busy=false;if(again){again=false;flush()}}}
addEventListener('online',()=>{pushSaved();flush()});
