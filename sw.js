/* a ogni modifica dell'app questa versione deve cambiare: e' cosi' che i telefoni la rilevano */
const C='tessere-24.12.2026-19:40',F=['./','bwip.js','zxing-reader.js','zxing-wasm.js','manifest.webmanifest','icon-192.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data==='attiva')skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tessere-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
/* i file dell'app vengono tutti dalla stessa versione; il resto (i caratteri) dalla rete, con copia per quando non c'e' */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request).then(h=>h||fetch(e.request).then(r=>{if(new URL(e.request.url).origin!==location.origin&&(r.ok||r.type==='opaque'))c.put(e.request,r.clone());return r}))))});
