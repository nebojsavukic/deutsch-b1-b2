// Ispisuje SQL sa svim vežbama iz js/content.js. Pokreni posle dodavanja sadržaja: node tools/items.js > supabase/items.sql
const fs=require('fs'),path=require('path'),vm=require('vm');
const src=['content.js','content2.js','content3.js','a1.js','a1b.js','a1c.js','a2.js','a2b.js','b1.js','b2.js','c1.js'].map(f=>fs.readFileSync(path.join(__dirname,'../js',f),'utf8')).join('\n');
const {QZ,ORDER,V,TENSES,GR,NOUN,A1,A2,B1,B2,C1}=vm.runInNewContext(src+';({QZ,ORDER,V,TENSES,GR,NOUN,A1,A2,B1,B2,C1})');
const TB={praes:4,praet:6,perf:6,plusq:8,fut1:8,k2:8,fut2:10,k2v:10},rows=[];
QZ.forEach((s,i)=>s.forEach((_,q)=>rows.push([`s:${i}:${q}`,'story',6,`s${i}`])));
ORDER.forEach((_,i)=>rows.push([`o:${i}`,'order',10,null]));
GR.forEach((g,i)=>g.q.forEach((_,q)=>rows.push([`g:${i}:${q}`,'gram',g.l==='B2'?8:6,null])));
V.forEach(v=>{for(let p=0;p<6;p++)TENSES.forEach(T=>rows.push([`t:${v.i}:${p}:${T.k}`,'tense',TB[T.k],null]))});
Object.entries({a1:A1,a2:A2,b1:B1,b2:B2,c1:C1}).forEach(([k,L])=>L.forEach((a,i)=>{a.o.forEach((_,j)=>rows.push([`${k}:${i}:o:${j}`,'order',6,null]));a.g.forEach((_,j)=>rows.push([`${k}:${i}:g:${j}`,'gram',4,null]))}));
new Set([...Object.values(NOUN).map(x=>x[1]),...[...A1,...A2,...B1,...B2,...C1].flatMap(a=>a.w.filter(x=>x[0]).map(x=>x[1]))]).forEach(w=>rows.push([`a:${w}`,'art',4,null]));
const q=x=>x===null?'null':typeof x==='number'?x:`'${x}'`;
console.log('insert into public.items(id,kind,base,grp) values\n'+rows.map(r=>`(${r.map(q).join(',')})`).join(',\n')+'\non conflict (id) do update set kind=excluded.kind,base=excluded.base,grp=excluded.grp;');
