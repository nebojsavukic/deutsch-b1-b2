// Prvo mreža, a bez interneta (ili posle 4 s čekanja) sačuvana kopija.
const C='deutsch-v3',FILES=['./','css/app.css','js/supabase.js','js/content.js','js/content2.js','js/ui.js','js/api.js','js/app.js','js/words.js','js/account.js','manifest.webmanifest','icons/icon-192.png',...Array.from({length:11},(_,i)=>`img/s${i}.webp`),
 'fonts/figtree-latin-wght-normal.woff2','fonts/figtree-latin-ext-wght-normal.woff2','fonts/literata-latin-wght-normal.woff2','fonts/literata-latin-ext-wght-normal.woff2','fonts/noto-sans-devanagari-devanagari-wght-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('deutsch-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const old=()=>caches.match(r,{ignoreSearch:true});
 const net=fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x});
 const slow=new Promise(ok=>setTimeout(ok,4000)).then(old).then(x=>x||net);
 e.respondWith(Promise.race([net,slow]).catch(()=>old().then(x=>x||Response.error())));
});
