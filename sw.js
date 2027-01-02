// Codice e mappa: sempre dalla rete, la copia salvata serve solo quando manca. Modelli e immagini: subito dalla copia, aggiornata per la volta dopo.
const N='gesualdo-2',PESANTI=/\/m\/[^/]+\.glb$|\.(jpg|webp|png)$/;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=N).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname)||/admin/.test(u.pathname))return;
 const rete=async o=>{const r=await fetch(q,o);if(r.ok&&r.status==200){const c=await caches.open(N);c.put(q,r.clone()).catch(()=>{})}return r};
 if(PESANTI.test(u.pathname)&&!/ground\.png$/.test(u.pathname))e.respondWith(caches.match(q).then(c=>{if(c){if(!(Date.now()-Date.parse(c.headers.get('date')||0)<216e5))e.waitUntil(new Promise(r=>setTimeout(r,2e4)).then(()=>rete({cache:'no-cache'})).catch(()=>{}));return c}return rete()}));
 else e.respondWith(rete(q.mode=='navigate'?undefined:{cache:'no-cache'}).catch(async x=>{const c=await caches.match(q,{ignoreSearch:q.mode=='navigate'});if(c)return c;throw x}))});
