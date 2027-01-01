/* Kratki krugovi: 8 malih zadataka različite vrste, jedan po jedan, za izabrani nivo i zanimanje.
   Zadaci sa oznakom (id) nose bodove iz baze; parovi, slušanje, čitanje i razgovor su bez bodova. */

// ready: ima sadržaja; ostali nivoi i zanimanja se prikazuju kao „uskoro“
const LVLS=[['A1',1],['A2',1],['B1',1],['B2',1],['C1',1]],JOBS=[['all',1],['care',1],['horeca'],['bau']];
const lvl=()=>LVLS.some(x=>x[1]&&x[0]===S.lvl)?S.lvl:'B1',job=()=>JOBS.some(x=>x[1]&&x[0]===S.job)?S.job:'all';
/* Izbor važi svuda: uz zanimanje idu samo njegove teme, priče, rečenice i glagoli, a uz „Samo osnova“ samo opšte.
   Novo zanimanje: teme sa job:'ime' u COURSE, priče sa svojim th, rečenice u ORDER_TH i glagoli u JOBV. */
const care=()=>job()!=='all';
const JOBTH={4:'care'},storyJob=st=>JOBTH[st.th]||'all',storyList=()=>STORIES.map((_,i)=>i).filter(i=>storyJob(STORIES[i])===job());
const orderJob=i=>ORDER_TH[i]==='life'?'all':ORDER_TH[i];
const JOBV={care:['helfen','messen','geben','nehmen','pflegen','sprechen']},verbs=()=>{const l=V.filter(v=>care()?JOBV[job()]?.includes(v.i):!Object.values(JOBV).flat().includes(v.i));return l.length?l:V};
const JOBQ={care:/Patient|Arzt|Ärzt|Pfleg|Station|Medik|Krank|Schmerz|Wunde|Verband|Blut|Operation|operiert/},gramJob=q=>Object.keys(JOBQ).find(k=>JOBQ[k].test(q[0]))||'all';
const B2RULE=['nachdem','k1','je','modv'].map(k=>RL[k]),B2TENSE=['plusq','fut2','k2v'];

/* ---------- SASTAVLJANJE KRUGA ---------- */
const cache={};
// imenice iz priča: {k: reč iz rečnika, n: [član, imenica], jobs: zanimanja u čijim je pričama}
function wordList(){return cache.n||=(()=>{const m={};STORIES.forEach(st=>st.s.forEach(s=>(s[0].match(/[A-Za-zÄÖÜäöüß]+/g)||[]).forEach(w=>{const k=w.toLowerCase(),n=/^[A-ZÄÖÜ]/.test(w)&&DICT[k]&&NOUN[k];if(!n)return;
 const x=m[n[1]]||={k,n,jobs:new Set()};x.jobs.add(storyJob(st))})));return Object.values(m)})()}
const okLvl=l=>l==='B1'||lvl()==='B2';
// n članova liste: nerešeni pre rešenih
const take=(list,n,id)=>{const s=shuffle(list);return[...s.filter(x=>!S.done[id(x)]),...s.filter(x=>S.done[id(x)])].slice(0,n)};
// reč sa članom ili bez njega, prevod i sličica (sličice ima samo A1)
const deOf=x=>x.n.join(' ').trim(),trOf=x=>x.tr?x.tr[li()]:trL(x.k),wordHtml=n=>n[0]?nounHtml(n):esc(n[1]);
const artTask=x=>({t:'pick',kind:'kArt',id:'a:'+x.n[1],big:x.n[1],sub:(x.pic?x.pic+' ':'')+trOf(x),opts:['der','die','das'],right:x.n[0],art:1,say:deOf(x),word:x});
function listenTask(x,all){const o=shuffle(all.filter(y=>y.n[1]!==x.n[1])).slice(0,3);return{t:'pick',kind:'kListen',listen:deOf(x),opts:shuffle([x,...o]).map(deOf),right:deOf(x),sub2:(x.pic?x.pic+' ':'')+trOf(x),word:x}}
function pairsTask(list){const tr=new Set(),p=[];for(const x of list){const r=trOf(x);if(p.length<4&&r&&!tr.has(r)){tr.add(r);p.push([x.n,(x.pic?x.pic+' ':'')+r,x])}}
 return{t:'pairs',kind:'kPairs',p,l:shuffle([0,1,2,3]),r:shuffle([0,1,2,3]),ok:[],sel:null}}
// zadaci iz priča i starijih vežbi (B1 i B2); vraćaju undefined ako za izabrano zanimanje nema nijednog
function gramTask(){const all=GR.flatMap((g,i)=>okLvl(g.l)?g.q.map((q,j)=>({g,q,id:`g:${i}:${j}`})):[]).filter(x=>gramJob(x.q)===job());
 return take(all,1,x=>x.id).map(x=>({t:'pick',kind:'kGram',id:x.id,text:x.q[0],opts:shuffle(x.q[1]),right:x.q[1][0],why:L3(x.g.r),say:x.q[0].replace('___',x.q[1][0])}))[0]}
function orderTask(){const all=ORDER.map((o,i)=>({o,i,id:'o:'+i})).filter(x=>orderJob(x.i)===job()&&okLvl(B2RULE.includes(x.o[5])?'B2':'B1'));
 return take(all,1,x=>x.id).map(x=>buildOrder(x.id))[0]}
function tenseTask(){const T=shuffle(TENSES.filter(x=>okLvl(B2TENSE.includes(x.k)?'B2':'B1')))[0],v=shuffle(verbs())[0],p=Math.random()*6|0,s=sentence(v,p,T.k),need=[s.fin,...s.rest],pool=[...need];
 if(care()&&!JOBV[job()])return;
 for(const c of shuffle([v.pr[p],v.pt[p],v.i,v.p2,AUX.haben.pr[p],AUX.sein.pr[p],AUX.werden.pr[p],v.pr[(p+2)%6]]))if(pool.length<need.length+2&&!pool.includes(c))pool.push(c);
 return{t:'build',kind:'tTense',id:`t:${v.i}:${p}:${T.k}`,text:`${v.i} (${v.tr[li()]}) · ${T.n}`,frame:[cap(PERS[p]),v.c],ways:[need],pool:shuffle(pool.map((w,j)=>({w,j}))),pos:[],why:L3(T.r),full:s.txt,bad:'wrongForm'}}
function readTask(){const all=storyList().flatMap(i=>okLvl(STORIES[i].lvl)?QZ[i].map(q=>({st:STORIES[i],q})):[]);if(!all.length)return;
 const {st,q}=shuffle(all)[0],at=q[2],lines=st.s.slice(Math.max(0,at-1),at+1);
 return{t:'pick',kind:'kRead',lines:lines.map(x=>x[0]),tr:lines.map(x=>x[li()+1]).join(' '),text:q[0],opts:shuffle(q[1]),right:q[1][0]}}
// rečenica za red reči po oznaci iz baze: „o:12“ ili „a1:3:o:2“
const oItem=id=>{const[k,a,,j]=id.split(':');if(k==='o'){const o=ORDER[a];return{de:o[0],tr:o[li()+1],tag:L3(o[4]),why:L3(o[5]),alt:o[6]||[]}}
 const T=COURSE[k.toUpperCase()][a],o=T.o[j];return{de:o[0],tr:o[li()+1],tag:L3(T.t),why:L3(T.r),alt:o[4]||[]}};
const buildOrder=id=>{const o=oItem(id);return{t:'build',kind:'tOrder',id,text:o.tr,ways:[o.de,...o.alt].map(x=>x.split(' ')),pool:shuffle(o.de.split(' ').map((w,j)=>({w,j}))),pos:[],why:id[0]==='o'?o.why:'',bad:'wrongW'}};
/* Ponavljanje: reč se vraća posle 1, 3, 7, 14 i 30 dana; posle greške opet sutra. S.rep: {reč: [korak, dan]}, čuva se na uređaju. */
const GAPS=[1,3,7,14,30],dayNo=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
function rep(x,ok){const k=deOf(x),r=(S.rep||={})[k],d=dayNo();
 if(ok&&r&&r[1]>d)return; // već uvežbana, još nije na redu
 const n=ok?Math.min(r?r[0]+1:0,GAPS.length-1):0;S.rep[k]=[n,d+GAPS[n]];save()}
const allWords=()=>cache[job()]||=[...wordList().filter(x=>x.jobs.has(job())),...Object.values(COURSE).flat().filter(T=>T.job===job()).flatMap(topWords)].filter((x,i,a)=>a.findIndex(y=>deOf(y)===deOf(x))===i);
// reči izabranog nivoa i zanimanja
const lvlWords=()=>{const s=new Set(),l=[...jobTops().filter(openTop).flatMap(i=>topWords(tops()[i])),...(pro()&&['B1','B2'].includes(lvl())?wordList().filter(x=>x.jobs.has(job())):[])];return l.filter(x=>!s.has(x.n[1])&&s.add(x.n[1]))};
const dueWords=()=>{const d=dayNo();return allWords().filter(x=>S.rep?.[deOf(x)]?.[1]<=d).sort((a,b)=>S.rep[deOf(a)][1]-S.rep[deOf(b)][1])};
// najviše tri reči za ponavljanje na početak spiska
const withDue=(w,due=dueWords().slice(0,3))=>[...due,...w.filter(x=>!due.some(y=>deOf(y)===deOf(x)))];

/* Krug iz teme koja je na redu. Novi nivo samo dodaj u COURSE. */
const COURSE={A1,A2,B1,B2,C1},tops=()=>COURSE[lvl()];
const tid=(i,k,j)=>`${lvl().toLowerCase()}:${i}:${k}:${j}`;
// at: mesto na spisku, jer redni broj teme ne sme da se menja
const jobTops=()=>tops().map((x,i)=>i).filter(i=>tops()[i].job===job()).sort((a,b)=>(tops()[a].at??a)-(tops()[b].at??b)),topIds=i=>[...tops()[i].o.map((_,j)=>tid(i,'o',j)),...tops()[i].g.map((_,j)=>tid(i,'g',j))];
const topOk=i=>i!==undefined&&doneOf(topIds(i))>=topIds(i).length*.8;
// izabrana tema, pa prva nedovršena, a kad su sve gotove, svaki dan druga
const topKey=()=>care()?'topJ':'top',topNow=()=>{const l=jobTops().filter(openTop),s=S[topKey()];return l.includes(s)?s:l.find(i=>!topOk(i))??l[dayNo()%l.length]};
const topWords=T=>T.w.map(([a,w,pic,...tr])=>({n:[a,w],k:w.toLowerCase(),pic,tr}));
const topGram=(i,n)=>take(tops()[i].g.map((q,j)=>({q,id:tid(i,'g',j)})),n,x=>x.id).map(({q,id})=>({t:'pick',kind:'kGram',id,text:q[0],opts:shuffle(q[1]),right:q[1][0],trq:q[li()+2],why:L3(tops()[i].r),say:q[0].replace('___',q[1][0])}));
const topOrder=i=>buildOrder(take(tops()[i].o.map((_,j)=>tid(i,'o',j)),1,x=>x)[0]);
const topTalk=(i,n)=>shuffle(tops()[i].d).slice(0,n).map(d=>({t:'pick',kind:'kTalk',text:d[0],auto:d[0],opts:shuffle(d[1]),right:d[1][0],trq:`${d[2][li()]} – ${d[3][li()]}`,say:d[1][0]}));
function topRound(mode){
 const T=topNow();let w=shuffle(topWords(tops()[T])).sort((a,b)=>(S.known?.[a.n[1]]||0)-(S.known?.[b.n[1]]||0));
 const noun=l=>l.find(x=>x.n[0]);let c=w.slice(4).concat(w.slice(0,4));
 if(mode==='light'){w=withDue(w.reverse());c=w.slice(8); // poznate prvo
  return[pairsTask(w),listenTask(w[4],w),artTask(noun(c)),listenTask(c[1],c),pairsTask(c.slice(4)),topTalk(T,1)[0]]}
 w=withDue(w);const [g1,g2]=topGram(T,2);
 // B1 i B2 imaju i priče, red reči i vremena iz starijih vežbi: deo zadataka u krugu dolazi odatle
 const old=(f,g)=>pro()&&['B1','B2'].includes(lvl())&&Math.random()<.4&&f()||g();
 return[pairsTask(w),listenTask(w[0],w),g1,old(readTask,()=>topTalk(T,1)[0]),artTask(noun(c)),old(orderTask,()=>topOrder(T)),pairsTask(c.filter(x=>!w.slice(0,4).includes(x))),old(()=>Math.random()<.5?tenseTask():gramTask(),()=>g2)]}
let R=null; // {key, q:[zadaci], i, first, scored, pts, redo:[], end}
let noSound=false;
function newRound(mode){
 const q=topRound(mode).filter(x=>!noSound||!x.listen);return{key:modeKey(mode),mode,top:topNow(),was:topOk(topNow()),q,n:q.length,i:0,first:0,pts:0,redo:[],end:false}}

/* ---------- PRIKAZ ---------- */
const modeKey=m=>[m,lvl(),job(),S.lang,S.top,S.topJ,pro()].join(),open=m=>R&&!R.end&&R.key===modeKey(m)&&(R.i>0||R.q[0].miss||R.q[0].ok?.length);
const pickRow=(act,list,cur,name)=>`<div class="opts pickl">${list.map(([k,on])=>btn(act,k,`${name(k)}${on?'':` <small>${t('soon')}</small>`}`,'chipbtn',`aria-pressed="${k===cur}"${on?'':' disabled'}`)).join('')}</div>`;
const goCard=()=>`<section class="card gocard"><h2>${t('level')}</h2>${pickRow('setL',LVLS,lvl(),k=>k)}<h2 class="mt">${t('job')}</h2>${pickRow('setJ',JOBS,job(),k=>t('j_'+k))}
 <div class="gol"><span>${t('topic')}: <b>${esc(L3(tops()[topNow()].t))}</b></span><button class="lnk" data-go="/course">${t('course')}</button></div>
 <button class="btn acc wide" data-go="/round">${t(open('round')?'goOn':'go')}${ic('right')}</button><p class="mut">${t('goP')}${dueWords().length?`<br><b>${t('dueN')}: ${dueWords().length}</b>`:''}</p>
 <button class="btn alt wide" data-go="/light"><span class="tt"><b>${t(open('light')?'goOn':'light')}</b><small>${t('lightP')}</small></span></button></section>`;
PAGES.course={tab:'/',up:'/',title:()=>t('course'),html:()=>{
 const tiles=(h,l,on)=>`<h2>${h}</h2><div class="tiles">${l.map(i=>`<button class="tile${i===on?' ontop':''}" data-do="setT" data-v="${i}" aria-pressed="${i===on}"><span class="tt"><b>${esc(L3(tops()[i].t))}${openTop(i)?'':lockI()}</b>${bar(doneOf(topIds(i)),topIds(i).length)}<small>${doneOf(topIds(i))} / ${topIds(i).length} ${t('solved')}</small></span></button>`).join('')}</div>`;
 return`<p class="mut">${t('courseP')}</p>${offer()}${tiles(t(care()?'j_'+job():'topic'),jobTops(),topNow())}<button class="btn acc wide mt" data-go="/round">${t('go')}${ic('right')}</button>`}};
ACT.setL=k=>{if(k!==S.lvl){delete S.top;delete S.topJ}S.lvl=k;save();render()};ACT.setT=v=>{if(!openTop(+v))return go('/plans');S[topKey()]=+v;save();render()};ACT.setJ=k=>{S.job=k;S.last='';thF=-1;save();render()};
const roundPage=(mode,title)=>({tab:'/',up:'/',title:()=>t(title),html:()=>'<div id="rBox"></div>',after:()=>{if(!R||R.end||R.key!==modeKey(mode))R=newRound(mode);drawRound(true)}});
PAGES.round=roundPage('round','go');PAGES.light=roundPage('light','light');
const cur=()=>R.q[R.i];
function drawRound(fresh){
 if(R.end)return drawEnd();
 const x=cur(),ok=!!x.done,B={pick:drawPick,build:drawBuild,pairs:drawPairs}[x.t];
 $('rBox').innerHTML=`${bar(R.i+(ok?1:0),R.q.length)}<div class="card rt k-${x.kind}"><p class="mut rk1">${t(x.kind)}${x.redo?` · ${t('again')}`:''}</p>${B(x,ok)}
 <div class="feedback ${ok?'good':'no'}" role="status">${ok?esc(t('correct')+(x.id?ptsText(x.res):'')):x.miss?esc(t(x.bad||'tryA')):''}</div>
 ${ok&&x.why?(x.miss?`<div class="rule"><b>${t('rule')}</b> ${x.why}</div>`:`<details class="how"><summary>${t('why')}</summary><div class="rule">${x.why}</div></details>`):''}</div>
 ${ok?`<div class="rnext">${btn('rNext','',t('fwd')+ic('right'),'btn acc wide')}</div>`:''}`;
 if(ok)document.querySelector('.rnext .btn').focus({preventScroll:true});
 if(fresh&&!ok&&(x.listen||x.auto&&!noSound))say(x.listen||x.auto)}
const drawPick=(x,ok)=>`${x.lines?`<p class="rlines" lang="de">${x.lines.map(esc).join(' ')}</p>${ok?`<p class="mut">${esc(x.tr)}</p>`:''}`:''}
 ${x.big?`<p class="big" lang="de">${ok?art(x.right):'<span class="gap">?</span>'} ${esc(x.big)}</p><p class="tw">${esc(x.sub)}</p>`:''}
 ${x.text?`<p class="big rq" lang="de">${ok&&x.text.includes('___')?esc(x.text).replace('___',`<em>${esc(x.right)}</em>`):esc(x.text)}${x.auto?' '+btn('rSay',x.auto,ic('sound'),'icb rsm',`aria-label="${t('Listen')}"`):''}</p>`:''}${ok&&x.trq?`<p class="mut">${esc(x.trq)}</p>`:''}
 ${x.listen?`<div class="rsay">${btn('rSay',x.listen,ic('sound')+t('Listen'),'btn')}</div>${ok?`<p class="tw">${esc(x.sub2)}</p>`:''}`:''}
 <div class="opts${x.art?' three':' col'}" lang="de">${x.opts.map((o,i)=>btn('rOpt',i,esc(o),`opt${x.art?' b-'+o:''}${ok&&o===x.right?' right':''}${x.wrong?.includes(o)?' wrong':''}`,ok||x.wrong?.includes(o)?'disabled':'')).join('')}</div>
 ${x.listen&&!ok?`<button class="lnk" data-do="rMute">${t('mute')}</button>`:''}`;
const word=(x,j)=>x.pool.find(y=>y.j===j).w;
const drawBuild=(x,ok)=>{const sl=i=>`<span class="slot${i<x.pos.length?' full':''}">${i<x.pos.length?esc(word(x,x.pos[i])):'&nbsp;'}</span>`;
 return`<p class="hint">${esc(x.text)}</p>${x.frame?`<div class="slots" lang="de"><span>${esc(x.frame[0])}</span>${sl(0)}<span>${esc(x.frame[1])}</span>${x.ways[0].slice(1).map((_,i)=>sl(i+1)).join('')}</div>`:`<div class="answer" lang="de">${x.pos.map(j=>`<span class="tk ok">${esc(word(x,j))}</span>`).join('')}</div>`}
 <div class="pool" lang="de">${ok?'':x.pool.filter(y=>!x.pos.includes(y.j)).map(y=>btn('rTok',y.j,esc(y.w),'tk')).join('')}</div>`};
const drawPairs=(x,ok)=>{const b=(side,i)=>btn('rPair',side+i,side==='l'?wordHtml(x.p[i][0]):esc(x.p[i][1]),`opt${x.ok.includes(i)?' right':''}${x.sel===side+i?' sel':''}${x.bad2?.includes(side+i)?' shake':''}`,x.ok.includes(i)?'disabled':`aria-pressed="${x.sel===side+i}"`);
 return`<div class="pairs"><div lang="de">${x.l.map(i=>b('l',i)).join('')}</div><div>${x.r.map(i=>b('r',i)).join('')}</div></div>`};

/* ---------- RAD ---------- */
const know=x=>{(S.known||={})[x.n[1]]=1;save()};
function wrongT(x){x.miss=(x.miss||0)+1;if(x.id)miss(x.id)}
function solved(x){
 const at=R;x.done=true;x.res='';
 if(!x.redo&&!x.miss)R.first++;
 if(x.word&&!x.redo){rep(x.word,!x.miss);if(!x.miss)know(x.word)}
 if(x.t==='pairs')x.p.forEach((q,i)=>rep(q[2],!x.no?.includes(i)));
 if(x.miss&&!x.redo&&x.t!=='pairs'){ // zadatak sa greškom vraća se jednom na kraju, bez bodova
  if(!['kRead','kTalk'].includes(x.kind))R.redo.push(x.word?deOf(x.word):x.t==='build'?x.full||x.ways[0].join(' ').replace(/ ,/g,','):x.text.replace('___',x.right));
  R.q.push({...x,id:null,redo:true,done:false,miss:0,wrong:[],pos:x.pos&&[],pool:x.pool&&shuffle(x.pool),opts:x.opts&&(x.art?x.opts:shuffle(x.opts))})}
 if(x.id)finish(x.id,r=>{x.res=r;if(r?.counted)at.pts+=r.points;if(R===at&&['round','light'].includes(page)&&(at.end||cur()===x))drawRound()});
 else drawRound()}
ACT.rSay=v=>say(v);
ACT.rMute=()=>{noSound=true;const x=cur();R.q=R.q.filter((y,i)=>i<R.i||!y.listen);R.n=R.q.filter(y=>!y.redo).length;if(R.i>=R.q.length)R.end=true;drawRound(true)};
ACT.rOpt=v=>{const x=cur(),o=x.opts[v];if(x.done)return;if(o===x.right){if(x.say)say(x.say);solved(x)}else{(x.wrong||=[]).push(o);wrongT(x);drawRound()}};
ACT.rTok=(v,b)=>{const x=cur(),j=+v,w=word(x,j),ok=x.ways.some(a=>x.pos.every((k,i)=>word(x,k)===a[i])&&a[x.pos.length]===w);if(x.done)return;
 if(ok){x.pos.push(j);if(x.pos.length===x.ways[0].length){say(x.full||x.pos.map(k=>word(x,k)).join(' ').replace(/ ,/g,','));solved(x)}else drawRound()}
 else{wrongT(x);b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');document.querySelector('#rBox .feedback').textContent=t(x.bad)}};
ACT.rPair=v=>{const x=cur();x.bad2=null;
 if(!x.sel||x.sel[0]===v[0])x.sel=x.sel===v?null:v;
 else{const a=x.sel;x.sel=null;if(a.slice(1)===v.slice(1)){x.ok.push(+v.slice(1));say(x.p[v.slice(1)][0].join(' ').trim());if(x.ok.length===x.p.length)return solved(x)}else{x.miss=(x.miss||0)+1;x.bad2=[a,v];(x.no||=[]).push(+(a[0]==='l'?a:v).slice(1))}}
 drawRound()};
ACT.rNext=()=>{R.i++;if(R.i>=R.q.length)R.end=true;drawRound(true);scrollTo(0,0)};
function drawEnd(){
 const topDone=R.top!==undefined&&!R.was&&topOk(R.top);if(topDone&&S[topKey()]===R.top){delete S[topKey()];save()}
 $('rBox').innerHTML=`<div class="card rend"><p class="rstar" aria-hidden="true">★</p><h1>${t('endH')}</h1><div class="stats two"><div><b>${R.first} / ${R.n}</b><span>${t('endOk')}</span></div><div><b>${R.pts}</b><span>${t('endPts')}</span></div></div>
 ${topDone?`<p class="okk"><b>${t(pro()?'topOk':'qEnd')}</b></p>`:''}${R.redo.length?`<p><b>${t('endW')}</b></p><ul class="saved">${R.redo.map(w=>`<li>${btn('rSay',w,ic('sound'),'icb',`aria-label="${t('Listen')}"`)}<span lang="de"><b>${esc(w)}</b></span></li>`).join('')}</ul>`:''}
 ${btn('rMore','',t('more')+ic('right'),'btn acc wide')}<button class="btn alt wide" data-go="/">${t('enough')}</button></div>${offer()}`}
ACT.rMore=()=>{R=newRound(R.mode);drawRound(true);scrollTo(0,0)};
