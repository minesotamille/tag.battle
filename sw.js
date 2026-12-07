const CACHE='tag-battle-pwa-v4';
const base=new URL('./',self.location.href);
const index=new URL('index.html',base).href;
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'])).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('tag-battle-pwa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{const req=event.request,url=new URL(req.url);if(req.method!=='GET'||url.origin!==base.origin||!url.pathname.startsWith(base.pathname))return;
if(req.mode==='navigate'&&(url.pathname===base.pathname||url.pathname===new URL(index).pathname)){event.respondWith(fetch(req,{cache:'no-cache'}).then(async res=>{if(res.ok){const cache=await caches.open(CACHE);await cache.put(index,res.clone());}return res;}).catch(()=>caches.match(index)));return;}
if(['manifest.webmanifest','icon-192.png','icon-512.png'].some(n=>url.pathname===new URL(n,base).pathname))event.respondWith(fetch(req,{cache:'no-cache'}).then(async res=>{if(res.ok){const cache=await caches.open(CACHE);await cache.put(req,res.clone());}return res;}).catch(()=>caches.match(req)));});
