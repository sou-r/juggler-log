const CACHE='juggler-log-v1.5-pekanote';
const ASSETS=['./juggler.html','./manifest.webmanifest','./icon.png','./icon-192.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('juggler-log-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
  event.respondWith(fetch(req).then(res=>{if(res.ok&&new URL(req.url).pathname.startsWith(new URL(self.registration.scope).pathname)){const copy=res.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{}))}return res}).catch(async()=>{let hit=await caches.match(req);if(hit)return hit;if(req.mode==='navigate')return (await caches.match('./juggler.html'))||Response.error();return Response.error()}));
});
