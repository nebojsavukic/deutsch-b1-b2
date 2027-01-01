/* ---------- RED REČI ---------- */
const OS={}; // OS: stanje svake rečenice, pa povratak na prethodnu ništa ne briše
// oznake rečenica: osnova ima zajedničku zbirku, a zanimanje i rečenice iz svojih tema na izabranom nivou
const oList=()=>{const l=oAll();return pro()?l:l.slice(0,FREE_O)};
const oAll=()=>[...(care()?jobTops().flatMap(i=>tops()[i].o.map((_,j)=>tid(i,'o',j))):[]),...(care()&&!['B1','B2'].includes(lvl())?[]:ORDER.map((_,i)=>'o:'+i).filter((_,i)=>orderJob(i)===job()))];
const oState=i=>OS[i]||={pos:[],miss:missed(i),fb:'',res:null,pool:shuffle(oItem(i).de.split(' ').map((w,j)=>({w,j})))};
// tačne varijante koje počinju onim što je već složeno
const oWays=i=>[oItem(i).de,...oItem(i).alt].map(x=>x.split(' ')).filter(a=>oState(i).pos.every((j,k)=>oState(i).pool.find(x=>x.j===j).w===a[k]));
PAGES.order={tab:'/ex',up:'/ex',keep:true,title:()=>t('tOrder'),html:()=>`<p class="mut">${t('oP')}</p><div id="oBox"></div>`,after:drawOrder};
function drawOrder(){
 const L=oList();if(!L.includes(S.oi))S.oi=L.find(i=>!S.done[i])??L[0];
 const i=S.oi,o=oItem(i),s=oState(i),ok=s.res!==null,at=L.indexOf(i);
 $('oBox').innerHTML=`${bar(doneOf(L),L.length)}<div class="card"><span class="pill">${esc(o.tag)}</span>${S.done[i]?' <i class="okk">✓</i>':''}
 <p class="hint">${esc(o.tr)}</p>
 <div class="answer" lang="de">${s.pos.map(j=>`<span class="tk ok">${esc(s.pool.find(x=>x.j===j).w)}</span>`).join('')}${ok?'<b>.</b>':''}</div>
 <div class="pool" lang="de">${ok?'':s.pool.filter(x=>!s.pos.includes(x.j)).map(x=>btn('oPick',x.j,esc(x.w),'tk')).join('')}</div>
 <div class="feedback ${ok?'good':'no'}" role="status">${ok?esc((s.miss?`${t('correct')} (${t('mistakes')}: ${s.miss})`:t('perfect'))+ptsText(s.res)):s.fb?esc(t('wrongW')):''}</div>
 ${ok?`<div class="rule"><b>${t('rule')}</b> ${o.why}</div><div class="rowbtns">${btn('oSay','',ic('sound')+t('Listen'),'btn alt')}</div>`:''}</div>${pager('oGo',at,L.length,ok)}${at===L.length-1?offer():''}`}
ACT.oGo=v=>{const L=oList();S.oi=L[L.indexOf(S.oi)+ +v]??S.oi;save();drawOrder()};
ACT.oSay=()=>{const s=oState(S.oi);say(s.pos.map(j=>s.pool.find(x=>x.j===j).w).join(' ').replace(/ ,/g,','))};
ACT.oPick=(v,b)=>{
 const i=S.oi,s=oState(i),x=s.pool.find(y=>y.j===+v);
 if(oWays(i).some(a=>a[s.pos.length]===x.w)){s.pos.push(x.j);s.fb='';
  if(s.pos.length===s.pool.length){s.res='';ACT.oSay();finish(i,r=>{s.res=r;if(page==='order'&&S.oi===i)drawOrder()})}else drawOrder()}
 else{s.miss++;miss(i);s.fb='bad';b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');const f=document.querySelector('#oBox .feedback');f.textContent=t('wrongW')}};

/* ---------- VREMENA ---------- */
let XH=[],xi=-1,xJ,tk='perf',tv=0,tp=0; // XH: svi zadaci od otvaranja, da može nazad
PAGES.tense={tab:'/ex',up:'/ex',keep:true,title:()=>t('tTense'),html:()=>`<div id="xBox"></div><h2>${t('explore')}</h2><div class="card" id="tBox"></div>`,after:()=>{if(xJ!==job()){xJ=job();XH=[];xi=-1;tv=0}if(xi<0){XH.push(newTask());xi=0}drawTask();drawTense()}};
function newTask(){
 const vs=verbs(),v=vs[Math.random()*vs.length|0],p=Math.random()*6|0,T=TENSES[Math.random()*TENSES.length|0],s=sentence(v,p,T.k),need=[s.fin,...s.rest];
 const other=AUX[v.a==='sein'?'haben':'sein'];
 const cand=[v.pr[p],v.pt[p],v.i,v.p2,other.pr[p],other.pt[p],AUX.werden.pr[p],v.pr[(p+2)%6],'sein','haben'];
 const pool=[...need];for(const c of shuffle(cand)){if(pool.length>=need.length+4)break;if(!pool.includes(c))pool.push(c)}
 return{id:`t:${v.i}:${p}:${T.k}`,v,p,T,s,need,pos:0,res:null,fb:'',pool:shuffle(pool).map((w,i)=>({w,i}))}}
function drawTask(){
 const X=XH[xi],ok=X.res!==null,sl=i=>`<span class="slot${i<X.pos?' full':''}">${i<X.pos?esc(X.need[i]):'&nbsp;'}</span>`;
 $('xBox').innerHTML=`<div class="card"><p class="hint"><b>${esc(X.v.i)}</b> (${esc(X.v.tr[li()])})</p><p class="ask"><span class="pill">${t('pers')}: ${esc(PERSL[X.p][li()])}</span> <span class="pill">${t('tense')}: ${X.T.n}</span></p>
 <div class="slots" lang="de"><span>${cap(PERS[X.p])}</span>${sl(0)}<span>${esc(X.v.c)}</span>${X.need.slice(1).map((_,i)=>sl(i+1)).join('')}<span>.</span></div>
 <div class="pool" lang="de">${ok?'':X.pool.filter(x=>!x.used).map(x=>btn('xPick',x.i,esc(x.w),'tk')).join('')}</div>
 <div class="feedback ${ok?'good':'no'}" role="status">${ok?esc(t('correct')+ptsText(X.res)):X.fb?esc(t(X.fb)):''}</div>
 ${ok?`<div class="rule">${L3(X.T.r)}</div><table class="tbl">${TENSES.map(T=>`<tr class="${T.k===X.T.k?'cur':''}"><td>${T.n}</td><td lang="de">${esc(sentence(X.v,X.p,T.k).txt)}</td></tr>`).join('')}</table>`:''}</div>
 <div class="pager">${btn('xGo',-1,ic('left')+`<span>${t('prev')}</span>`,'btn alt',xi<=0?'disabled':'')}<b>${xi+1}</b>${btn('xGo',1,`<span>${t('nextB')}</span>`+ic('right'),ok?'btn acc':'btn alt')}</div>`}
ACT.xGo=v=>{xi+=+v;if(xi>=XH.length)XH.push(newTask());drawTask();scrollTo({top:0,behavior:'smooth'})};
ACT.xPick=(v,b)=>{
 const X=XH[xi],x=X.pool[v];
 if(x.w===X.need[X.pos]){x.used=1;X.pos++;X.fb='';
  if(X.pos===X.need.length){X.res='';say(X.s.txt);finish(X.id,r=>{X.res=r;if(page==='tense'&&XH[xi]===X)drawTask()})}else drawTask()}
 else{miss(X.id);X.fb=X.pos===0?'firstFin':'wrongForm';b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');document.querySelector('#xBox .feedback').textContent=t(X.fb)}};
function drawTense(){
 const V=verbs(),v=V[tv],T=TENSES.find(x=>x.k===tk),s=sentence(v,tp,tk),em=x=>`<em>${esc(x)}</em>`,sel=(id,l,o)=>`<div><label class="f" for="${id}">${l}</label><select id="${id}">${o}</select></div>`;
 $('tBox').innerHTML=`<div class="grid2">${sel('tVerb',t('verb'),V.map((v,i)=>`<option value="${i}"${i===tv?' selected':''}>${v.i} – ${esc(v.tr[li()])}</option>`).join(''))}${sel('tPer',t('person'),PERSL.map((p,i)=>`<option value="${i}"${i===tp?' selected':''}>${esc(p[li()])}</option>`).join(''))}</div>
 <div class="bar">${TENSES.map(x=>btn('tPick',x.k,x.n,'chipbtn',`aria-pressed="${x.k===tk}"`)).join('')}</div>
 <div class="tl"><div class="ln"></div><div class="now"></div><div class="dot${T.irr?' irr':''}" style="left:${T.x}%"></div>${[['tlPre',10],['tlPast',33],['tlNow',55],['tlFut',84]].map(([k,x])=>`<span class="lb" style="left:${x}%">${t(k)}</span>`).join('')}</div>
 <p class="big" lang="de">${cap(PERS[tp])} ${em(s.fin)} ${esc(v.c)}${s.rest.map(x=>' '+em(x)).join('')}.</p><p class="mut">${T.n} = ${L3(T.d)} · ${v.tr[li()]}</p><div class="rule">${L3(T.r)}</div>`;
 $('tVerb').onchange=e=>{tv=+e.target.value;drawTense()};$('tPer').onchange=e=>{tp=+e.target.value;drawTense()}}
ACT.tPick=k=>{tk=k;drawTense();say(sentence(verbs()[tv],tp,tk).txt)};

/* ---------- GRAMATIKA ---------- */
// osnova ima svoje teme iz gramatike („3“), a zanimanje pravilo i pitanja iz svojih tema na izabranom nivou („a1-3“)
const gList=()=>care()?jobTops().map(i=>lvl().toLowerCase()+'-'+i):GR.map((_,i)=>String(i));
function gItem(k){const[l,i]=String(k).split('-');if(!i)return GR[l]&&{...GR[l],ids:topicIds(l)};
 const T=COURSE[l.toUpperCase()]?.[i];return T&&{t:T.t,l:l.toUpperCase(),r:T.r,q:T.g,e:T.o.slice(0,2).map(o=>[o[0].replace(/ ,/g,',')+'.',o[li()+1]]),ids:T.g.map((_,j)=>`${l}:${i}:g:${j}`)}}
PAGES.gram={tab:'/ex',up:'/ex',title:()=>t('tGram'),html:()=>`<div class="tiles">${gList().map(k=>[k,gItem(k)]).map(([k,g])=>`<button class="tile" data-go="/topic/${k}"><span class="tt"><b>${esc(L3(g.t))}${locked('topic',k)?lockI():''}</b>${bar(doneOf(g.ids),g.q.length)}<small>${g.l} · ${doneOf(g.ids)} / ${g.q.length} ${t('solved')}</small></span></button>`).join('')}</div>`};
const GQ={}; // redni broj otvorenog pitanja po temi
PAGES.topic={tab:'/ex',up:'/gram',keep:true,ok:a=>!!gItem(a),title:a=>L3(gItem(a).t),html:a=>{const g=gItem(a);
 return`<div class="card"><span class="pill">${g.l}</span><p class="rtext">${L3(g.r)}</p><ul class="ex">${g.e.map(x=>`<li><b lang="de">${esc(x[0])}</b><br><span class="mut">${esc(L3(x[1]))}</span></li>`).join('')}</ul></div><div id="gBox"></div>`},after:drawTopic};
function drawTopic(a){const g=gItem(a),n=g.q.length,first=g.ids.findIndex(x=>!S.done[x]),i=GQ[a]??=Math.max(0,first),id=g.ids[i];
 $('gBox').innerHTML=`<div class="card">${bar(doneOf(g.ids),n)}${question(id,g.q[i][0],g.q[i][1])}${doneOf(g.ids)===n?`<div class="feedback good">${t('qEnd')}</div>`:''}</div>${pager('gGo',i,n,QS[id].res!==null)}`}
ACT.gGo=v=>{GQ[arg]+=+v;drawTopic(arg)};

/* ---------- KARTICE I ČLANOVI ---------- */
let W=null; // {src, i, q:[reči], st:{i:{show,wrong,res}}}
// član: imenice iz tema na izabranom nivou, a na B1 i B2 i iz priča
const artDeck=()=>shuffle(lvlWords().filter(x=>x.n[0]));
const deck=src=>{if(src==='art')return artDeck();const seen=new Set(),all=S.saved.filter(w=>DICT[w]);
 return shuffle(all.filter(w=>{if(src==='cards')return true;const n=NOUN[w];return n&&!seen.has(n[1])&&seen.add(n[1])}))};
const train=(src,tab,up,title)=>({tab,up,title,html:()=>'<div id="wBox"></div>',after:()=>{const k=src==='art'?lvl()+job():S.saved.join();if(!W||W.src!==src||W.saved!==k)W={src,saved:k,i:0,q:deck(src),st:{}};drawWord()}});
PAGES.art={...train('art','/ex','/ex',()=>'der, die, das'),keep:true};
PAGES.myart=train('myart','/words','/words',()=>t('trArt'));
PAGES.cards=train('cards','/words','/words',()=>t('trCards'));
function drawWord(){
 if(!W.q.length){$('wBox').innerHTML=`<div class="card"><p>${t('trNone')}</p></div>`;return}
 const w=W.q[W.i],n=w.n||NOUN[w],s=W.st[W.i]||={show:false,wrong:[],res:null},ok=s.res!==null,end=W.i===W.q.length-1&&(ok||s.show);
 $('wBox').innerHTML=W.src==='cards'?`<div class="card word"><p class="big" lang="de">${n?nounHtml(n):esc(w)}</p>${s.show?`<p class="tw">${esc(trL(w))}</p>`:btn('flip','',t('flip'),'btn')}<div class="rowbtns">${btn('sayW',w,ic('sound')+t('Listen'),'btn alt')}${s.show?btn('dont','',t('dont'),'btn alt'):''}</div>${end?`<div class="feedback good">${t('trEnd')}</div>`:''}</div>${pager('wGo',W.i,W.q.length,s.show)}`:
 `<div class="card word"><p class="big" lang="de">${ok?art(n[0]):'<span class="gap">?</span>'} ${esc(n[1])}</p><p class="tw">${esc(w.n?trOf(w):trL(w))}</p><div class="opts three">${['der','die','das'].map(a=>btn('wArt',a,a,`opt b-${a}${ok&&a===n[0]?' right':''}${s.wrong.includes(a)?' wrong':''}`,ok||s.wrong.includes(a)?'disabled':'')).join('')}</div><div class="feedback good" role="status">${ok?esc(t('correct')+ptsText(s.res)):''}${end?' '+t('trEnd'):''}</div></div>${pager('wGo',W.i,W.q.length,ok)}`}
ACT.wGo=v=>{W.i+=+v;drawWord()};
ACT.flip=()=>{W.st[W.i].show=true;drawWord()};
ACT.dont=()=>{W.q.push(W.q[W.i]);W.i++;drawWord()};
ACT.wArt=a=>{const at=W,i=W.i,n=W.q[i].n||NOUN[W.q[i]],s=W.st[i];
 if(a===n[0]){s.res='';say(n.join(' '));finish('a:'+n[1],r=>{s.res=r;if(W===at&&W.i===i&&$('wBox'))drawWord()})}
 else{s.wrong.push(a);miss('a:'+n[1]);drawWord()}};
