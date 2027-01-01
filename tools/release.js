// Pre svakog objavljivanja: node tools/release.js
// Upisuje istu oznaku verzije u index.html i sw.js, da pregledač nikad ne spoji staru skriptu sa novom stranicom.
const fs=require('fs'),path=require('path'),h=require('crypto').createHash('sha256');
process.chdir(path.join(__dirname,'..'));
let html=fs.readFileSync('index.html','utf8').replace(/((?:src|href)="(?:js|css)\/[\w.]+)(?:\?v=\w+)?"/g,'$1"');
require('./check.js');
const files=[...html.matchAll(/(?:src|href)="((?:js|css)\/[\w.]+)"/g)].map(m=>m[1]);
let sw=fs.readFileSync('sw.js','utf8').replace(/const V='\w*'/,"const V='0'").replace(/const CODE=\[.*?\]/,`const CODE=[${files.map(f=>`'${f}'`)}]`);
h.update(html);h.update(sw);for(const f of[...files,...fs.readdirSync('js/lang').sort().map(f=>'js/lang/'+f),...fs.readdirSync('img').sort().map(f=>'img/'+f)])h.update(fs.readFileSync(f));
const v=h.digest('hex').slice(0,10);
fs.writeFileSync('index.html',html.replace(/((?:src|href)="(?:js|css)\/[\w.]+)"/g,`$1?v=${v}"`));
fs.writeFileSync('sw.js',sw.replace("const V='0'",`const V='${v}'`));
console.log('verzija',v);
