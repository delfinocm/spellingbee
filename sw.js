/* =========================================================
   Spelling Bee Champion Pro - Bulletproof Service Worker
   Version: 2.5.0
   - Isolates cache by prefix (never deletes sibling PWAs on github.io)
   - Strips redirected responses (prevents Chrome ERR_FAILED)
   - Never resolves respondWith() to undefined or rejects
   - Cache-first + background refresh for instant launch on flaky 5G
   ========================================================= */

const CACHE_PREFIX = 'spelling-bee-pro-';
const CACHE_NAME = `${CACHE_PREFIX}v2.5.0`;

const CORE_ASSETS = [
  './index.html',
  './styles.css',
  './app.js',
  './palabras.json',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

// Clone response without redirected flag so Chrome never throws ERR_FAILED on navigation
async function sanitizeResponse(resp) {
  if (!resp) return resp;
  if (!resp.redirected) return resp;
  const body = await resp.clone().arrayBuffer();
  const headers = new Headers(resp.headers);
  return new Response(body, {
    status: resp.status,
    statusText: resp.statusText,
    headers
  });
}

async function fetchWithTimeout(request, timeoutMs = 4000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(request, { signal: controller.signal });
    return resp;
  } finally {
    clearTimeout(timer);
  }
}

async function precacheCoreAssets() {
  const cache = await caches.open(CACHE_NAME);
  await Promise.allSettled(
    CORE_ASSETS.map(async (asset) => {
      try {
        const req = new Request(asset, { cache: 'reload' });
        const resp = await fetchWithTimeout(req, 6000);
        if (resp && resp.ok && resp.type === 'basic') {
          const clean = await sanitizeResponse(resp);
          await cache.put(asset, clean.clone());
        }
      } catch (e) {
        // Keep installing even if one non-critical file temporarily fails
      }
    })
  );
}

async function ensureCoreCacheIntact() {
  try {
    const cache = await caches.open(CACHE_NAME);
    const hasIndex = await cache.match('./index.html');
    const hasApp = await cache.match('./app.js');
    if (!hasIndex || !hasApp) {
      await precacheCoreAssets();
    }
  } catch (e) {}
}

function offlineFallbackHtml() {
  return new Response(
    `<!DOCTYPE html>
    <html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Spelling Bee Pro</title>
    <style>body{font-family:system-ui,sans-serif;background:#1e3a8a;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:24px;text-align:center}
    .card{background:#fff;color:#0f172a;padding:24px;border-radius:20px;max-width:360px;box-shadow:0 12px 30px rgba(0,0,0,.25)}
    button{background:#2563eb;color:#fff;border:none;padding:12px 22px;border-radius:12px;font-size:15px;font-weight:700;margin-top:12px;cursor:pointer}</style>
    </head><body><div class="card"><h2>🐝 Sin conexión temporal</h2>
    <p>No se pudo conectar en este momento. Revisa tu señal y toca reintentar.</p>
    <button onclick="location.reload()">🔄 Reintentar</button></div></body></html>`,
    { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(precacheCoreAssets());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            // CRITICAL: Only delete old Spelling Bee caches — NEVER touch rutago-v2, tablas, or other PWAs!
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (!event.data) return;
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (event.data.type === 'ENSURE_CACHE') {
    event.waitUntil(ensureCoreCacheIntact());
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // Only intercept requests inside this PWA's own scope (ignore sibling apps & external audio)
  if (!event.request.url.startsWith(self.registration.scope)) return;

  const url = new URL(event.request.url);
  const cleanUrl = url.origin + url.pathname;

  // 1) Navigation requests (opening the app): Instant cache-first + silent background update, NEVER ERR_FAILED
  if (event.request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const cachedIndex =
          (await cache.match('./index.html')) ||
          (await cache.match(cleanUrl)) ||
          (await cache.match(event.request));

        const networkUpdate = fetchWithTimeout(new Request('./index.html', { cache: 'no-cache' }), 4000)
          .then(async (resp) => {
            if (resp && resp.ok && resp.type === 'basic') {
              const clean = await sanitizeResponse(resp);
              await cache.put('./index.html', clean.clone());
              return clean;
            }
            return null;
          })
          .catch(() => null);

        if (cachedIndex) {
          // Return cached shell immediately so flaky 5G never causes ERR_FAILED, refresh silently
          event.waitUntil(networkUpdate);
          return sanitizeResponse(cachedIndex);
        }

        const fresh = await networkUpdate;
        if (fresh) return fresh;
        return offlineFallbackHtml();
      })()
    );
    return;
  }

  // 2) palabras.json: Network-first with 3.5s timeout + guaranteed cached fallback
  if (url.pathname.endsWith('/palabras.json')) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        try {
          const resp = await fetchWithTimeout(event.request, 3500);
          if (resp && resp.ok && resp.type === 'basic') {
            const clean = await sanitizeResponse(resp);
            await cache.put('./palabras.json', clean.clone());
            return clean;
          }
        } catch (e) {}

        const cached = (await cache.match('./palabras.json')) || (await cache.match(cleanUrl));
        if (cached) return cached;
        return new Response(JSON.stringify({ offline: true }), {
          status: 503,
          headers: { 'Content-Type': 'application/json' }
        });
      })()
    );
    return;
  }

  // 3) Static assets (CSS, JS, manifest, icons): Cache-first + background refresh + guaranteed response
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = (await cache.match(event.request)) || (await cache.match(cleanUrl));

      const networkPromise = fetchWithTimeout(event.request, 4500)
        .then(async (resp) => {
          if (resp && resp.ok && resp.type === 'basic') {
            const clean = await sanitizeResponse(resp);
            await cache.put(cleanUrl, clean.clone());
            return clean;
          }
          return null;
        })
        .catch(() => null);

      if (cached) {
        event.waitUntil(networkPromise);
        return cached;
      }

      const fresh = await networkPromise;
      if (fresh) return fresh;
      return new Response('', { status: 504, statusText: 'Offline' });
    })()
  );
});
