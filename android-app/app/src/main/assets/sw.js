const CACHE_NAME = 'sh1222-me1308-v3-offline-3';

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
  './data/q26.js', './data/q27.js',
  './data/me/qb1-01.js', './data/me/qb1-02.js', './data/me/qb1-03.js', './data/me/qb1-04.js',
  './data/me/qb1-05.js', './data/me/qb1-06.js', './data/me/qb1-07.js', './data/me/qb1-08.js',
  './data/me/qb1-09.js', './data/me/qb1-10.js', './data/me/qb1-11.js', './data/me/qb1-12.js',
  './data/me/qb2-01.js', './data/me/qb2-02.js', './data/me/qb2-03.js', './data/me/qb2-04.js',
  './data/me/qb2-05.js', './data/me/qb2-06.js', './data/me/qb2-07.js', './data/me/qb2-08.js',
  './data/me/qb2-09.js', './data/me/qb2-10.js',
  './data/me/qb3-01.js', './data/me/qb3-02.js', './data/me/qb3-03.js', './data/me/qb3-04.js',
  './data/me/qb3-05.js', './data/me/qb3-06.js', './data/me/qb3-07.js', './data/me/qb3-08.js',
  './data/me/qb3-09.js', './data/me/qb3-10.js', './data/me/qb3-11.js', './data/me/qb3-12.js',
  './data/me/qb3-13.js', './data/me/qb3-14.js', './data/me/qb3-15.js', './data/me/qb3-16.js',
  './data/me/qb3-17.js', './data/me/qb3-18.js', './data/me/qb3-19.js', './data/me/qb3-20.js',
  './data/me/qb3-21.js', './data/me/qb3-22.js'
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
