// Hraní bez internetu. Nejdřív se zkusí síť, takže nová verze naskočí sama; bez sítě se hraje z uložené kopie.
// Na yomikgames.cz běží víc her: mazat se smí jen vlastní paměť (začíná na dorush-).
const C = 'dorush-2', F = ['./', 'manifest.webmanifest', 'ikona-180.png', 'ikona-192.png', 'ikona-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('dorush-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request.mode === 'navigate' ? './' : e.request, k))); }
    return r;
  }).catch(() => caches.open(C).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request)).then(r => r || Response.error())));
});
