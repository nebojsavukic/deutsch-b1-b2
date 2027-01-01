/* Kratki krugovi: 8 malih zadataka različite vrste, jedan po jedan, za izabrani nivo i zanimanje.
   Zadaci sa oznakom (id) nose bodove iz baze; parovi, slušanje, čitanje i razgovor su bez bodova. */
Object.assign(UI,{
fwd:['Dalje','Next','आगे'],go:['Kreni','Go','शुरू करें'],goOn:['Nastavi krug','Continue the round','राउंड जारी रखें'],goP:['Kratak krug, oko 3 do 5 minuta','A short round, about 3 to 5 minutes','छोटा राउंड, लगभग 3 से 5 मिनट'],
light:['Lagani krug','Easy round','आसान राउंड'],lightP:['Samo reči i slušanje, za umorne dane','Only words and listening, for tired days','सिर्फ़ शब्द और सुनना, थके दिनों के लिए'],
course:['Nivo i zanimanje','Level and profession','स्तर और पेशा'],level:['Nivo','Level','स्तर'],job:['Zanimanje','Profession','पेशा'],change:['Promeni','Change','बदलें'],soon:['uskoro','coming soon','जल्द'],
courseP:['Osnova je ista za sve. Uz nju u svakom krugu dobijaš i zadatke za svoj posao.','The basics are the same for everyone. Each round also includes tasks for your job.','बुनियाद सबके लिए एक है। हर राउंड में आपके काम के अभ्यास भी होते हैं।'],
j_all:['Samo osnova','Basics only','सिर्फ़ बुनियाद'],j_care:['Nega i medicina','Care and medicine','देखभाल और चिकित्सा'],j_horeca:['Ugostiteljstvo i hoteli','Hospitality','होटल और रेस्तराँ'],j_bau:['Građevina i zanati','Construction and trades','निर्माण और कारीगरी'],
kPairs:['Spoji parove','Match the pairs','जोड़े मिलाएँ'],kListen:['Koju reč čuješ?','Which word do you hear?','आपको कौन सा शब्द सुनाई देता है?'],kArt:['Koji je član?','Which article?','कौन सा आर्टिकल?'],kGram:['Dopuni rečenicu','Complete the sentence','वाक्य पूरा करें'],kRead:['Pročitaj i odgovori','Read and answer','पढ़ें और जवाब दें'],
kTalk:['Šta odgovaraš?','What do you answer?','आप क्या जवाब देंगे?'],topic:['Tema','Topic','विषय'],topOk:['Tema je uvežbana. Sledeća te čeka u novom krugu.','Topic practised. The next one is waiting in a new round.','विषय का अभ्यास हो गया। अगला विषय नए राउंड में है।'],
dueN:['Reči za ponavljanje danas','Words to review today','आज दोहराने के शब्द'],
tryA:['Nije to. Probaj ponovo.','Not that one. Try again.','यह नहीं है। फिर से कोशिश करें।'],why:['Zašto?','Why?','क्यों?'],mute:['Sada ne mogu da slušam','I can’t listen right now','अभी नहीं सुन सकता'],again:['Ponavljanje','Once more','दोबारा'],
endH:['Krug je gotov!','Round complete!','राउंड पूरा!'],endOk:['iz prve tačno','right the first time','पहली बार में सही'],endPts:['bodova u krugu','points this round','इस राउंड में अंक'],endW:['Ovo vredi ponoviti:','Worth another look:','इन्हें दोहराना अच्छा रहेगा:'],more:['Još jedan krug','Another round','एक और राउंड'],enough:['Dosta za sada','Enough for now','अभी के लिए बस']});

// ready: ima sadržaja; ostali nivoi i zanimanja se prikazuju kao „uskoro“
const LVLS=[['A1',1],['A2',1],['B1',1],['B2',1],['C1']],JOBS=[['all',1],['care',1],['horeca'],['bau']];
const lvl=()=>LVLS.some(x=>x[1]&&x[0]===S.lvl)?S.lvl:'B1',job=()=>JOBS.some(x=>x[1]&&x[0]===S.job)?S.job:'all';
const CARE=/Patient|Arzt|Ärzt|Pfleg|Station|Medik|Krank|Schmerz|Wunde|Verband|Blut|Operation|operiert/;
const B2RULE=['nachdem','k1','je','modv'].map(k=>RL[k]),B2TENSE=['plusq','fut2','k2v'];

/* ---------- SASTAVLJANJE KRUGA ---------- */
const cache={};
// imenice iz priča: {k: reč iz rečnika, n: [član, imenica], lvl, care}
function wordList(){return cache.n||=(()=>{const m={};STORIES.forEach(st=>st.s.forEach(s=>(s[0].match(/[A-Za-zÄÖÜäöüß]+/g)||[]).forEach(w=>{const k=w.toLowerCase(),n=/^[A-ZÄÖÜ]/.test(w)&&DICT[k]&&NOUN[k];if(!n)return;
 const x=m[n[1]]||={k,n,lvl:st.lvl,care:false};if(st.lvl==='B1')x.lvl='B1';if(st.th===4)x.care=true})));return Object.values(m)})()}
const okLvl=l=>l==='B1'||lvl()==='B2';
// n članova liste: nerešeni pre rešenih, a za izabrano zanimanje najmanje "min" iz njega
function take(list,n,min,id){
 const by=a=>{const s=shuffle(a);return[...s.filter(x=>!S.done[id(x)]),...s.filter(x=>S.done[id(x)])]};
 const own=job()==='all'?[]:by(list.filter(x=>x.care)).slice(0,min);
 return[...own,...by(list.filter(x=>!own.includes(x)))].slice(0,n)}
const care=()=>job()!=='all';
// reč sa članom ili bez njega, prevod i sličica (sličice ima samo A1)
const deOf=x=>x.n.join(' ').trim(),trOf=x=>x.tr?x.tr[li()]:trL(x.k),wordHtml=n=>n[0]?nounHtml(n):esc(n[1]);
const artTask=x=>({t:'pick',kind:'kArt',id:'a:'+x.n[1],big:x.n[1],sub:(x.pic?x.pic+' ':'')+trOf(x),opts:['der','die','das'],right:x.n[0],art:1,say:deOf(x),word:x});
function listenTask(x,all){const o=shuffle(all.filter(y=>y.n[1]!==x.n[1])).slice(0,3);return{t:'pick',kind:'kListen',listen:deOf(x),opts:shuffle([x,...o]).map(deOf),right:deOf(x),sub2:(x.pic?x.pic+' ':'')+trOf(x),word:x}}
function pairsTask(list){const tr=new Set(),p=[];for(const x of list){const r=trOf(x);if(p.length<4&&r&&!tr.has(r)){tr.add(r);p.push([x.n,(x.pic?x.pic+' ':'')+r,x])}}
 return{t:'pairs',kind:'kPairs',p,l:shuffle([0,1,2,3]),r:shuffle([0,1,2,3]),ok:[],sel:null}}
function gramTasks(n){const all=GR.flatMap((g,i)=>okLvl(g.l)?g.q.map((q,j)=>({g,q,id:`g:${i}:${j}`,care:CARE.test(q[0])})):[]);
 return take(all,n,1,x=>x.id).map(x=>({t:'pick',kind:'kGram',id:x.id,text:x.q[0],opts:shuffle(x.q[1]),right:x.q[1][0],why:L3(x.g.r),say:x.q[0].replace('___',x.q[1][0])}))}
function orderTask(){const all=ORDER.map((o,i)=>({o,i,id:'o:'+i,care:ORDER_TH[i]==='care'})).filter(x=>okLvl(B2RULE.includes(x.o[5])?'B2':'B1'));
 const {o,id}=take(all,1,1,x=>x.id)[0],w=o[0].split(' ');
 return{t:'build',kind:'tOrder',id,text:o[li()+1],ways:[o[0],...(o[6]||[])].map(x=>x.split(' ')),pool:shuffle(w.map((x,j)=>({w:x,j}))),pos:[],why:L3(o[5]),bad:'wrongW'}}
function tenseTask(){const T=shuffle(TENSES.filter(x=>okLvl(B2TENSE.includes(x.k)?'B2':'B1')))[0],vs=V.filter(v=>['pflegen','helfen','messen','waschen'].includes(v.i)),v=shuffle(care()?vs:V)[0],p=Math.random()*6|0,s=sentence(v,p,T.k),need=[s.fin,...s.rest],pool=[...need];
 for(const c of shuffle([v.pr[p],v.pt[p],v.i,v.p2,AUX.haben.pr[p],AUX.sein.pr[p],AUX.werden.pr[p],v.pr[(p+2)%6]]))if(pool.length<need.length+2&&!pool.includes(c))pool.push(c);
 return{t:'build',kind:'tTense',id:`t:${v.i}:${p}:${T.k}`,text:`${v.i} (${v.tr[li()]}) · ${T.n}`,frame:[cap(PERS[p]),v.c],ways:[need],pool:shuffle(pool.map((w,j)=>({w,j}))),pos:[],why:L3(T.r),full:s.txt,bad:'wrongForm'}}
function readTask(){const all=STORIES.flatMap((st,i)=>okLvl(st.lvl)?QZ[i].map(q=>({st,q,care:st.th===4})):[]);
 const {st,q}=take(all,1,1,()=>'')[0],at=q[2],lines=st.s.slice(Math.max(0,at-1),at+1);
 return{t:'pick',kind:'kRead',lines:lines.map(x=>x[0]),tr:lines.map(x=>x[li()+1]).join(' '),text:q[0],opts:shuffle(q[1]),right:q[1][0]}}
/* Ponavljanje: reč se vraća posle 1, 3, 7, 14 i 30 dana; posle greške opet sutra. S.rep: {reč: [korak, dan]}, čuva se na uređaju. */
const GAPS=[1,3,7,14,30],dayNo=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
function rep(x,ok){const k=deOf(x),r=(S.rep||={})[k],d=dayNo();
 if(ok&&r&&r[1]>d)return; // već uvežbana, još nije na redu
 const n=ok?Math.min(r?r[0]+1:0,GAPS.length-1):0;S.rep[k]=[n,d+GAPS[n]];save()}
const allWords=()=>cache.all||=[...wordList(),...Object.values(COURSE).flat().flatMap(topWords)].filter((x,i,a)=>a.findIndex(y=>deOf(y)===deOf(x))===i);
const dueWords=()=>{const d=dayNo();return allWords().filter(x=>S.rep?.[deOf(x)]?.[1]<=d).sort((a,b)=>S.rep[deOf(a)][1]-S.rep[deOf(b)][1])};
// najviše tri reči za ponavljanje na početak spiska
const withDue=(w,due=dueWords().slice(0,3))=>[...due,...w.filter(x=>!due.some(y=>deOf(y)===deOf(x)))];

/* A1, A2 i B1: krug iz teme koja je na redu, a uz izabrano zanimanje i iz njegove teme. Novi nivo samo dodaj u COURSE. */
const COURSE={A1,A2,B1},tops=()=>COURSE[lvl()]; // undefined za B2, on ide iz priča
const tid=(i,k,j)=>`${lvl().toLowerCase()}:${i}:${k}:${j}`;
// at: mesto na spisku, jer redni broj teme ne sme da se menja
const baseTops=()=>tops().map((x,i)=>i).filter(i=>tops()[i].job==='all').sort((a,b)=>(tops()[a].at??a)-(tops()[b].at??b)),topIds=i=>[...tops()[i].o.map((_,j)=>tid(i,'o',j)),...tops()[i].g.map((_,j)=>tid(i,'g',j))];
const topOk=i=>i!==undefined&&doneOf(topIds(i))>=topIds(i).length*.8;
const top1=()=>{const l=baseTops();return l.includes(S.top)?S.top:l.find(i=>!topOk(i))??l.at(-1)};
// teme izabranog zanimanja: izabrana, pa prva nedovršena, a kad su sve gotove, svaki dan druga
const jobTops=()=>care()?tops().map((x,i)=>i).filter(i=>tops()[i].job===job()):[];
const topJ=()=>{const l=jobTops();return l.includes(S.topJ)?S.topJ:l.find(i=>!topOk(i))??l[dayNo()%l.length]};
const topWords=T=>T.w.map(([a,w,pic,...tr])=>({n:[a,w],k:w.toLowerCase(),pic,tr}));
const topGram=(i,n)=>take(tops()[i].g.map((q,j)=>({q,id:tid(i,'g',j)})),n,0,x=>x.id).map(({q,id})=>({t:'pick',kind:'kGram',id,text:q[0],opts:shuffle(q[1]),right:q[1][0],trq:q[li()+2],why:L3(tops()[i].r),say:q[0].replace('___',q[1][0])}));
function topOrder(i){const {o,id}=take(tops()[i].o.map((o,j)=>({o,id:tid(i,'o',j)})),1,0,x=>x.id)[0];
 return{t:'build',kind:'tOrder',id,text:o[li()+1],ways:[o[0],...(o[4]||[])].map(x=>x.split(' ')),pool:shuffle(o[0].split(' ').map((w,j)=>({w,j}))),pos:[],bad:'wrongW'}}
const topTalk=(i,n)=>shuffle(tops()[i].d).slice(0,n).map(d=>({t:'pick',kind:'kTalk',text:d[0],auto:d[0],opts:shuffle(d[1]),right:d[1][0],trq:`${d[2][li()]} – ${d[3][li()]}`,say:d[1][0]}));
function topRound(mode){
 const T=top1(),own=topJ()??T,fresh=l=>shuffle(l).sort((a,b)=>(S.known?.[a.n[1]]||0)-(S.known?.[b.n[1]]||0));
 let w=fresh(topWords(tops()[T])),c=own===T?w.slice(4).concat(w.slice(0,4)):fresh(topWords(tops()[own]));if(mode!=='light')w=withDue(w);const noun=l=>l.find(x=>x.n[0]);
 if(mode==='light'){w=withDue(w.reverse());c=own===T?w.slice(8):c.reverse(); // poznate prvo
  const [d]=topTalk(own,1);return[pairsTask(w),listenTask(w[4],w),artTask(noun(c)),listenTask(c[1],c),pairsTask(c.slice(4)),d]}
 const [g1,g2]=own===T?topGram(T,2):[...topGram(T,1),...topGram(own,1)];
 // B1 ima i priče, red reči i vremena iz starijih vežbi: deo zadataka u krugu dolazi odatle
 const old=(f,g)=>lvl()==='B1'&&Math.random()<.4?f():g();
 return[pairsTask(w),listenTask(w[0],w),g1,old(readTask,()=>topTalk(T,1)[0]),artTask(noun(c)),old(orderTask,()=>topOrder(Math.random()<.35?own:T)),pairsTask(c.filter(x=>!w.slice(0,4).includes(x))),old(tenseTask,()=>g2)]}
let R=null; // {key, q:[zadaci], i, first, scored, pts, redo:[], end}
let noSound=false;
function newRound(mode){
 if(tops()){const q=topRound(mode).filter(x=>!noSound||!x.listen);return{key:modeKey(mode),mode,top:top1(),was:topOk(top1()),topJ:topJ(),wasJ:topOk(topJ()),q,n:q.length,i:0,first:0,pts:0,redo:[],end:false}}
 const all=wordList().filter(x=>okLvl(x.lvl)||care()&&x.care);let q;
 if(mode==='light'){ // poznate reči prvo
  const kn=x=>S.known?.[x.n[1]]||S.saved.includes(x.k)?0:1,w=shuffle(all).sort((a,b)=>kn(a)-kn(b)||(care()?b.care-a.care:0)).slice(0,14);w.splice(0,w.length,...withDue(w));
  q=[pairsTask(w),listenTask(w[4],all),artTask(w[5]),listenTask(w[6],all),pairsTask(shuffle(w.slice(7))),artTask(w[8])]}
 else{const w=withDue(take(all,8,4,x=>'w:'+x.n[1])),[a]=take(all,1,Math.random()<.5?1:0,x=>'a:'+x.n[1]),[g1,g2]=gramTasks(2);
  q=[pairsTask(w),artTask(a),g1,listenTask(w[0],all),orderTask(),readTask(),tenseTask(),g2]}
 if(noSound)q=q.filter(x=>!x.listen);
 return{key:modeKey(mode),mode,q,n:q.length,i:0,first:0,pts:0,redo:[],end:false}}

/* ---------- PRIKAZ ---------- */
const modeKey=m=>[m,lvl(),job(),S.lang,tops()?[S.top,S.topJ]:''].join(),open=m=>R&&!R.end&&R.key===modeKey(m)&&(R.i>0||R.q[0].miss||R.q[0].ok?.length);
const goCard=()=>`<section class="card gocard"><div class="gol"><span><b>${lvl()}</b> · ${tops()?esc(L3(tops()[top1()].t))+(care()?' · ':''):''}${tops()&&!care()?'':t('j_'+job())}</span><button class="lnk" data-go="/course">${t('change')}</button></div>
 <button class="btn acc wide" data-go="/round">${t(open('round')?'goOn':'go')}${ic('right')}</button><p class="mut">${t('goP')}${dueWords().length?`<br><b>${t('dueN')}: ${dueWords().length}</b>`:''}</p>
 <button class="btn alt wide" data-go="/light"><span class="tt"><b>${t(open('light')?'goOn':'light')}</b><small>${t('lightP')}</small></span></button></section>`;
PAGES.course={tab:'/',up:'/',title:()=>t('course'),html:()=>{
 const row=(act,list,cur,name)=>`<div class="opts pickl">${list.map(([k,on])=>btn(act,k,`${name(k)}${on?'':` <small>${t('soon')}</small>`}`,'chipbtn',`aria-pressed="${k===cur}"${on?'':' disabled'}`)).join('')}</div>`;
 const tiles=(h,l,on)=>`<h2>${h}</h2><div class="tiles">${l.map(i=>`<button class="tile${i===on?' ontop':''}" data-do="setT" data-v="${i}" aria-pressed="${i===on}"><span class="tt"><b>${esc(L3(tops()[i].t))}</b>${bar(doneOf(topIds(i)),topIds(i).length)}<small>${doneOf(topIds(i))} / ${topIds(i).length} ${t('solved')}</small></span></button>`).join('')}</div>`;
 return`<p class="mut">${t('courseP')}</p><div class="card"><h2>${t('level')}</h2>${row('setL',LVLS,lvl(),k=>k)}<h2 class="mt">${t('job')}</h2>${row('setJ',JOBS,job(),k=>t('j_'+k))}</div>${tops()?tiles(t('topic'),baseTops(),top1())+(care()?tiles(t('j_'+job()),jobTops(),topJ()):''):''}<button class="btn acc wide mt" data-go="/round">${t('go')}${ic('right')}</button>`}};
ACT.setL=k=>{if(k!==S.lvl){delete S.top;delete S.topJ}S.lvl=k;save();render()};ACT.setT=v=>{S[baseTops().includes(+v)?'top':'topJ']=+v;save();render()};ACT.setJ=k=>{S.job=k;save();render()};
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
 const topDone=R.top!==undefined&&!R.was&&topOk(R.top);if(topDone&&S.top===R.top){delete S.top;save()}
 if(!R.wasJ&&R.topJ!==undefined&&R.topJ===S.topJ&&topOk(R.topJ)){delete S.topJ;save()}
 $('rBox').innerHTML=`<div class="card rend"><p class="rstar" aria-hidden="true">★</p><h1>${t('endH')}</h1><div class="stats two"><div><b>${R.first} / ${R.n}</b><span>${t('endOk')}</span></div><div><b>${R.pts}</b><span>${t('endPts')}</span></div></div>
 ${topDone?`<p class="okk"><b>${t('topOk')}</b></p>`:''}${R.redo.length?`<p><b>${t('endW')}</b></p><ul class="saved">${R.redo.map(w=>`<li>${btn('rSay',w,ic('sound'),'icb',`aria-label="${t('Listen')}"`)}<span lang="de"><b>${esc(w)}</b></span></li>`).join('')}</ul>`:''}
 ${btn('rMore','',t('more')+ic('right'),'btn acc wide')}<button class="btn alt wide" data-go="/">${t('enough')}</button></div>`}
ACT.rMore=()=>{R=newRound(R.mode);drawRound(true);scrollTo(0,0)};
