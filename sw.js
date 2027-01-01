// Always asks the internet first, so updates show up. Saved copies are used only when offline.
const C='moon-and-hijri',A=["./","updates.json","astronomy.js","fonts.css","manifest.webmanifest","icon-180.png","icon-192.png","fonts/readex-pro-latin-400-normal.woff2","fonts/readex-pro-latin-500-normal.woff2","fonts/readex-pro-latin-600-normal.woff2","fonts/reem-kufi-latin-500-normal.woff2","fonts/reem-kufi-latin-600-normal.woff2","fonts/noto-naskh-arabic-arabic-600-normal.woff2","fonts/noto-naskh-arabic-arabic-700-normal.woff2"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))));
});
