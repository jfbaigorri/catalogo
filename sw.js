// Bump this revision whenever a file in the offline snapshot changes.
const cachePrefix = 'ansul-catalog-offline:' + self.registration.scope + ':';
const cacheName = cachePrefix + '20261210-1';
const offlineFiles = [
  'index.html',
  'app.js?v=offline-20261210',
  'styles.css?v=offline-20261210',
  'ansul.png',
  'icon.png?v=brasil',
  'inter-latin.woff2',
  'catalogo.enc?v=clave-v2',
  'partes.enc?v=catalogo-trilingue-20261210'
];
const scope = self.registration.scope;
const snapshot = offlineFiles.map(file => new URL(file, scope).href);
const cachedHome = snapshot[0];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(snapshot.map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(cachePrefix) && key !== cacheName)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  url.search = '';
  const isHome = request.mode === 'navigate' && (url.href === scope || url.href === cachedHome);
  if (!isHome && !snapshot.includes(request.url)) return;

  event.respondWith((async () => {
    // Prefer the live release online. On failure, use only this complete offline snapshot.
    try {
      return await fetch(request);
    } catch (error) {
      const cache = await caches.open(cacheName);
      const saved = await cache.match(isHome ? cachedHome : request);
      if (saved) return saved;
      throw error;
    }
  })());
});
