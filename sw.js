/* PaperBack service worker — caches the app shell so the maker keeps working offline.
   It never touches accounts, analytics, or cross-origin requests. */
const CACHE = 'paperback-v4';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './clock.js',
  './manifest.webmanifest',
  './assets/favicon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/paperback-sample.pdf',
  './assets/fonts/atkinson-hyperlegible-next-latin.woff2',
  './assets/fonts/atkinson-hyperlegible-next-italic-latin.woff2',
  './assets/fonts/instrument-serif-latin.woff2',
  './assets/fonts/instrument-serif-italic-latin.woff2',
  './assets/fonts/dm-mono-latin.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      }).catch(() => {
        if (request.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
