const CACHE='jba-v14';
const ASSETS=['/','/index.html','/styles.css','/app.js','/config.js','/manifest.webmanifest','/data/accounting.js','/data/agricultural-science.js','/data/biology.js','/data/chemistry.js','/data/commerce.js','/data/computer-studies.js','/data/crs.js','/data/economics.js','/data/english.js','/data/geography.js','/data/government.js','/data/irs.js','/data/literature.js','/data/mathematics.js','/data/physics.js','/data/yoruba.js',
  '/icons/logo.png','/icons/logo-mark.png','/icons/icon-192.png','/icons/icon-512.png','/icons/icon-maskable-512.png',
  '/data/english.js','/data/biology.js','/data/chemistry.js','/data/physics.js'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==location.origin||url.pathname.startsWith('/api/'))return;
  const isNav=e.request.mode==='navigate'||/\.(js|css|html|webmanifest)$/.test(url.pathname);
  e.respondWith(
    caches.match(e.request,{ignoreSearch:true}).then(hit=>{
      const net=fetch(e.request).then(res=>{
        if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}
        return res;
      }).catch(()=>hit);
      return isNav?net.then(r=>r||hit):(hit||net);
    })
  );
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||'/';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if('focus' in c){c.navigate(url);return c.focus()}}
    return clients.openWindow(url);
  }));
});
