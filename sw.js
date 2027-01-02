/* SH1222 & ME1308 — PRIVATE STUDY VAULT (Security System 2.0)
 * Fail-Closed Service Worker:
 *   - NEVER precaches protected HTML, /data/*.js question banks, /js/*, or /downloads/*.apk.
 *   - Caches ONLY non-sensitive app icons so unauthenticated/offline visitors CANNOT read study data.
 *   - Never intercepts /api/* or /cdn-cgi/* authentication flows.
 *   - Clears ALL old `study-*` and `study-vault-*` caches on activate and on `CLEAR_PRIVATE_CACHES`.
 */
const CACHE = 'study-vault-28b670f253dd';
const PUBLIC_SHELL = [
  "./assets/apple-touch-icon.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-512.png",
  "./assets/icon.svg"
];

function isProtectedPath(pathname) {
  return (
    pathname === '/' ||
    pathname.endsWith('.html') ||
    pathname.startsWith('/data/') ||
    pathname.startsWith('/downloads/') ||
    pathname.startsWith('/api/') ||
    pathname.startsWith('/cdn-cgi/') ||
    pathname.endsWith('.js')
  );
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache =>
      cache.addAll(PUBLIC_SHELL.map(f => new Request(f, { cache: 'reload' })))
    ).catch(() => {})
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(k => (k.startsWith('study-') || k.startsWith('study-vault-')) && k !== CACHE)
            .map(k => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'CLEAR_PRIVATE_CACHES') {
    event.waitUntil(
      caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k))))
    );
  }
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never intercept Cloudflare Access or API auth endpoints
  if (url.pathname.startsWith('/cdn-cgi/') || url.pathname.startsWith('/api/')) return;

  // Protected study resources: ALWAYS go straight to the network (Cloudflare Access + Worker JWT gate).
  // Fail closed when offline — NEVER serve plaintext private content from Cache Storage.
  if (isProtectedPath(url.pathname)) {
    event.respondWith(
      fetch(req, { cache: 'no-store' }).catch(() => {
        if ((req.headers.get('Accept') || '').includes('text/html')) {
          return new Response(
            '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PRIVATE STUDY VAULT — Offline</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0a0a0a;color:#f8fafc;font-family:system-ui,sans-serif;padding:24px;text-align:center}.box{max-width:420px;border:1px solid #8a6a00;border-radius:14px;padding:24px;background:#14130f}h1{color:#ffc400;font-size:1.15rem;margin-bottom:8px}p{color:#cbd5e1;font-size:.9rem;line-height:1.5}</style></head><body><div class="box"><h1>PRIVATE STUDY VAULT — Offline</h1><p>Ownership verification requires an active connection. Reconnect to verify your Cloudflare Access session.</p></div></body></html>',
            {
              status: 503,
              headers: {
                'Content-Type': 'text/html; charset=utf-8',
                'Cache-Control': 'no-store'
              }
            }
          );
        }
        return new Response('Offline — Authentication required', {
          status: 503,
          headers: { 'Cache-Control': 'no-store' }
        });
      })
    );
    return;
  }

  // Non-sensitive public icons/manifest only: cache-first with network fallback
  event.respondWith(
    caches.open(CACHE)
      .then(cache => cache.match(req, { ignoreSearch: true }))
      .then(hit => hit || fetch(req))
  );
});
