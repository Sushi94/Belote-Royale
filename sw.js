// Toujours la version en ligne ; la copie gardée sert seulement sans réseau.
const C='belote-royale';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(self.location.origin))return;
e.respondWith(fetch(r).then(x=>{const y=x.clone();if(x.ok)caches.open(C).then(c=>c.put(r,y));return x}).catch(()=>caches.match(r,{ignoreSearch:true})))});
