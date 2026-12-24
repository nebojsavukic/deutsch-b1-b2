/* ---------- VEŽBANJE SAČUVANIH REČI ---------- */
let W=null; // {kind:'cards'|'art', q:[reči], show, res, wrong:Set}
function trainBtns(){
 $('trainBtns').innerHTML=S.saved.length?`<button class="chipbtn" data-tr="cards">${t('trCards')}</button><button class="chipbtn" data-tr="art">${t('trArt')}</button>`:'';
 if(!S.saved.length)W=null;
 drawTrain()}
$('trainBtns').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 const k=b.dataset.tr,seen=new Set();
 W={kind:k,show:false,res:null,wrong:new Set(),q:shuffle(S.saved.filter(w=>{if(!DICT[w])return false;if(k==='cards')return true;
  const n=NOUN[w];if(!n||seen.has(n[1]))return false;seen.add(n[1]);return true}))};
 W.none=!W.q.length;drawTrain();$('train').scrollIntoView({behavior:'smooth',block:'center'})});
function drawTrain(){
 const c=$('train');c.hidden=!W;if(!W)return;
 const w=W.q[0],close=`<button class="btn alt" data-x="close">${t('close')}</button>`;
 if(!w){c.innerHTML=`<p style="margin:0 0 14px">${t(W.none?'trNone':'trEnd')}</p>${close}`;return}
 const n=NOUN[w],top=`<span class="pill">${t(W.kind==='cards'?'trCards':'trArt')}</span> <span class="mut">${t('left')}: ${W.q.length}</span>`;
 if(W.kind==='cards'){
  c.innerHTML=`${top}<p class="big">${esc(n?n[0]+' '+n[1]:w)}</p><p class="tw">${W.show?esc(DICT[w][S.lang]):'&nbsp;'}</p><div class="rowbtns">${W.show?`<button class="btn" data-x="know">${t('know')}</button><button class="btn alt" data-x="dont">${t('dont')}</button>`:`<button class="btn" data-x="flip">${t('flip')}</button>`}<button class="btn alt" data-x="say">${t('Listen')}</button>${close}</div>`;return}
 const ok=W.res!==null;
 c.innerHTML=`${top}<p class="big">${ok?`<em>${n[0]}</em> `:'___ '}${esc(n[1])}</p><p class="tw">${esc(DICT[w][S.lang])}</p><div class="opts">${['der','die','das'].map(a=>`<button class="opt${ok&&a===n[0]?' right':''}${W.wrong.has(a)?' wrong':''}" data-a="${a}"${ok||W.wrong.has(a)?' disabled':''}>${a}</button>`).join('')}</div><div class="feedback good">${ok?esc(t('correct')+ptsText(W.res)):''}</div><div class="rowbtns">${ok?`<button class="btn" data-x="next">${t('nextW')}</button>`:''}${close}</div>`}
$('train').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||!W)return;const w=W.q[0],n=NOUN[w],x=b.dataset.x;
 if(x==='close')W=null;
 else if(x==='flip')W.show=true;
 else if(x==='say'){say(n?n[0]+' '+n[1]:w);return}
 else if(x==='know'){W.q.shift();W.show=false}
 else if(x==='dont'){W.q.push(W.q.shift());W.show=false}
 else if(x==='next'){W.q.shift();W.res=null;W.wrong=new Set()}
 else if(b.dataset.a===n[0]){const at=W;W.res='';say(n[0]+' '+n[1]);finish('a:'+n[1],r=>{if(W===at&&W.q[0]===w){W.res=r||'';drawTrain()}})}
 else{miss('a:'+n[1]);W.wrong.add(b.dataset.a)}
 drawTrain()});
