/* ---------- RANG LISTA ---------- */
let kPer='week',kSeq=0;
async function loadRank(){
 const PS=[['week','week'],['month','month'],['all','ever']],n=++kSeq;
 $('kPeriod').innerHTML=PS.map(([k,u])=>`<button class="chipbtn" aria-pressed="${k===kPer}" data-p="${k}">${t(u)}</button>`).join('');
 $('kPeriod').hidden=!S.user;
 $('kRules').innerHTML=t('rules').map(x=>`<li>${esc(x)}</li>`).join('');
 if(!S.user){$('kBody').innerHTML=`<div class="card"><p style="margin:0 0 14px">${esc(t('kGuest'))}</p><div class="rowbtns"><button class="btn" data-open="signup">${t('signup')}</button><button class="btn alt" data-open="login">${t('login')}</button></div></div>`;return}
 if(!$('kBody').querySelector('.rk'))$('kBody').innerHTML=`<p class="mut">${t('loading')}</p>`;
 await flush();
 const {data,error}=await sb.rpc('leaderboard',{period:kPer});
 if(n!==kSeq)return;
 if(error){$('kBody').innerHTML=`<p>${esc(t('kErr'))}</p><button class="btn" data-retry>${t('retry')}</button>`;return}
 if(!data.length){$('kBody').innerHTML=`<p>${esc(t('kEmpty'))}</p>`;return}
 $('kBody').innerHTML=`<table class="rk"><thead><tr><th>#</th><th>${t('kNick')}</th><th>${t('kPts')}</th><th>${t('kAcc')}</th><th>${t('kStr')}</th></tr></thead><tbody>`+
  data.map(r=>`<tr class="${r.place<=3?'top3':''}${r.me?' me':''}"><td>${r.place}</td><td>${esc(r.nick)}${r.me?` <span class="pill">${t('you')}</span>`:''}</td><td>${r.points}</td><td>${r.first_try}%</td><td>${r.streak}</td></tr>`).join('')+'</tbody></table>'}
$('kPeriod').addEventListener('click',e=>{const b=e.target.closest('button');if(b){kPer=b.dataset.p;loadRank()}});
$('kBody').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.open)openDlg(b.dataset.open);else loadRank()});

/* ---------- NALOG ---------- */
let mode='',lastCode='';
function toast(x){const e=$('toast');e.textContent=x;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,3500)}
function openDlg(m){mode=m;drawDlg();if(!$('dlg').open)$('dlg').showModal();const i=$('dlgBody').querySelector('input');if(i)i.focus()}
function closeDlg(){$('dlg').close()}
const field=(n,label,type,ac,hint)=>`<div><label class="f" for="f_${n}">${t(label)}</label><input id="f_${n}" name="${n}" type="${type}" autocomplete="${ac}" autocapitalize="none" required${n==='nick'?' minlength="3" maxlength="20"':''}${ac==='new-password'?' minlength="8"':''}>${hint?`<span class="mut" style="font-size:14px">${t(hint)}</span>`:''}</div>`;
function drawDlg(){
 const h=x=>`<h3 id="dlgH">${x}</h3>`,lnk=(m,k)=>`<button type="button" class="lnk" data-m="${m}">${t(k)}</button>`;
 const form=(btn,f,links)=>`<form id="accF">${f}<div class="feedback no" id="accE" role="alert"></div><button class="btn">${t(btn)}</button></form><div class="links">${links}${lnk('close','close')}</div>`;
 $('dlgBody').innerHTML=
 mode==='login'?h(t('login'))+form('login',field('nick','nick','text','username')+field('password','pass','password','current-password'),lnk('signup','signup')+lnk('reset','forgot')):
 mode==='signup'?h(t('signup'))+form('signup',field('nick','nick','text','username','nickH')+field('password','pass','password','new-password','passH'),lnk('login','haveAcc')):
 mode==='reset'?h(t('resetH'))+form('resetB',field('nick','nick','text','username')+field('code','codeL','text','off')+field('password','passN','password','new-password','passH'),lnk('login','login')):
 mode==='code'?h(t('codeH'))+`<p style="margin:0">${t('codeP')}</p><div class="code">${esc(lastCode)}</div><div class="rowbtns"><button class="btn alt" data-m="copy">${t('copy')}</button><button class="btn" data-m="close">${t('codeOk')}</button></div>`:
 mode==='install'?h(t('install'))+`<p>${t('instIos')}</p><p>${t('instAnd')}</p><p>${t('instPc')}</p><button class="btn" data-m="close">${t('close')}</button>`:
 h(esc(S.nick))+`<p>${t('accP')}: <b>${S.pts}</b></p><div class="rowbtns"><button class="btn alt" data-m="logout">${t('logout')}</button><button class="btn" data-m="close">${t('close')}</button></div><button class="lnk bad" data-m="del" style="margin-top:14px">${t('delAcc')}</button><div class="feedback no" id="accE" role="alert"></div>`}
$('dlgBody').addEventListener('submit',async e=>{
 e.preventDefault();const f=e.target,b=f.querySelector('.btn'),d=Object.fromEntries(new FormData(f)),m=mode;
 $('accE').textContent='';b.disabled=true;
 try{
  if(m!=='login')lastCode=(await account({action:m,...d})).code;
  // nalog postoji i ako prijava odmah posle toga ne uspe, pa se kod prikazuje u svakom slučaju
  try{await signIn(d.nick,d.password)}catch(x){if(m==='login')throw x}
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
$('accBtn').onclick=()=>openDlg(S.user?'account':'signup');
// posle promene bodova ili prijave osveži sve što zavisi od napretka
function onMe(){renderSaved();renderStoryBtns();renderTopics();if(S.tab==='rank'&&!busy)loadRank()}
function applyAccount(){if(S.tab==='rank')loadRank()}

/* ---------- INSTALACIJA I DELJENJE ---------- */
let instEv=null;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
$('instBtn').hidden=standalone();
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e});
addEventListener('appinstalled',()=>{$('instBtn').hidden=true});
$('instBtn').onclick=async()=>{if(!instEv){openDlg('install');return}const e=instEv;instEv=null;e.prompt()};
$('shareBtn').onclick=async()=>{const url=location.origin+location.pathname;
 try{if(navigator.share)await navigator.share({title:'Deutsch B1–B2',url});else{await navigator.clipboard.writeText(url);toast(t('copied'))}}catch(e){}};
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');

/* ---------- START ---------- */
sb.auth.onAuthStateChange(ev=>{if(ev==='SIGNED_OUT'&&S.user)setTimeout(forget)});
renderOrder();newTask();setLang(S.lang);setTab(S.tab);stats();
refreshMe().then(flush);
