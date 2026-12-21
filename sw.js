// Primero la red (siempre la versión nueva); si no hay conexión, la última copia guardada.
const C = 'planes-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    const copia = res.clone();
    caches.open(C).then(c => c.put(r, copia));
    return res;
  }).catch(() => caches.match(r).then(m => m || caches.match('./'))));
});
