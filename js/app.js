/* ---------- STANJE ---------- */
const KEY='deB1B2v1';
const guess=()=>{const l=(navigator.language||'').slice(0,2);return['hr','bs','sh','me'].includes(l)?'sr':LANGL.some(x=>x[0]===l)?l:'en'};
// done: urađene vežbe, miss: greške u započetim vežbama (ostaju i posle osvežavanja), last: gde je korisnik stao
let S={saved:[],done:{},miss:{},lang:guess(),user:null,nick:'',pts:0,streak:0,last:'',oi:0};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
if(!LANGL.some(x=>x[0]===S.lang))S.lang=guess();
if(typeof S.last!=='string'||!S.last.startsWith('/'))S.last='';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const missed=id=>S.miss[id]||0;
const miss=id=>{S.miss[id]=missed(id)+1;save()};
// završena vežba: šalje broj grešaka bazi i javlja koliko je bodova dala
function finish(id,show){const m=missed(id);delete S.miss[id];S.done[id]=1;save();show('');score(id,m).then(show)}
function ptsText(r){
 if(!r)return'';
 if(r==='guest')return' '+t('pGuest');
 if(r==='offline')return' '+t('pOffline');
 return r.counted?` +${r.points}`:' '+t('pAgain')}
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const li=()=>0; // u memoriji je samo izabrani jezik (js/lang.js)
const t=k=>UI[k][li()];
const L3=x=>Array.isArray(x)?x[li()]:x;
function say(x){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(x);u.lang='de-DE';u.rate=S.slow?.75:1;speechSynthesis.speak(u)}catch(e){}}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const doneOf=ids=>ids.filter(x=>S.done[x]).length;
const storyIds=i=>QZ[i].map((_,q)=>`s:${i}:${q}`),topicIds=i=>GR[i].q.map((_,q)=>`g:${i}:${q}`);
// član uvek u svojoj boji: der plavo, die crveno, das zeleno
const art=a=>`<span class="a-${a}">${a}</span>`;
// prevod reči; kod imenica bez „(der …)“ jer član već stoji ispred (i ne sme da otkrije odgovor u vežbi)
const trD=w=>{const x=DICT[w]||'';return NOUN[w]?x.replace(/ \((der|die|das) [^)]*\)/g,''):x};
const trL=w=>{const l=NOUN[w]&&LEMMA[NOUN[w][1]];return l?l[li()]:trD(w)};
const nounHtml=n=>`${art(n[0])} ${esc(n[1])}`;
const ICON={lock:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3',check:'M5 12.500l4.500 4.500L19 7.500',read:'M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14',order:'M3 5h8v5H3zM13 5h8v5h-8zM3 14h5v5H3zM10 14h11v5H10z',tense:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l4 2',gram:'M5 20L11 4h2l6 16M7.500 14h9',art:'M4 6h16M4 12h16M4 18h9',down:'M12 4v11M7 10l5 5 5-5M4 20h16',words:'M6 3h12v18l-6-5-6 5z',rank:'M7 4h10v6a5 5 0 01-10 0zM7 6H3c0 3 1.500 5 4 5M17 6h4c0 3-1.500 5-4 5M12 15v5M8 20h8',left:'M19 12H5M11 5l-7 7 7 7',right:'M5 12h14M13 5l7 7-7 7',sound:'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6M18.500 6.500a8 8 0 010 11',x:'M6 6l12 12M18 6L6 18',user:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.500-6 8-6s8 2 8 6'};
const ic=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
const bar=(n,of)=>`<span class="prog" aria-hidden="true"><i style="width:${of?n/of*100:0}%"></i></span>`;

/* ---------- KRETANJE: svaka strana ima svoju adresu (#/read/3), pa rade i strelica i dugme „nazad“ na telefonu ---------- */
const PAGES={}; // ime -> {tab, up, title(arg), html(arg)}, popunjavaju ga delovi ispod
const parse=()=>{const [,p,a]=(location.hash.slice(1)||'/').split('/');return PAGES[p||'home']&&(!PAGES[p||'home'].ok||PAGES[p||'home'].ok(a))?[p||'home',a]:['home']};
let page='home',arg,scrolls={};
const depth=()=>history.state?.n||0;
function go(path,replace){
 if('#'+path===(location.hash||'#/'))return scrollTo(0,0);
 if(replace)history.replaceState({n:depth()},'','#'+path);
 else{scrolls[depth()]=scrollY;history.pushState({n:depth()+1},'','#'+path)}
 render();scrollTo(0,0)}
function goBack(){if(depth()>0)history.back();else go(PAGES[page].up||'/',true)}
addEventListener('popstate',e=>{
 closeSheet();
 if(e.state?.guard){ // poslednji korak pre izlaska: ostani na početnoj i upozori
  history.replaceState({guard:1},'','#/');render();toast(t('exit'));
  setTimeout(()=>{if(history.state?.guard)history.pushState({n:0},'','#/')},2600);return}
 render();scrollTo(0,scrolls[depth()]||0)});
history.scrollRestoration='manual';
// preuzima fajl jezika (ako već nije u memoriji), čuva ga za rad bez interneta i upisuje prevode
const VER=document.querySelector('script[src*="?v="]')?.src.split('?v=')[1]||'';
function loadLang(l){
 const src=`js/lang/${l}.js?v=${VER}`;
 return new Promise((ok,no)=>{if(LANGS[l])return ok();const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)}).then(()=>{
  fillLang(LANGS[l]);for(const k in cache)delete cache[k];
  if('serviceWorker'in navigator)caches.open('deutsch-'+VER).then(c=>c.match(src).then(x=>x||c.add(src))).catch(()=>{})})}
function render(){
 if(!UI.back)return; // jezik se još učitava
 [page,arg]=parse();if(!S.user&&!noName)page='hello';else if(locked(page,arg))page='plans';
 document.body.classList.toggle('gate',page==='hello');const P=PAGES[page];
 speechSynthesis?.cancel?.();closeSheet();
 document.documentElement.lang=S.lang;
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 $('back').hidden=page==='home'||page==='hello';$('back').setAttribute('aria-label',t('back'));
 $('title').textContent=['home','hello'].includes(page)?'Deutsch B1–B2':P.title(arg);
 document.title=['home','hello'].includes(page)?'Deutsch B1–B2':P.title(arg)+' · Deutsch B1–B2';
 document.querySelectorAll('#tabs button').forEach(b=>{const on=b.dataset.go===P.tab;b.toggleAttribute('data-on',on);on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
 $('main').className='wrap p-'+page;
 $('main').innerHTML=P.html(arg);P.after?.(arg);
 if(P.keep){S.last=location.hash.slice(1);save()}
 stats()}
function stats(){
 $('sPts').textContent=S.pts;$('ptsBtn').setAttribute('aria-label',`${S.pts} ${t('pts')}, ${t('tRank')}`);
 $('accBtn').innerHTML=ic('user')+`<span>${esc(S.user?S.nick:t('hiL'))}</span>`;$('accBtn').setAttribute('aria-label',S.user?S.nick:t('login'))}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){go(b.dataset.go);return}
 const a=e.target.closest('[data-do]');if(a&&!a.disabled)ACT[a.dataset.do](a.dataset.v,a)});
$('back').onclick=goBack;
const ACT={}; // radnje dugmadi: data-do="ime" data-v="vrednost"
const btn=(act,v,html,cls='btn',more='')=>`<button class="${cls}" data-do="${act}"${v===''?'':` data-v="${esc(v)}"`} ${more}>${html}</button>`;
// isto dugme nazad/napred u svakoj vežbi
const pager=(act,i,n,strong)=>`<div class="pager">${btn(act,-1,ic('left')+`<span>${t('prev')}</span>`,'btn alt',i<=0?'disabled':'')}<b>${i+1} / ${n}</b>${btn(act,1,`<span>${t('nextB')}</span>`+ic('right'),strong?'btn acc':'btn alt',i>=n-1?'disabled':'')}</div>`;

/* ---------- POČETNA I VEŽBE ---------- */
const langBar=()=>`<div class="bar langs" role="group" aria-label="${t('lang')}">${LANGL.map(([k,n])=>btn('lang',k,n,'chipbtn',`aria-pressed="${S.lang===k}"`)).join('')}</div>`;
const tile=(path,icon,title,text,n,of)=>`<button class="tile" data-go="${path}"><span class="tic">${ic(icon)}</span><span class="tt"><b>${title}</b><small>${text}</small>${of?`${bar(n,of)}<small>${n} / ${of} ${t('solved')}</small>`:''}</span></button>`;
const gIds=()=>gList().flatMap(k=>gItem(k).ids);
const exTiles=()=>tile('/order','order',t('tOrder'),t('dOrder'),doneOf(oList()),oList().length)+tile('/tense','tense',t('tTense')+(locked('tense')?lockI():''),t('dTense'))+tile('/gram','gram',t('tGram'),t('dGram'),doneOf(gIds()),gIds().length)+tile('/art','art','der, die, das',t('dArt'));
PAGES.home={tab:'/',title:()=>'',html:()=>{
 const sl=storyList(),sr=sl.filter(i=>doneOf(storyIds(i))===QZ[i].length).length;
 return`${langBar()}<h1>${t('hello')}</h1>
 ${goCard()}${offer()}
 <div class="stats"><button data-go="/rank"><b>${S.pts}</b><span>${t('pts')}</span></button><button data-go="/rank"><b>${S.streak}</b><span>${t('streak')}</span></button><button data-go="/words"><b>${S.saved.length}</b><span>${t('savedN')}</span></button></div>
 ${standalone()?'':btn('install','',`<span class="tic">${ic('down')}</span><span class="tt"><b>${t('install')}</b><small>${t('instSub')}</small></span>`,'tile dl')}
 ${S.user&&S.secured===false&&S.pts?`<div class="card sec"><b>${t('secT')}</b><p>${t('secP')}</p>${btn('dlg','secure',t('secB'),'btn alt')}</div>`:''}
 ${S.last?`<button class="btn alt wide" data-go="${esc(S.last)}">${t('cont')}${ic('right')}</button>`:''}
 <div class="tiles">${S.admin?tile('/admin','user',t('aT'),t('aD')):''}${sl.length?tile('/read','read',t('tRead'),t('dRead'),sr,sl.length):''}${exTiles()}${tile('/words','words',t('savedW'),t('dWords'))}${tile('/rank','rank',t('tRank'),t('dRank'))}</div>
 <div class="bar" style="margin-top:16px">${btn('share','',t('share'),'btn alt')}</div>`}};
ACT.lang=l=>{const y=scrollY;loadLang(l).then(()=>{S.lang=l;save();render();scrollTo(0,y)},()=>toast(t('e_net')))};
PAGES.ex={tab:'/ex',up:'/',title:()=>t('nEx'),html:()=>`${offer()}<div class="tiles">${exTiles()}</div>`};

/* ---------- ČITANJE ---------- */
let thF=-1,showAll=false,QS={}; // QS: odgovori na pitanja dok je aplikacija otvorena
PAGES.read={tab:'/read',up:'/',title:()=>t('tRead'),html:()=>`${care()?'':`<div class="bar scroll">${[-1,...UI.TH.keys()].filter(i=>!JOBTH[i]).map(i=>btn('theme',i,i<0?t('all'):esc(UI.TH[i][li()]),'chipbtn',`aria-pressed="${thF===i}"`)).join('')}</div>`}
 <div class="stories">${storyList().map(i=>[STORIES[i],i]).map(([s,i])=>thF>=0&&s.th!==thF?'':`<button class="scard" data-go="/story/${i}">${locked('story',i)?lockI():''}<img src="img/s${i}.webp" alt="" width="1200" height="675" loading="lazy"><span class="st"><b>${esc(L3(s.t))}</b><span><i class="pill">${s.lvl}</i> ${doneOf(storyIds(i))===QZ[i].length?`<i class="okk">✓</i>`:`<small>${doneOf(storyIds(i))} / ${QZ[i].length}</small>`}</span></span></button>`).join('')}</div>`};
ACT.theme=v=>{thF=+v;render()};
PAGES.story={tab:'/read',up:'/read',keep:true,ok:a=>!!STORIES[a],title:a=>L3(STORIES[a].t),html:a=>{
 const st=STORIES[a],L=li()+1,l=storyList().includes(+a)?storyList():STORIES.map((_,i)=>i),at=l.indexOf(+a);
 return`<h1>${esc(L3(st.t))}</h1><img class="pic" src="img/s${a}.webp" alt="" width="1200" height="675">
 <p class="mut">${t('rP')}</p>
 <div class="bar">${btn('all','',t(showAll?'hideTr':'showTr'),'chipbtn',`aria-pressed="${showAll}"`)}${btn('slow','',t('slow'),'chipbtn',`aria-pressed="${!!S.slow}"`)}${btn('readAll','',ic('sound')+t('readAll'),'chipbtn')}</div>
 <article class="story" id="story">${st.s.map((s,si)=>`<div class="sent" data-s="${si}">${s[0].split(/([A-Za-zÄÖÜäöüß]+)/).map((p,i)=>i%2?`<span class="w" data-w="${esc(p.toLowerCase())}" data-s="${si}">${esc(p)}</span>`:esc(p)).join('')}<span class="sb"><button class="sbtn" data-tr="${si}">${t('sentB')}</button><button class="sbtn" data-say="${si}">${ic('sound')}${t('listen')}</button></span>${showAll?`<span class="tr">${esc(s[L])}</span>`:''}</div>`).join('')}</article>
 <section class="card" id="quiz"><h2>${t('sQuiz')}</h2>${QZ[a].map((q,qi)=>`<div id="q-${a}-${qi}">${question(`s:${a}:${qi}`,q[0],q[1],qi+1+'. ')}</div>`).join('')}</section>
 <div class="pager">${at>0?`<button class="btn alt" data-go="/story/${l[at-1]}">${ic('left')}<span>${t('prev')}</span></button>`:'<span></span>'}<b>${at+1} / ${l.length}</b>${at<l.length-1?`<button class="btn alt" data-go="/story/${l[at+1]}"><span>${t('nextB')}</span>${ic('right')}</button>`:'<span></span>'}</div>`},
 after:()=>{$('story').onclick=storyClick}};
ACT.all=()=>{showAll=!showAll;const y=scrollY;render();scrollTo(0,y)};
ACT.slow=(v,b)=>{S.slow=!S.slow;save();b.setAttribute('aria-pressed',S.slow);speechSynthesis?.cancel?.()};
ACT.readAll=()=>say(STORIES[arg].s.map(s=>s[0]).join(' '));

/* Pitanje sa ponuđenim odgovorima; koriste ga priče i gramatika. */
function question(id,text,opts,num=''){
 const q=QS[id]||={text,o:shuffle(opts),right:opts[0],wrong:[],res:null};const ok=q.res!==null;
 return`<div class="q" data-q="${id}"><p>${num}${ok&&text.includes('___')?esc(text).replace('___',`<em>${esc(q.right)}</em>`):esc(text)}</p><div class="opts">${q.o.map((o,i)=>btn('opt',i,esc(o),`opt${ok&&o===q.right?' right':''}${q.wrong.includes(o)?' wrong':''}`,ok||q.wrong.includes(o)?'disabled':'')).join('')}</div><div class="feedback ${ok?'good':'no'}" role="status">${ok?esc(t('correct')+ptsText(q.res)):q.wrong.length?esc(t(id[0]==='s'?'hintS':'wrongForm')):''}</div></div>`}
ACT.opt=(v,b)=>{
 const id=b.closest('.q').dataset.q,q=QS[id],o=q.o[v],[k,a,i]=id.split(':');
 const redraw=()=>{if(k==='s'){const e=$(`q-${a}-${i}`);if(e)e.innerHTML=question(id,QZ[a][i][0],QZ[a][i][1],+i+1+'. ')}else if(page==='topic')drawTopic(arg)};
 if(o===q.right){q.res='';if(k!=='s')say(q.text.replace('___',o));finish(id,r=>{q.res=r;redraw()});mark()}
 else{q.wrong.push(o);miss(id);redraw();
  if(k==='s'){const e=document.querySelector(`.sent[data-s="${QZ[a][i][2]}"]`);mark(e);e.scrollIntoView({behavior:'smooth',block:'center'})}}};

function mark(sent,word){document.querySelectorAll('.w.on,.sent.on').forEach(x=>x.classList.remove('on'));sent?.classList.add('on');word?.classList.add('on')}
function storyClick(e){
 const st=STORIES[arg],x=e.target.closest('button,.w');if(!x)return;
 if(x.dataset.say!=null){say(st.s[x.dataset.say][0]);return}
 const si=x.dataset.tr??x.dataset.s,s=st.s[si];mark(x.closest('.sent'),x.classList.contains('w')?x:null);
 if(x.dataset.tr!=null){ // cela rečenica: prevod i objašnjenje glagola u njoj
  const seen=new Set(),notes=(s[0].match(/[A-Za-zÄÖÜäöüß]+/g)||[]).filter(w=>{const g=NOTES[arg]?.[si]?.[w.toLowerCase()];return g&&/^(prae|perf|plusq|fut|k[12]|pas|subj|zu|inf)/.test(g)&&!seen.has(g)&&seen.add(g)}).map(w=>`<li><b>${esc(w)}</b> ${esc(grammar(arg,si,w.toLowerCase(),li()))}</li>`).join('');
  openSheet({say:s[0],head:`<span class="ssm">${esc(s[0])}</span>`,tr:s[li()+1],notes:notes&&`<ul>${notes}</ul>`});return}
 const w=x.dataset.w,d=DICT[w],form=x.textContent,n=/^[A-ZÄÖÜ]/.test(form)&&NOUN[w];
 openSheet({say:n?n[0]+' '+n[1]:form,word:d&&w,head:n?nounHtml(n)+(n[1]!==form?` <small>(${esc(form)})</small>`:''):esc(form),tr:d?(n?trD(w):d):t('noDict'),sent:s[li()+1],notes:esc(grammar(arg,si,w))})}
let SH=null,cw=null; // cw: na Androidu dugme „nazad“ prvo zatvara karticu
function openSheet(o){SH=o;drawSheet();$('sheet').hidden=false;
 if(window.CloseWatcher&&!cw)try{cw=new CloseWatcher();cw.onclose=()=>{cw=null;closeSheet()}}catch(e){}
 // izabrana reč ne sme da ostane ispod kartice
 const on=document.querySelector('.w.on,.sent.on');if(on){const d=on.getBoundingClientRect().bottom-($('sheet').getBoundingClientRect().top-16);if(d>0)scrollBy({top:d,behavior:'smooth'})}}
function drawSheet(){const o=SH,sv=o.word&&S.saved.includes(o.word);
 $('sheet').innerHTML=`<div class="wrap"><button class="shx" data-do="shX" aria-label="${t('close')}">${ic('x')}</button><div id="shW" lang="de">${o.head}</div><div id="shT">${esc(o.tr)}</div>${o.notes?`<div class="note"><b>${t('gramL')}</b> ${o.notes}</div>`:''}${o.sent?`<div id="shS">${esc(o.sent)}</div>`:''}<div class="rowbtns">${btn('shSay','',ic('sound')+t('Listen'))}${o.word?btn('shSave','',(sv?'✓ ':'')+t(sv?'saved':'save'),'btn alt',sv?'disabled':''):''}</div></div>`}
function closeSheet(){if(cw){const c=cw;cw=null;c.onclose=null;c.destroy()}$('sheet').hidden=true;SH=null;mark()}
ACT.shX=closeSheet;ACT.shSay=()=>say(SH.say);
ACT.shSave=()=>{S.saved.unshift(SH.word);savedChanged();drawSheet()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('sheet').hidden)closeSheet()});
document.addEventListener('pointerdown',e=>{if(!$('sheet').hidden&&!e.target.closest('#sheet,.w,.sbtn'))closeSheet()});

/* ---------- SAČUVANE REČI ---------- */
PAGES.words={tab:'/words',up:'/',title:()=>t('savedW'),html:()=>!S.saved.length?`<div class="card"><p>${t('noSaved')}</p><button class="btn" data-go="/read">${t('tRead')}</button></div>`:
 `<div class="bar"><button class="btn" data-go="/cards">${t('trCards')}</button><button class="btn" data-go="/myart">${t('trArt')}</button></div>
 <ul class="saved">${S.saved.map(k=>{const n=NOUN[k];return`<li>${btn('sayW',k,ic('sound'),'icb',`aria-label="${t('Listen')}"`)}<span><b lang="de">${n?nounHtml(n):esc(k)}</b><small>${esc(trL(k))}</small></span>${btn('delW',k,ic('x'),'icb',`aria-label="${t('del')}"`)}</li>`}).join('')}</ul>`};
ACT.sayW=k=>{const n=NOUN[k];say(n?n.join(' '):k)};
ACT.delW=k=>{const i=S.saved.indexOf(k);S.saved.splice(i,1);savedChanged();const y=scrollY;render();scrollTo(0,y);
 toast(t('removed'),t('undo'),()=>{if(!S.saved.includes(k)){S.saved.splice(i,0,k);savedChanged();if(page==='words')render()}})};
