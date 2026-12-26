// Murcia Driver Service Worker: caches the game's code, its versioned files and static media so unchanged assets load
// instantly from local storage instead of revalidating over the network.
// Stamped at build time by scripts/game-data.ts (BUILD_VERSION).
const BUILD_VERSION = '82d13d1974';

const ASSETS_CACHE = `murcia-assets-${BUILD_VERSION}`;
// Files whose URL says what they hold (src/data-url.ts, servedUrl: `?v=`; the folders of the zones): right for any version of
// the game, so one cache for all of them. What the game no longer uses goes in `tidy`.
const FILES_CACHE = 'murcia-files-v1';
const MEDIA_CACHE = 'murcia-media-v1';

function classify(url, request) {
  if (request.method !== 'GET') return null;
  if (url.origin !== self.location.origin) return null;
  // Let browser handle partial Range requests (e.g. streaming MP3 seeking) directly.
  if (request.headers && request.headers.get('range')) return null;
  const p = url.pathname;
  if (p.endsWith('/sw.js') || p === '/sw.js') return null;
  if (request.mode === 'navigate' || p.endsWith('/') || p.endsWith('.html')) return { strategy: 'network-first', cache: ASSETS_CACHE };
  if (url.searchParams.has('v') || /\/data\/.*-zones-[0-9a-f]+\//.test(p)) return { strategy: 'cache-first', cache: FILES_CACHE };
  // Without a version, /data/ and /epochs/ are asked for only by a page of a game older than this.
  if (/\/assets\/[^/]+\.(js|css)$|\/epochs\/|\/data\//.test(p)) return { strategy: 'cache-first', cache: ASSETS_CACHE };
  if (/\/(audio|fonts)\/|\/assets\/(surfaces|models)\/|\/assets\/cover-/.test(p)) return { strategy: 'swr', cache: MEDIA_CACHE };
  return null;
}

// A cache that does not answer (its storage full, being cleared, or failing) is no reason to fail a request the network can
// serve: it is asked once more, straight. (The page tries again by itself and, last, with a Range, which is not for us: src/download.ts.)
const fromNetwork = request => () => fetch(request);

/** The version of a file: the first of the SHA-256 of its contents (scripts/file-versions.ts). */
async function versionOf(response) {
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', await response.arrayBuffer()));
  return [...hash.subarray(0, 4)].map(b => b.toString(16).padStart(2, '0')).join('');
}
// The server takes no notice of `?v=`: while a deploy spreads, or to a page older than it, it may answer with another version of
// the file. That one is not kept under this name, where it would stay for good.
async function keep(cache, request, response) {
  const v = new URL(request.url).searchParams.get('v');
  if (v === null || v === await versionOf(response.clone())) await cache.put(request, response);
}

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

// The caches of an older game stay for now: a tab may still be playing it (tidy).
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('message', event => {
  if (event.data && event.data.files) event.waitUntil(tidy(event.data.files, event.source));
});

/**
 * Lets go of what `page` does not use, by the versions of its files (path → version; a folder, ending in /, is whole): only
 * while it is the one tab of the game, as another may be playing an older version, whose files the server no longer has. What
 * the caches of older games hold of the same contents moves under its new name, not downloaded again.
 */
async function tidy(files, page) {
  const scope = self.registration.scope, tabs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  if (tabs.some(tab => tab.id !== page.id && tab.url.startsWith(scope))) return;
  const folders = Object.keys(files).filter(path => path.endsWith('/')), kept = await caches.open(FILES_CACHE);
  const nameNow = url => {
    const path = decodeURI(url.split(/[?#]/)[0]).slice(scope.length);
    return files[path] ? `${scope}${path}?v=${files[path]}` : folders.some(folder => path.startsWith(folder)) ? url : null;
  };
  for (const name of await caches.keys()) {
    if (!name.startsWith('murcia-')) continue;
    const cache = await caches.open(name);
    for (const request of await cache.keys()) {
      const now = nameNow(request.url);
      if (name === FILES_CACHE) { if (now !== request.url) await cache.delete(request); continue; }
      if (!now) continue;
      try { if (!await kept.match(now)) await keep(kept, new Request(now), await cache.match(request)); } catch { /* No room: it is downloaded again. */ }
      await cache.delete(request);
    }
    if (![ASSETS_CACHE, FILES_CACHE, MEDIA_CACHE].includes(name)) await caches.delete(name);
  }
}

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  const route = classify(url, event.request);
  if (!route) return;

  if (route.strategy === 'network-first') {
    event.respondWith(
      fetch(event.request)
        .then(res => {
          if (res && res.ok) { const copy = res.clone(); void caches.open(route.cache).then(c => c.put(event.request, copy)).catch(() => {}); }
          return res;
        })
        // This game's page before that of an older one, still in its cache.
        .catch(() => caches.open(route.cache).then(cache => cache.match(event.request)).then(cached => cached || caches.match(event.request))),
    );
    return;
  }

  if (route.strategy === 'cache-first') {
    event.respondWith(
      caches.open(route.cache).then(async cache => {
        const cached = await cache.match(event.request);
        if (cached) return cached;
        // Or in the caches of an older game: what its tabs still ask for, and what they brought for this one.
        const res = await caches.match(event.request) || await fetch(event.request);
        if (res && res.ok) void keep(cache, event.request, res.clone()).catch(() => {});
        return res;
      }).catch(fromNetwork(event.request)),
    );
    return;
  }

  // Stale-while-revalidate for media (fonts, audio; textures and models to an older page).
  event.respondWith(
    caches.open(route.cache).then(cache =>
      cache.match(event.request).then(cached => {
        const fresh = fetch(event.request).then(res => {
          if (res && res.ok) void cache.put(event.request, res.clone()).catch(() => {});
          return res;
        });
        if (cached) { fresh.catch(() => {}); return cached; }
        return fresh;
      }),
    ).catch(fromNetwork(event.request)),
  );
});
