/* Prevodi: svaki jezik je u svom fajlu (js/lang/sr.js …), a telefon preuzima samo izabrani.
   Nemački sadržaj je u js/content*.js i js/a1.js … c1.js. Prevod stoji na istom rednom broju kao nemački red.
   Nov jezik: dodaj fajl sa svim istim ključevima kao sr.js i red u LANGL, pa pokreni node tools/release.js (proverava da ništa ne nedostaje). */
const LANGS={},UI={};
const LANGL=[['sr','Srpski'],['en','English'],['hi','हिन्दी']];
// upisuje prevode jezika L u sadržaj; prevod je uvek na prvom mestu iza nemačkog dela
function fillLang(L){
 const each=(o,f)=>Object.keys(o).forEach(k=>f(k,o[k]));
 each(L.UI,(k,v)=>UI[k]=k==='TH'?v.map(x=>[x]):[v]);
 each(DICT,k=>DICT[k]=L.DICT[k]);
 STORIES.forEach((s,i)=>{s.t[0]=L.STORIES[i].t;s.s.forEach((x,j)=>x[1]=L.STORIES[i].s[j])});
 ORDER.forEach((x,i)=>x[1]=L.ORDER[i]);
 for(const [a,b] of [[OL,L.OL],[RL,L.RL],[PERSL,L.PERSL],[LEMMA,L.LEMMA],[TAG.cn,L.TAG.cn]])each(a,k=>a[k][0]=b[k]);
 each(TAG,(k,v)=>k!=='cn'&&(v[0]=L.TAG[k]));
 V.forEach((v,i)=>v.tr[0]=L.V[i]);
 TENSES.forEach((x,i)=>{x.d[0]=L.TENSES[i].d;x.r[0]=L.TENSES[i].r});
 GR.forEach((g,i)=>{const l=L.GR[i];g.t[0]=l.t;g.r[0]=l.r;g.e.forEach((x,j)=>x[1][0]=l.e[j])});
 each({A1,A2,B1,B2,C1},(n,T)=>T.forEach((x,i)=>{const l=L[n][i];x.t[0]=l.t;x.r[0]=l.r;
  x.w.forEach((w,j)=>w[3]=l.w[j]);x.o.forEach((o,j)=>o[1]=l.o[j]);x.g.forEach((g,j)=>g[2]=l.g[j]);x.d.forEach((d,j)=>{d[2][0]=l.d[j][0];d[3][0]=l.d[j][1]})}))}
