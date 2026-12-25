const C='uber-control-v11';
const F=['./','./index.html','./manifest.json','./firebase-config.js','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k.startsWith('uber-control')&&k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
// Primero la red (para recibir actualizaciones); sin internet, la copia guardada.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(e.request.method!=='GET'||![location.host,'www.gstatic.com','cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'].includes(u.host))return;
e.respondWith(fetch(e.request).then(r=>{const q=r.clone();caches.open(C).then(c=>c.put(e.request,q));return r}).catch(()=>caches.match(e.request)))});
