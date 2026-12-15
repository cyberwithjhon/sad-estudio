// Service worker mínimo: guarda la app para usarla sin conexión (solo en https).
const CACHE='sad-estudio-v17';
const FILES=['./','./index.html','./aso.html','./manifest.json','./icon-180.png','./icon-192.png','./icon-512.png','./assets/aso/c01.webp','./assets/aso/c02.webp','./assets/aso/c03.webp','./assets/aso/c04.webp','./assets/aso/c05.webp','./assets/aso/c06.webp','./assets/aso/c07.webp','./assets/aso/c08.webp','./assets/aso/c09.webp','./assets/aso/c10.webp','./assets/aso/c11.webp','./assets/aso/c12.webp','./assets/aso/c13.webp','./assets/aso/c14.webp','./assets/aso/c15.webp','./assets/aso/c16.webp','./assets/aso/c17.webp','./assets/aso/c18.webp','./assets/aso/c19.webp','./assets/aso/c20.webp','./assets/aso/c21.webp','./assets/aso/c22.webp','./assets/aso/c23.webp','./assets/aso/c24.webp','./assets/aso/c25.webp','./assets/aso/c26.webp','./assets/aso/c27.webp','./assets/aso/c28.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const img=e.request.destination==='image'||/\.(webp|png|jpe?g|gif|svg)$/i.test(new URL(e.request.url).pathname);
  if(img){
    // Imágenes: primero la copia guardada (se ven aunque la red vaya lenta o falle); si no hay, red.
    e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request.url.split('?')[0],cp));}return r;})));
    return;
  }
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
});
