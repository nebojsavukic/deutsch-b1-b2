/* ---------- STANJE ---------- */
const KEY='deB1B2v1';
const guess=()=>{const l=(navigator.language||'').slice(0,2);return l==='hi'?'hi':['sr','hr','bs','sh','me'].includes(l)?'sr':'en'};
// done: urađene vežbe, miss: greške u započetim vežbama (ostaju i posle osvežavanja), user/nick: prijavljeni igrač
let S={saved:[],done:{},miss:{},lang:guess(),tab:'read',user:null,nick:'',pts:0,streak:0};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const missed=id=>S.miss[id]||0;
const miss=id=>{S.miss[id]=missed(id)+1;save()};
const storyDone=i=>QZ[i].every((_,q)=>S.done[`s:${i}:${q}`]);
const topicDone=i=>GR[i].q.every((_,q)=>S.done[`g:${i}:${q}`]);
// završena vežba: šalje broj grešaka bazi i javlja koliko je bodova dala
function finish(id,show){const m=missed(id);delete S.miss[id];S.done[id]=1;save();show(null);score(id,m).then(show)}
function ptsText(r){
 if(!r)return'';
 if(r==='guest')return' '+t('pGuest');
 if(r==='offline')return' '+t('pOffline');
 return r.counted?` +${r.points}`:' '+t('pAgain')}
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LI={sr:1,en:2,hi:3};
const li=()=>LI[S.lang]-1;
const t=k=>UI[k][li()];
let thF=-1;
const L3=x=>Array.isArray(x)?x[li()]:x;
function stats(){$('sPts').textContent=S.pts;$('accBtn').textContent=S.user?S.nick:t('login');$('sStreak').textContent=S.streak;$('sSaved').textContent=S.saved.length}
function say(x){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(x);u.lang='de-DE';u.rate=S.slow?.75:1;speechSynthesis.speak(u)}catch(e){}}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- JEZIK I KARTICE ---------- */
function applyUI(){
 document.documentElement.lang=S.lang;
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 $('toggleTr').textContent=t(showAll?'hideTr':'showTr');
 $('slowBtn').textContent=t('slow');$('slowBtn').setAttribute('aria-pressed',!!S.slow);
 $('sheet').setAttribute('aria-label',t('tRead'));
 const vs=$('tVerb').value,ps=$('tPer').value;
 $('tVerb').innerHTML=V.map((v,i)=>`<option value="${i}">${v.i} – ${esc(v.tr[li()])}</option>`).join('');
 $('tPer').innerHTML=PERSL.map((p,i)=>`<option value="${i}">${esc(p[li()])}</option>`).join('');
 $('tVerb').value=vs||'0';$('tPer').value=ps||'0';
}
function setLang(l){S.lang=l;save();document.querySelectorAll('#langs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));applyUI();renderStoryBtns();renderStory();renderSaved();renderOrder(false);renderTense();drawTaskHead();renderTopics();renderGram();closeSheet();stats();applyAccount()}
$('langs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setLang(b.dataset.l)});
function setTab(x){S.tab=x;save();document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===x));['read','order','tense','gram','rank'].forEach(id=>$(id).hidden=id!==x);closeSheet();const b=$('tabs').querySelector('[aria-selected=true]'),n=$('tabs');n.scrollLeft=b.offsetLeft-n.offsetLeft-(n.clientWidth-b.offsetWidth)/2;if(x==='rank')loadRank()}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setTab(b.dataset.t)});

/* ---------- ČITANJE ---------- */
let cur=0,showAll=false,selW=null;
function renderStoryBtns(){
 $('themeBtns').innerHTML=`<button class="chipbtn" aria-pressed="${thF<0}" data-th="-1">${t('all')}</button>`+UI.TH.map((x,i)=>`<button class="chipbtn" aria-pressed="${thF===i}" data-th="${i}">${esc(x[li()])}</button>`).join('');
 $('storyBtns').innerHTML=STORIES.map((s,i)=>thF>=0&&s.th!==thF?'':`<button class="chipbtn" aria-pressed="${i===cur}" data-i2="${i}">${esc(L3(s.t))} <span class="pill" style="margin-left:4px">${s.lvl}</span>${storyDone(i)?' ✓':''}</button>`).join('')}
$('themeBtns').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;thF=+b.dataset.th;renderStoryBtns()});
$('storyBtns').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=+b.dataset.i2;renderStoryBtns();renderStory();applyUI();closeSheet()});
function renderStory(){
 const st=STORIES[cur],L=LI[S.lang];
 $('storyPic').src=`img/s${cur}.webp`;$('storyPic').alt=L3(st.t);
 $('story').innerHTML=st.s.map((s,si)=>{
  const html=s[0].split(/([A-Za-zÄÖÜäöüß]+)/).map((p,i)=>i%2?`<span class="w" data-w="${esc(p.toLowerCase())}" data-s="${si}">${esc(p)}</span>`:esc(p)).join('');
  return `<span class="sent" data-s="${si}">${html}<button class="sbtn" data-tr="${si}">${t('sentB')}</button><button class="sbtn" data-say="${si}">${t('listen')}</button>${showAll?`<span class="tr">${esc(s[L])}</span>`:''}</span>`}).join('');
 const qz=QZ[cur]||[];
 $('sQuiz').innerHTML=`<span class="pill">${t('quiz')}</span><h3 style="margin:8px 0 0">${t('sQuiz')}</h3>`+qz.map((q,qi)=>`<div class="q" data-s="${q[2]}" data-id="s:${cur}:${qi}"><p>${qi+1}. ${esc(q[0])}</p><div class="opts">${shuffle(q[1].map((o,oi)=>({o,oi}))).map(x=>`<button class="opt" data-ok="${x.oi===0?1:0}">${esc(x.o)}</button>`).join('')}</div><div class="feedback no" style="font-weight:600"></div></div>`).join('')+'<div class="feedback good" id="sqFb"></div>';
}
$('sQuiz').addEventListener('click',e=>{
 const b=e.target.closest('.opt');if(!b)return;const q=b.closest('.q');if(q.dataset.solved)return;const fb=q.querySelector('.feedback');
 if(b.dataset.ok==='1'){b.classList.add('right');q.dataset.solved=1;closeSheet();
  finish(q.dataset.id,r=>{fb.className='feedback good';fb.textContent=t('correct')+ptsText(r)});renderStoryBtns();
  if([...$('sQuiz').querySelectorAll('.q')].every(x=>x.dataset.solved))$('sqFb').textContent=t('quizDone')}
 else{miss(q.dataset.id);b.disabled=true;b.classList.add('wrong');fb.textContent=t('hintS');mark(null,q.dataset.s);const el=document.querySelector(`.sent[data-s="${q.dataset.s}"]`);if(el)el.scrollIntoView({behavior:'smooth',block:'center'})}
});
$('story').addEventListener('click',e=>{
 const st=STORIES[cur],L=LI[S.lang],x=e.target;
 if(x.dataset.say!=null){say(st.s[x.dataset.say][0]);return}
 if(x.dataset.tr!=null){const s=st.s[x.dataset.tr];mark(null,x.dataset.tr);openSheet(s[0],s[L],'',null);return}
 if(x.classList.contains('w')){
  const d=DICT[x.dataset.w],s=st.s[x.dataset.s];
  document.querySelectorAll('.w.on').forEach(y=>y.classList.remove('on'));x.classList.add('on');mark(x,x.dataset.s);
  openSheet(x.textContent,d?d[S.lang]:t('noDict'),s[L],d?x.textContent:null)}
});
function mark(w,si){document.querySelectorAll('.sent.on').forEach(x=>x.classList.remove('on'));if(!w)document.querySelectorAll('.w.on').forEach(x=>x.classList.remove('on'));const el=document.querySelector(`.sent[data-s="${si}"]`);if(el)el.classList.add('on')}
function openSheet(w,tr,s,saveable){selW=saveable?saveable.toLowerCase():null;$('shW').textContent=w;$('shT').textContent=tr;$('shS').textContent=s;$('shSave').hidden=!saveable;$('shSave').textContent=selW&&S.saved.includes(selW)?t('saved'):t('save');$('sheet').hidden=false}
function closeSheet(){$('sheet').hidden=true;document.querySelectorAll('.w.on,.sent.on').forEach(x=>x.classList.remove('on'))}
$('shX').onclick=closeSheet;$('shSay').onclick=()=>say($('shW').textContent);
$('shSave').onclick=()=>{if(!selW||S.saved.includes(selW))return;S.saved.unshift(selW);savedChanged();$('shSave').textContent=t('saved');renderSaved()};
function renderSaved(){$('noSaved').hidden=S.saved.length>0;$('savedList').innerHTML=S.saved.map(k=>{const d=DICT[k];return`<li><span><b>${esc(k)}</b> – ${esc(d?d[S.lang]:'')}</span><button data-del="${esc(k)}">${t('del')}</button></li>`}).join('');stats();trainBtns()}
$('savedList').addEventListener('click',e=>{const k=e.target.dataset.del;if(k==null)return;S.saved=S.saved.filter(x=>x!==k);savedChanged();renderSaved()});
$('toggleTr').onclick=()=>{showAll=!showAll;$('toggleTr').textContent=t(showAll?'hideTr':'showTr');renderStory()};
$('slowBtn').onclick=()=>{S.slow=!S.slow;save();$('slowBtn').setAttribute('aria-pressed',S.slow);if(speechSynthesis.speaking)speechSynthesis.cancel()};
$('readAll').onclick=()=>say(STORIES[cur].s.map(s=>s[0]).join(' '));

/* ---------- RED REČI ---------- */
let oi=0,oPos=0,oMiss=0,oRes=null,oDone=false,oPool=[],oFbK=null;
function renderOrder(reset=true){
 const o=ORDER[oi],ans=o[0].split(' ');
 if(reset){oPos=0;oMiss=missed('o:'+oi);oRes=null;oDone=false;oFbK=null;oPool=shuffle(ans.map((w,i)=>({w,i})))}
 $('oProg').style.width=(oi/ORDER.length*100)+'%';
 $('oTag').textContent=`${oi+1} / ${ORDER.length} · ${L3(o[4])}`;
 $('oHint').textContent=o[LI[S.lang]];
 $('oAns').innerHTML=ans.slice(0,oPos).map(w=>`<span class="tk ok">${esc(w)}</span>`).join('')+(oDone?'<span style="font-size:24px">.</span>':'');
 $('oPool').innerHTML=oPool.filter(x=>!x.used).map(x=>`<button class="tk" data-i2="${x.i}">${esc(x.w)}</button>`).join('');
 $('oRule').innerHTML=`<b>${t('rule')}</b> `+L3(o[5]);$('oRule').hidden=!oDone;$('oNext').hidden=!oDone;$('oSay').hidden=!oDone;$('oSkip').hidden=oDone;
 oFeedback();
}
function oFeedback(){const f=$('oFb');if(!oFbK){f.textContent='';return}
 if(oFbK==='bad'){f.className='feedback no';f.textContent=t('wrongW')}
 else{f.className='feedback good';f.textContent=(oMiss?`${t('correct')} (${t('mistakes')}: ${oMiss})`:t('perfect'))+ptsText(oRes)}}
$('oPool').addEventListener('click',e=>{
 const b=e.target.closest('.tk');if(!b||oDone)return;
 const o=ORDER[oi],ans=o[0].split(' '),x=oPool.find(y=>y.i==b.dataset.i2);
 if(x.w===ans[oPos]){oPool.find(y=>!y.used&&y.w===x.w).used=1;oPos++;
  if(oPos===ans.length){oDone=true;oFbK='ok';say(o[0]);const at=oi;finish('o:'+oi,r=>{if(oi===at&&oDone){oRes=r;oFeedback()}})}
  renderOrder(false)}
 else{oMiss++;miss('o:'+oi);oFbK='bad';b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');oFeedback()}
});
$('oNext').onclick=()=>{oi=(oi+1)%ORDER.length;renderOrder()};
$('oSkip').onclick=()=>{oi=(oi+1)%ORDER.length;renderOrder()};
$('oSay').onclick=()=>say(ORDER[oi][0]);

/* ---------- VREMENA ---------- */
let tk='perf';
$('tTenses').innerHTML=TENSES.map(x=>`<button class="chipbtn" data-k="${x.k}">${x.n}</button>`).join('');
function renderTense(){
 const v=V[$('tVerb').value||0],p=+($('tPer').value||0),T=TENSES.find(x=>x.k===tk),s=sentence(v,p,tk),em=x=>`<em>${esc(x)}</em>`;
 document.querySelectorAll('#tTenses button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===tk));
 $('tDot').style.left=T.x+'%';$('tDot').className='dot'+(T.irr?' irr':'');
 $('tSent').innerHTML=`${cap(PERS[p])} ${em(s.fin)} ${esc(v.c)}${s.rest.map(x=>' '+em(x)).join('')}.`;
 $('tTr').textContent=`${T.n} = ${L3(T.d)} · ${v.tr[li()]}`;
 $('tRule').innerHTML=L3(T.r);
}
$('tTenses').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tk=b.dataset.k;renderTense();say(sentence(V[$('tVerb').value],+$('tPer').value,tk).txt)});
$('tVerb').onchange=renderTense;$('tPer').onchange=renderTense;

let X=null;
function newTask(){
 const v=V[Math.random()*V.length|0],p=Math.random()*6|0,T=TENSES[Math.random()*TENSES.length|0],s=sentence(v,p,T.k),need=[s.fin,...s.rest];
 const other=AUX[v.a==='sein'?'haben':'sein'];
 const cand=[v.pr[p],v.pt[p],v.i,v.p2,other.pr[p],other.pt[p],AUX.werden.pr[p],v.pr[(p+2)%6],'sein','haben'];
 const pool=[...need];for(const c of shuffle(cand)){if(pool.length>=need.length+4)break;if(!pool.includes(c))pool.push(c)}
 const id=`t:${v.i}:${p}:${T.k}`;
 X={id,v,p,T,s,need,pos:0,res:null,fb:null,pool:shuffle(pool).map((w,i)=>({w,i}))};
 drawTaskHead();drawTask();
}
function drawTaskHead(){
 if(!X)return;
 $('xTask').innerHTML=`<b>${esc(X.v.i)}</b> (${esc(X.v.tr[li()])}) · ${t('pers')} <b>${esc(PERSL[X.p][li()])}</b> · ${t('tense')} <b>${X.T.n}</b>`;
 const done=X.pos>=X.need.length,f=$('xFb');
 if(!X.fb)f.textContent='';else if(X.fb==='ok'){f.className='feedback good';f.textContent=t('correct')+ptsText(X.res)}else{f.className='feedback no';f.textContent=t(X.fb)}
 $('xRule').innerHTML=L3(X.T.r);$('xRule').hidden=!done;$('xTbl').hidden=!done;
 if(done)$('xTbl').innerHTML=TENSES.map(T=>`<tr class="${T.k===X.T.k?'cur':''}"><td>${T.n}</td><td>${esc(sentence(X.v,X.p,T.k).txt)}</td></tr>`).join('');
}
function drawTask(){
 const sl=i=>`<span class="slot${i<X.pos?' full':''}">${i<X.pos?esc(X.need[i]):'&nbsp;'}</span>`;
 $('xSlots').innerHTML=`<span>${cap(PERS[X.p])}</span>${sl(0)}<span>${esc(X.v.c)}</span>${X.need.slice(1).map((_,i)=>sl(i+1)).join('')}<span>.</span>`;
 $('xPool').innerHTML=X.pos>=X.need.length?'':X.pool.filter(x=>!x.used).map(x=>`<button class="tk" data-i2="${x.i}">${esc(x.w)}</button>`).join('');
}
$('xPool').addEventListener('click',e=>{
 const b=e.target.closest('.tk');if(!b)return;const x=X.pool.find(y=>y.i==b.dataset.i2);
 if(x.w===X.need[X.pos]){x.used=1;X.pos++;drawTask();
  if(X.pos===X.need.length){X.fb='ok';say(X.s.txt);const x0=X;finish(X.id,r=>{x0.res=r;if(X===x0)drawTaskHead()})}else X.fb=null;drawTaskHead()}
 else{miss(X.id);X.fb=X.pos===0?'firstFin':'wrongForm';b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');drawTaskHead()}
});
$('xNext').onclick=newTask;

/* ---------- GRAMATIKA ---------- */
let gi=0;
function renderTopics(){$('topics').innerHTML=GR.map((g,i)=>`<button class="topic${topicDone(i)?' done':''}" aria-pressed="${i===gi}" data-i2="${i}"><b>${esc(L3(g.t))}</b><span>${g.l}</span></button>`).join('')}
$('topics').addEventListener('click',e=>{const b=e.target.closest('.topic');if(!b)return;gi=+b.dataset.i2;renderTopics();renderGram();$('gCard').scrollIntoView({behavior:'smooth',block:'start'})});
function renderGram(){
 const g=GR[gi];
 $('gCard').innerHTML=`<span class="pill">${g.l}</span><h3 style="font-size:24px;margin:8px 0">${esc(L3(g.t))}</h3><p style="margin:0">${L3(g.r)}</p>
 <ul class="ex">${g.e.map(x=>`<li><b>${esc(x[0])}</b><br><span class="mut">${esc(L3(x[1]))}</span></li>`).join('')}</ul>
 <h4 style="margin:18px 0 0">${t('quiz')}</h4>${g.q.map((q,qi)=>`<div class="q" data-id="g:${gi}:${qi}"><p>${esc(q[0])}</p><div class="opts">${shuffle(q[1].map((o,oi)=>({o,oi}))).map(x=>`<button class="opt" data-ok="${x.oi===0?1:0}">${esc(x.o)}</button>`).join('')}</div><div class="feedback good"></div></div>`).join('')}
 <div class="feedback" id="gFb"></div>`;
}
$('gCard').addEventListener('click',e=>{
 const b=e.target.closest('.opt');if(!b)return;const q=b.closest('.q');if(q.dataset.solved)return;
 if(b.dataset.ok==='1'){b.classList.add('right');q.dataset.solved=1;finish(q.dataset.id,r=>{q.querySelector('.feedback').textContent=t('correct')+ptsText(r)});renderTopics();say(q.querySelector('p').textContent.replace('___',b.textContent));
  if([...$('gCard').querySelectorAll('.q')].every(x=>x.dataset.solved)){$('gFb').className='feedback good';$('gFb').textContent=t('topicDone')}}
 else{miss(q.dataset.id);b.disabled=true;b.classList.add('wrong')}
});

document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
