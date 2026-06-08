/* =============================================
   SERVICE WORKER — Reprografia Ntila
   Cache-first para assets estáticos,
   Network-first para páginas dinâmicas.
   ============================================= */

const CACHE_NAME = 'ntila-v1';
const CACHE_ASSETS = [
  '/',
  '/index.html',
  '/estilo.css',
  '/script.js',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap',
  'https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js'
];

/* ── INSTALL: guarda assets no cache ── */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

/* ── ACTIVATE: limpa caches antigos ── */
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

/* ── FETCH: Cache-first para assets, Network-first para HTML ── */
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  /* Ignora pedidos externos não-cacheados */
  if (!CACHE_ASSETS.includes(request.url) && url.origin !== location.origin) return;

  /* Network-first para HTML (garante conteúdo fresco) */
  if (request.destination === 'document') {
    event.respondWith(
      fetch(request)
        .then(res => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
          return res;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  /* Cache-first para CSS, JS, imagens, fontes */
  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(res => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
        return res;
      });
    })
  );
});
