const CACHE_NAME = 'control-de-gastos-v1';
const urlsToCache = [
  '/',
  'index.html'
];

// Evento de instalación: se dispara cuando el navegador instala el SW.
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache abierto');
        return cache.addAll(urlsToCache);
      })
  );
});

// Evento de fetch: se dispara cada vez que la app pide un recurso (como la página principal).
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});