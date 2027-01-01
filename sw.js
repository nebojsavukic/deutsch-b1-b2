// Stranica: prvo mreža, a bez interneta (ili posle 4 s čekanja) sačuvana kopija.
// Stilovi i skripte nose ?v= oznaku verzije, pa se stara i nova verzija nikad ne mešaju.
const V='91d53a5dde',C='deutsch-'+V;
const CODE=['css/app.css','js/supabase.js','js/content.js','js/content2.js','js/content3.js','js/lang.js','js/api.js','js/app.js','js/exercises.js','js/a1.js','js/a1b.js','js/a1c.js','js/a2.js','js/a2b.js','js/b1.js','js/b2.js','js/c1.js','js/pay.js','js/round.js','js/account.js'].map(f=>f+'?v='+V);
const REST=['manifest.webmanifest','icons/icon-192.png',...Array.from({length:11},(_,i)=>`img/s${i}.webp`),
 ...['figtree-latin','figtree-latin-ext','literata-latin','literata-latin-ext','noto-sans-devanagari-devanagari'].map(f=>`fonts/${f}-wght-normal.woff2`)];
// jezici koje je korisnik već koristio prelaze i u novu verziju; ostali se ne preuzimaju
const used=async()=>{const l=new Set();for(const k of await caches.keys())if(k.startsWith('deutsch-'))for(const r of await(await caches.open(k)).keys()){const m=r.url.match(/js\/lang\/\w+\.js/);if(m)l.add(m[0]+'?v='+V)}return[...l]};
self.addEventListener('install',e=>e.waitUntil(used().then(l=>caches.open(C).then(c=>c.addAll(['./',...CODE,...REST,...l].map(u=>new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('deutsch-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){
  const old=()=>caches.match('./');
  const net=fetch(r,{cache:'no-cache'});
  const slow=new Promise(ok=>setTimeout(ok,4000)).then(old).then(x=>x||net);
  e.respondWith(Promise.race([net,slow]).catch(()=>old().then(x=>x||Response.error())));
 }else e.respondWith(caches.match(r).then(x=>x||fetch(r)));
});
