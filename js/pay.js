/* Pretplata: besplatna je prva tema svakog nivoa i zanimanja, ostalo se otključava mesečno ili godišnje.
   Dok je PAY.on false, aplikacija je cela otvorena. Probni prikaz: ?pretplata=proba (isključuje se sa ?pretplata=ne); tada se ništa ne naplaćuje.
   Ovo je samo prikaz: pravo zaključavanje radi baza, kad se poveže naplata. */
const PAY={on:false,month:7.99,year:59.99};
{const m=location.search.match(/[?&]pretplata=(\w+)/)?.[1];if(m){if(m==='proba')S.payT=1;else{delete S.payT;delete S.proT}save();history.replaceState(history.state,'',location.pathname+location.hash)}}
const payOn=()=>PAY.on||!!S.payT,pro=()=>!payOn()||!!S.proT;
const eur=x=>new Intl.NumberFormat(S.lang,{style:'currency',currency:'EUR'}).format(x);
// šta je otvoreno bez pretplate: uvek prvo sa spiska, a red reči iz prve teme
const FREE_O=8,openTop=i=>pro()||i===jobTops()[0];
const locked=(p,a)=>!pro()&&(p==='tense'||p==='story'&&+a!==storyList()[0]||p==='topic'&&a!==gList()[0]);
const lockI=()=>`<span class="lock">${ic('lock')}</span>`;
const offer=()=>pro()?'':`<button class="tile offer" data-go="/plans"><span class="tic">${ic('lock')}</span><span class="tt"><b>${t('plT')}</b><small>${t('plS')}</small></span></button>`;
let plan='year';
PAGES.plans={tab:'/',up:'/',title:()=>t('plans'),html:()=>{
 if(payOn()&&pro())return`<div class="card rend"><p class="rstar" aria-hidden="true">★</p><h1>${t('plOk')}</h1><p>${t('plTest')}</p><button class="btn acc wide" data-go="/">${t('begin')}${ic('right')}</button>${btn('payBack','',t('plBack'),'btn alt wide')}</div>`;
 const save=Math.round((1-PAY.year/12/PAY.month)*100),card=(k,name,price,per,sub,tag)=>btn('plan',k,`<span class="tt"><b>${name}</b><small>${sub}</small></span><span class="price">${tag?`<i class="pill">${tag}</i>`:''}<b>${price}</b><small>${per}</small></span>`,'tile plan',`role="radio" aria-checked="${plan===k}"`);
 return`<h1>${t('plT')}</h1><p class="mut">${t('plFree')}</p>
 <div class="plans" role="radiogroup" aria-label="${t('plans')}">${card('year',t('plY'),eur(PAY.year),t('perY'),t('plYs').replace('#',eur(PAY.year/12)),'−'+save+' %')}${card('month',t('plM'),eur(PAY.month),t('perM'),t('plMs'))}</div>
 <ul class="inc">${t('plInc').map(x=>`<li>${ic('check')}<span>${esc(x)}</span></li>`).join('')}</ul>
 ${btn('pay','',t('plGo')+ic('right'),'btn acc wide')}<p class="mut">${t(S.payT?'plTest':'plNote')}</p>`}};
ACT.plan=k=>{plan=k;render()};
ACT.pay=()=>{if(S.payT){S.proT=plan;save();render();scrollTo(0,0)}};
ACT.payBack=()=>{delete S.proT;save();render()};
