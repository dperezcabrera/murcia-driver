// Murcia Driver Service Worker: caches immutable code, versioned map data and static media
// so unchanged assets load instantly from local storage instead of revalidating over the network.
// Stamped at build time by scripts/game-data.ts (BUILD_VERSION, DATA_VERSION).
const BUILD_VERSION = 'dfb777a91a';
const DATA_VERSION = 'a5a8fb59ba';

const ASSETS_CACHE = `murcia-assets-${BUILD_VERSION}`;
const DATA_CACHE = `murcia-data-${DATA_VERSION}`;
const MEDIA_CACHE = 'murcia-media-v1';
const KEEP = new Set([ASSETS_CACHE, DATA_CACHE, MEDIA_CACHE]);

function classify(url, request) {
  if (request.method !== 'GET') return null;
  if (url.origin !== self.location.origin) return null;
  // Let browser handle partial Range requests (e.g. streaming MP3 seeking) directly.
  if (request.headers && request.headers.get('range')) return null;
  const p = url.pathname;
  if (p.endsWith('/sw.js') || p === '/sw.js') return null;
  if (request.mode === 'navigate' || p.endsWith('/') || p.endsWith('.html')) return { strategy: 'network-first', cache: ASSETS_CACHE };
  if (/\/data\//.test(p)) return { strategy: 'cache-first', cache: DATA_CACHE };
  if (/\/assets\/[^/]+\.(js|css)$|\/epochs\//.test(p)) return { strategy: 'cache-first', cache: ASSETS_CACHE };
  if (/\/(audio|fonts)\/|\/assets\/(surfaces|models)\/|\/assets\/cover-/.test(p)) return { strategy: 'swr', cache: MEDIA_CACHE };
  return null;
}

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('murcia-') && !KEEP.has(k)).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  const route = classify(url, event.request);
  if (!route) return;

  if (route.strategy === 'network-first') {
    event.respondWith(
      fetch(event.request)
        .then(res => {
          if (res && res.ok) { const copy = res.clone(); void caches.open(route.cache).then(c => c.put(event.request, copy)); }
          return res;
        })
        .catch(() => caches.match(event.request)),
    );
    return;
  }

  if (route.strategy === 'cache-first') {
    event.respondWith(
      caches.open(route.cache).then(cache =>
        cache.match(event.request).then(cached => {
          if (cached) return cached;
          return fetch(event.request).then(res => {
            if (res && res.ok) void cache.put(event.request, res.clone());
            return res;
          });
        }),
      ),
    );
    return;
  }

  // Stale-while-revalidate for media (textures, models, fonts, audio).
  event.respondWith(
    caches.open(route.cache).then(cache =>
      cache.match(event.request).then(cached => {
        const fresh = fetch(event.request).then(res => {
          if (res && res.ok) void cache.put(event.request, res.clone());
          return res;
        }).catch(() => cached);
        return cached || fresh;
      }),
    ),
  );
});
