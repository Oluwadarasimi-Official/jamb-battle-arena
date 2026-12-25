// One-time cache kill-switch: clears stale v1-v8 caches that trapped old versions.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    const ks=await caches.keys();
    await Promise.all(ks.map(k=>caches.delete(k)));
    await self.registration.unregister();
    const clients=await self.clients.matchAll({type:'window'});
    clients.forEach(c=>c.navigate(c.url));
  })());
});
