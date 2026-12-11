// Guarda la app para que abra sin internet. Sube VERSION cuando cambies archivos.
const VERSION = 'pyr-v10';
const FILES = ['./', './index.html', './manifest.webmanifest', './css/app.css?v=9', './js/f3d.js?v=9', './js/datos.js?v=9', './js/app.js?v=9', './icons/icon-192.png', './icons/apple-touch-icon.png',
  './figs/almeja_h.webp', './figs/birddog_h.webp', './figs/chin_h.webp', './figs/chinlift_h.webp', './figs/deadbug_h.webp', './figs/facepull_h.webp', './figs/foam_h.webp', './figs/gato_h.webp', './figs/lateral_h.webp', './figs/nino_h.webp', './figs/pared_h.webp', './figs/pared_test_h.webp', './figs/pecmin_h.webp', './figs/pect_h.webp', './figs/plancha_h.webp', './figs/psoas_h.webp', './figs/puente1_h.webp', './figs/puente_h.webp', './figs/remo_h.webp', './figs/resp90_h.webp', './figs/resp_h.webp', './figs/rumano_h.webp', './figs/sentado_h.webp', './figs/serrato_h.webp', './figs/serratoq_h.webp', './figs/thomas_h.webp', './figs/trap_h.webp', './figs/ytw_h.webp'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Red primero; sin internet, usa la copia guardada.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && new URL(e.request.url).origin === location.origin) { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
