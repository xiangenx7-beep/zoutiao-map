// 有網路就拿最新的，沒網路用上次存的
const C='zt-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','config.js','font/zt.woff2','icon-192.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
const put=r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{})}return r};
if(/\/img\//.test(u.pathname))e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(put)));
else e.respondWith(fetch(e.request,{cache:'no-cache'}).then(put).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
