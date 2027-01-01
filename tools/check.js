// Proverava da svaki jezik ima prevod za sve što ima srpski fajl, na istim mestima. Pokreće ga i tools/release.js.
const fs=require('fs'),path=require('path'),vm=require('vm'),dir=path.join(__dirname,'../js/');
const rd=f=>fs.readFileSync(dir+f,'utf8'),LANGS={};
const src=['content.js','content2.js','content3.js','a1.js','a1b.js','a1c.js','a2.js','a2b.js','b1.js','b2.js','c1.js','lang.js'].map(rd).join('\n');
const {LANGL,...G}=vm.runInNewContext(src+';({LANGL,STORIES,ORDER,GR,V,A1,A2,B1,B2,C1,DICT})');
for(const f of fs.readdirSync(dir+'lang'))vm.runInNewContext(rd('lang/'+f),{LANGS});
const bad=[],tags=s=>(s.match(/<[^>]*>/g)||[]).sort().join('');
const cmp=(a,b,p)=>{if(a&&typeof a==='object'){if(!b||Object.keys(a).join()!==Object.keys(b).join())bad.push(p+': drugačiji ključevi ili broj');else for(const k in a)cmp(a[k],b[k],p+'.'+k)}
 else if(typeof b!=='string'||!b.trim())bad.push(p+': nema prevoda');else if(tags(a)!==tags(b))bad.push(p+': druge oznake '+b.slice(0,60))};
for(const [l] of LANGL)LANGS[l]?cmp(LANGS.sr,LANGS[l],l):bad.push(l+': nema fajla');
// nemački sadržaj i srpski prevodi moraju imati isti broj redova
const n=(a,b,p)=>a.length!==b.length&&bad.push(`${p}: ${a.length} na nemačkom, ${b.length} prevoda`),R=LANGS.sr;
['STORIES','ORDER','GR','V','A1','A2','B1','B2','C1'].forEach(k=>{n(G[k],R[k],k);if(k[1]>0)G[k].forEach((T,i)=>['w','o','g','d'].forEach(x=>n(T[x],R[k][i]?.[x]||[],`${k}:${i}:${x}`)))});
for(const k in G.DICT)if(!R.DICT[k])bad.push('DICT: '+k);
if(bad.length){console.error(bad.slice(0,40).join('\n'),'\nukupno',bad.length);process.exit(1)}
