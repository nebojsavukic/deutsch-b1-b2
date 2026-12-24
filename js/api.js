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
 if(S.user!==uid){S.user=uid;S.done={}}
 S.nick=nick.trim();save();
 await refreshMe();flush()}
function forget(){S.user=null;S.nick='';S.pts=0;S.streak=0;S.done={};S.miss={};save();onMe()}
async function signOut(){await sb.auth.signOut({scope:'local'});forget()}
function takeMe(m){if(!m)return;S.nick=m.nick;S.pts=m.points;S.streak=m.streak;m.done.forEach(k=>S.done[k]=1);save();onMe()}
async function refreshMe(){if(!S.user)return;const {data,error}=await sb.rpc('my_stats');if(error)return;if(data)takeMe(data);else await signOut()}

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
  const {data,error}=await sb.rpc('submit_attempts',{batch:batch.map(({id,item,mistakes})=>({id,item,mistakes}))});
  if(error){batch.forEach(x=>settle(x.id,'offline'));if(/no_profile/.test(error.message))await signOut();break}
  const sent=new Set(batch.map(x=>x.id));writeQ(readQ().filter(x=>!sent.has(x.id)));
  data.results.forEach(r=>settle(r.id,r));takeMe(data.me);
  if(data.bonus)toast(`${t('bonus')} +${data.bonus}`);
 }}finally{busy=false;if(again){again=false;flush()}}}
addEventListener('online',()=>flush());
