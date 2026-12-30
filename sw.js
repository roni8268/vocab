// 網頁先抓最新版，沒網路才用存好的；音檔聽過一次就存起來
const C='vocab-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const keep=r=>{if(r.ok&&r.status===200){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r};
  e.respondWith(u.pathname.endsWith('.mp3')
    ?caches.match(e.request).then(h=>h||fetch(e.request).then(keep))
    :fetch(e.request).then(keep).catch(()=>caches.match(e.request).then(h=>h||caches.match('./'))));
});
