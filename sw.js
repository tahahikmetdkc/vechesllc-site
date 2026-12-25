// Network first, so visitors get updates; saved copies are used when offline.
const C='veches-v18';
const SHELL=['/','/regulatory/','/decisions/','/security/','/automation/','/map/','/demos/','/training/','/industries/','/cases/','/join/','/skills/','/app/','/site.css','/tools.css','/site.js','/map.js','/check.js','/demos.js','/clash.js','/industries.js','/cases.js','/watch.js','/coverage.js','/robot.js','/assets/map-w.webp','/assets/vials-w.webp','/assets/lock.webp','/assets/robot.webp','/manifest.webmanifest','/assets/icon-192.png','/data/changes.json','/data/coverage.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok&&r.status===200){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}
    return r;
  }).catch(async()=>(await caches.match(e.request))||(e.request.mode==='navigate'&&await caches.match('/'))||Response.error()));
});
