// Keeps the hub page available offline. The apps themselves always load from the network.
const CACHE = 'apps-v5';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icons/hub.svg',
  'icons/apps/darts.svg', 'icons/apps/zeitkonto.svg', 'icons/apps/tagebuch.svg',
  'icons/apps/gymbook.svg', 'icons/apps/doppelkopf.svg', 'icons/apps/foto.svg', 'dev.html', 'vergleich.html'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request)));
});
