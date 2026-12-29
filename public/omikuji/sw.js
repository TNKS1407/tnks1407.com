// keeps the page for places without internet: network first, the stored copy if there is none
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('omikuji').then(c=>c.add('./')))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method=='GET')e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open('omikuji').then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
