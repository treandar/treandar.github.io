const C="tr-v7";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["/","/index.html","/me.jpg","/content.json"]).catch(()=>{})))});
self.addEventListener("activate",e=>{e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",e=>{const r=e.request;if(r.mode==="navigate"){e.respondWith(fetch(r,{cache:"no-store"}).catch(()=>caches.match("/")));return}if(r.method!=="GET"||new URL(r.url).origin!==location.origin||r.headers.has("range"))return;e.respondWith(fetch(r).then(res=>{if(res.ok&&!/\.mp4$/.test(r.url)){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
