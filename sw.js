// Version 2026.12.25-6b71 : hors ligne d'abord possible, mise à jour dès qu'il y a du réseau
const C='carnet-2026.12.25-6b71',D='carnet-data-6a8b0b',G=['communes.json','codes/route.json','codes/penal.json','codes/cpp.json','codes/csi.json'],F=['./','index.html','jspdf.js','geist.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('carnet-')&&x!==C&&x!==D).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const data=async()=>{const c=await caches.open(D);for(const u of G)if(!await c.match(u))try{await c.add(u)}catch(e){}};
self.addEventListener('activate',e=>e.waitUntil(data()));self.addEventListener('message',e=>{if(e.data=='data')e.waitUntil(data())});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
if(e.request.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C),old=await c.match('./');const net=fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok)c.put('./',r.clone());return r});if(!old)return net;return Promise.race([net.then(r=>r.ok?r:old),new Promise(f=>setTimeout(()=>f(old),2500))]).catch(()=>old)})());return}
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(x=>{if(x.ok&&u.pathname.endsWith('.json')){const y=x.clone();caches.open(D).then(c=>c.put(e.request,y))}return x})))});
