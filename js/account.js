/* ---------- RANG LISTA ---------- */
let kPer='week',kSeq=0;
PAGES.rank={tab:'/rank',up:'/',title:()=>t('tRank'),html:()=>`<p class="mut">${t('kP')}</p>${S.user?`<div class="bar">${[['week','week'],['month','month'],['all','ever']].map(([k,u])=>btn('per',k,t(u),'chipbtn',`aria-pressed="${k===kPer}"`)).join('')}</div>`:''}
 <div id="kBody" aria-live="polite">${S.user?`<p class="mut">${t('loading')}</p>`:`<div class="card"><p>${esc(t('kGuest'))}</p><div class="rowbtns">${btn('name','',t('hiL'))}</div></div>`}</div>
 <details class="how"><summary>${t('kHow')}</summary><ul>${t('rules').map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`,after:()=>{if(S.user)loadRank()}};
async function loadRank(){
 const n=++kSeq;await flush();
 const {data,error}=await sb.rpc('leaderboard',{period:kPer});
 if(n!==kSeq||page!=='rank'||!S.user)return;
 if(error){$('kBody').innerHTML=`<p>${esc(t('kErr'))}</p>${btn('reload','',t('retry'))}`;return}
 if(!data.length){$('kBody').innerHTML=`<p>${esc(t('kEmpty'))}</p>`;return}
 $('kBody').innerHTML=`<table class="rk"><thead><tr><th>#</th><th>${t('kNick')}</th><th>${t('kPts')}</th><th>${t('kAcc')}</th><th>${t('kStr')}</th></tr></thead><tbody>`+
  data.map((r,i)=>`${i===10?'<tr class="gap"><td colspan="5">…</td></tr>':''}<tr class="${r.place<=3?'top3':''}${r.me?' me':''}"><td>${r.place}</td><td>${esc(r.nick)}${r.me?` <span class="pill">${t('you')}</span>`:''}</td><td>${r.points}</td><td>${r.first_try}%</td><td>${r.streak}</td></tr>`).join('')+'</tbody></table>'+(data.some(r=>r.me)?'':`<p class="mut">${t('kMe')}</p>`)}
ACT.per=k=>{kPer=k;render()};ACT.reload=()=>render();ACT.dlg=m=>openDlg(m);

/* ---------- PREGLED ZA ADMINA: podatke daje baza, i to samo nalogu koji je u njoj upisan kao admin ---------- */
let aSort='seen',aRows=null;
PAGES.admin={tab:'/',up:'/',ok:()=>S.admin,title:()=>t('aT'),html:()=>`<div id="aBody"><p class="mut">${t('loading')}</p></div>`,after:async()=>{
 const {data,error}=await sb.rpc('admin_usage');if(page!=='admin')return;
 if(error){$('aBody').innerHTML=`<p>${esc(t('kErr'))}</p>${btn('reload','',t('retry'))}`;return}
 aRows=data;drawAdmin()}};
const dur=m=>m<60?`${m} ${t('minS')}`:`${m/60|0} ${t('hS')} ${m%60} ${t('minS')}`;
const day=x=>{const d=new Date(x),n=Math.round((new Date().setHours(0,0,0,0)-new Date(x).setHours(0,0,0,0))/864e5);return n<1?t('now')+' '+d.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'}):n<2?t('yday'):d.toLocaleDateString('de-DE')};
function drawAdmin(){
 const sum=f=>aRows.reduce((a,r)=>a+f(r),0),kn={story:'tRead',order:'tOrder',tense:'tTense',gram:'tGram'};
 const key={seen:r=>Date.parse(r.seen),min:r=>r.min_week*1e6+r.min,ex:r=>r.ex_week*1e6+r.ex}[aSort];
 $('aBody').innerHTML=`<div class="stats four">${[[aRows.length,'aAll'],[sum(r=>+r.today),'aToday'],[sum(r=>r.min_week),'aMinW'],[sum(r=>r.ex_week),'aExW']].map(([n,k])=>`<div><b>${n}</b><span>${t(k)}</span></div>`).join('')}</div>
 <div class="bar scroll">${[['seen','aSeen'],['min','aMin'],['ex','aEx']].map(([k,l])=>btn('aSort',k,t(l),'chipbtn',`aria-pressed="${aSort===k}"`)).join('')}</div>
 ${aRows.slice().sort((a,b)=>key(b)-key(a)).map(r=>{const mx=Math.max(1,...r.last14);return`<details class="usr"><summary><span><b>${esc(r.nick)}</b><small>${t('aSeen')}: ${day(r.seen)}</small></span><span class="un"><b>${dur(r.min_week)}</b><small>${r.ex_week} ${t('exS')}</small></span></summary>
 <dl>${[[t('aTot'),dur(r.min)],[t('aEx'),r.ex],[t('kPts'),r.points],[t('kAcc'),r.first+'%'],[t('aDays'),r.days],[t('streak'),r.streak],[t('aJoined'),new Date(r.joined).toLocaleDateString('de-DE')],...Object.entries(r.kinds).map(([k,n])=>[kn[k]?t(kn[k]):'der, die, das',n])].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
 <p class="mut">${t('a14')}</p><div class="b14">${r.last14.map(m=>`<span><small>${m||''}</small><i style="height:${m/mx*56}px"></i></span>`).join('')}</div></details>`}).join('')}
 <p class="mut">${t('aNote')}</p>`}
ACT.aSort=k=>{aSort=k;drawAdmin()};

/* ---------- NALOG ---------- */
let mode='',lastCode='',noName=false,hiName=''; // noName: rad bez imena dok nema interneta
// prvi korak: ime, pa odmah učenje
PAGES.hello={ok:()=>false,title:()=>'',html:()=>`${langBar()}<form id="hiF" class="card"><h1>${t('hiH')}</h1><p>${t('hiP')}</p>
 <label class="f" for="hiN">${t('hiL')}</label><input id="hiN" name="nick" autocomplete="given-name" autocapitalize="words" enterkeyhint="go" minlength="2" maxlength="20" required value="${esc(hiName)}">
 <div class="feedback no" id="hiE" role="alert"></div><button class="btn acc wide">${t('hiB')}${ic('right')}</button><button type="button" class="btn alt wide" id="hiS" hidden>${t('hiSkip')}</button>
 <p class="mut">${t('hiNote')}</p>${btn('dlg','login',t('haveAcc'),'lnk','type="button"')}</form>`,after:()=>{
 $('hiN').oninput=e=>{hiName=e.target.value};
 $('hiS').onclick=()=>{noName=true;render()};
 $('hiF').onsubmit=async e=>{e.preventDefault();const b=e.target.querySelector('.btn');b.disabled=true;$('hiE').textContent='';
  try{await join($('hiN').value.trim().replace(/\s+/g,' '));hiName='';ping(false);render();scrollTo(0,0)}
  catch(x){if($('hiE')){$('hiE').textContent=t(UI['e_'+x.message]?'e_'+x.message:'e_net');$('hiS').hidden=x.message!=='net';b.disabled=false}}}}};
ACT.name=()=>{noName=false;render();scrollTo(0,0)};
function toast(x,act,fn){const e=$('toast');e.textContent=x;if(act){const b=document.createElement('button');b.textContent=act;b.onclick=()=>{e.hidden=true;fn()};e.append(b)}e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,act?6000:3000)}
function openDlg(m){mode=m;drawDlg();if(!$('dlg').open)$('dlg').showModal();const i=$('dlgBody').querySelector('input');if(i)i.focus()}
function closeDlg(){$('dlg').close()}
const field=(n,label,type,ac,hint)=>`<div><label class="f" for="f_${n}">${t(label)}</label><input id="f_${n}" name="${n}" type="${type}" autocomplete="${ac}" autocapitalize="none" required${n==='nick'?' minlength="2" maxlength="20"':''}${ac==='new-password'?' minlength="8"':''}>${hint?`<span class="mut" style="font-size:14px">${t(hint)}</span>`:''}</div>`;
function drawDlg(){
 const h=x=>`<h3 id="dlgH">${x}</h3>`,lnk=(m,k)=>`<button type="button" class="lnk" data-m="${m}">${t(k)}</button>`;
 const form=(btn,f,links)=>`<form id="accF">${f}<div class="feedback no" id="accE" role="alert"></div><button class="btn">${t(btn)}</button></form><div class="links">${links}${lnk('close','close')}</div>`;
 $('dlgBody').innerHTML=
 mode==='login'?h(t('login'))+form('login',field('nick','nick','text','username')+field('password','pass','password','current-password'),lnk('reset','forgot')):
 mode==='secure'?h(t('secB'))+`<p>${t('secP')}</p>`+form('secB',`<input name="nick" autocomplete="username" value="${esc(S.nick)}" hidden>`+field('password','pass','password','new-password','passH'),''):
 mode==='reset'?h(t('resetH'))+form('resetB',field('nick','nick','text','username')+field('code','codeL','text','off')+field('password','passN','password','new-password','passH'),lnk('login','login')):
 mode==='code'?h(t('codeH'))+`<p style="margin:0">${t('codeP')}</p><div class="code">${esc(lastCode)}</div><div class="rowbtns"><button class="btn alt" data-m="copy">${t('copy')}</button><button class="btn" data-m="close">${t('codeOk')}</button></div>`:
 mode==='install'?h(t('install'))+instSteps():
 h(esc(S.nick))+`<p>${t('accP')}: <b>${S.pts}</b></p>${S.secured===false?`<p>${t('secP')}</p>`:''}<div class="rowbtns">${S.secured===false?`<button class="btn acc" data-m="secure">${t('secB')}</button>`:`<button class="btn alt" data-m="logout">${t('logout')}</button>`}<button class="btn" data-m="close">${t('close')}</button></div><button class="lnk bad" data-m="del" style="margin-top:14px">${t('delAcc')}</button><div class="feedback no" id="accE" role="alert"></div>`}
$('dlgBody').addEventListener('submit',async e=>{
 e.preventDefault();const f=e.target,b=f.querySelector('.btn'),d=Object.fromEntries(new FormData(f)),m=mode;
 $('accE').textContent='';b.disabled=true;
 try{
  if(m!=='login')lastCode=(await account({action:m,...d})).code;
  // nalog postoji i ako prijava odmah posle toga ne uspe, pa se kod prikazuje u svakom slučaju
  try{await signIn(d.nick,d.password)}catch(x){if(m==='login')throw x}
  ping(false);render();
  if(m==='login')closeDlg();else openDlg('code');
 }catch(x){if(!UI['e_'+x.message])console.error(x);$('accE').textContent=t(UI['e_'+x.message]?'e_'+x.message:'e_net')}
 b.disabled=false});
$('dlgBody').addEventListener('click',async e=>{
 const b=e.target.closest('[data-m]');if(!b)return;const m=b.dataset.m;
 if(m==='close')closeDlg();
 else if(m==='copy'){try{await navigator.clipboard.writeText(lastCode);toast(t('codeCopied'));b.textContent='✓ '+t('copy')}catch(x){getSelection().selectAllChildren($('dlgBody').querySelector('.code'))}}
 else if(m==='logout'){await signOut();closeDlg()}
 else if(m==='del'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent=t('delSure');return}
  b.disabled=true;try{await account({action:'delete'});await signOut();closeDlg()}catch(x){$('accE').textContent=t('e_net');b.disabled=false}}
 else openDlg(m)});
$('dlg').addEventListener('cancel',e=>{if(mode==='code')e.preventDefault()});
$('dlg').addEventListener('close',()=>{lastCode=''});
$('accBtn').onclick=()=>S.user?openDlg('account'):ACT.name();
// posle promene bodova ili prijave osveži strane koje prikazuju napredak; vežbe se ne diraju usred rada
function onMe(){stats();if(page==='hello'&&S.user)return render();if(['home','words','read','ex','gram'].includes(page)||page==='rank'&&!busy){const y=scrollY;render();scrollTo(0,y)}}

/* ---------- INSTALACIJA I DELJENJE ---------- */
let instEv=null;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e});
addEventListener('appinstalled',()=>{instEv=null;toast(t('instDone'))});
// uputstvo za uređaj na kom je korisnik, ostali su ispod
function instSteps(){
 const ua=navigator.userAgent,me=/iPhone|iPad/.test(ua)||/Mac/.test(ua)&&navigator.maxTouchPoints>1?'Ios':/Android/.test(ua)?'And':'Pc';
 const ol=k=>`<ol class="steps">${t('st'+k).map(x=>`<li>${x}</li>`).join('')}</ol>`;
 return`${me==='Ios'&&S.user&&S.secured===false?`<div class="note"><p>${t('secIos')}</p><button class="btn acc" data-m="secure">${t('secB')}</button></div>`:''}<p><b>${t('inst'+me)}</b></p>${ol(me)}<div class="rowbtns">${btn('copyL','',t('copyL'),'btn alt')}<button class="btn" data-m="close">${t('close')}</button></div>
 <details class="how"><summary>${t('instOther')}</summary>${['Ios','And','Pc'].filter(k=>k!==me).map(k=>`<p><b>${t('inst'+k)}</b></p>${ol(k)}`).join('')}</details>`}
ACT.copyL=async(v,b)=>{try{await navigator.clipboard.writeText(location.origin+location.pathname);b.textContent='✓ '+t('copied')}catch(e){}};
ACT.install=async()=>{if(!instEv){openDlg('install');return}const e=instEv;instEv=null;e.prompt()};
ACT.share=async()=>{const url=location.origin+location.pathname;
 try{if(navigator.share)await navigator.share({title:'Deutsch B1–B2',url});else{await navigator.clipboard.writeText(url);toast(t('copied'))}}catch(e){}};
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');

/* ---------- START ---------- */
sb.auth.onAuthStateChange(ev=>{if(ev==='SIGNED_OUT'&&S.user)setTimeout(forget)});
// jedan korak ispod prve strane, da „nazad“ na telefonu ne izbaci iz aplikacije
if(history.state?.n===undefined){const h=location.hash||'#/';history.replaceState({guard:1},'','#/');history.pushState({n:0},'',h)}
render();
refreshMe().then(flush).then(()=>ping(false));
