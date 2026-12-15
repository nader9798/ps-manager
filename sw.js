const C='psm-v1',SH=['./','index.html','manifest.webmanifest','firebase-config.js','icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SH)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!='GET'||!(u.origin==location.origin||u.hostname=='www.gstatic.com'))return;
  e.respondWith(fetch(r).then(x=>{const cp=x.clone();caches.open(C).then(c=>c.put(r,cp));return x})
    .catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
});
