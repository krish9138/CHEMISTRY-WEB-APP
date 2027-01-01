const CACHE_NAME = 'sh1222-chem-v2-offline-1';

const CORE_ASSETS = [
  './',
  './index.html',
  './download.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/app.js',
  './assets/icon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-512.png',
  './assets/apple-touch-icon.png',
  './data/q01.js', './data/q02.js', './data/q03.js', './data/q04.js', './data/q05.js',
  './data/q06.js', './data/q07.js', './data/q08.js', './data/q09.js', './data/q10.js',
  './data/q11.js', './data/q12.js', './data/q13.js', './data/q14.js', './data/q15.js',
  './data/q16.js', './data/q17.js', './data/q18.js', './data/q19.js', './data/q20.js',
  './data/q21.js', './data/q22.js', './data/q23.js', './data/q24.js', './data/q25.js',
  './data/q26.js', './data/q27.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Let binary APK downloads go directly to network without polluting cache
  if (url.pathname.endsWith('.apk') || url.pathname.includes('/downloads/')) {
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => {
          if (req.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('Offline', { status: 503, statusText: 'Offline' });
        });
    })
  );
});
