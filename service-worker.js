const CACHE='stargazer-shell-v1.1.0';
const assets=['./','./index.html','./config.js','./sync.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(assets))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('stargazer-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 if(e.request.mode==='navigate'){e.respondWith(caches.match('./index.html').then(c=>c||fetch(e.request)));return;}
 const url=new URL(e.request.url); if(!assets.some(a=>new URL(a,self.registration.scope).href===url.href))return;
 e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request)));});
