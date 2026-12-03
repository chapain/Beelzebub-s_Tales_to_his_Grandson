/* Offline cache for the reader.
 *
 * The production build prepends two lines to this file (see scripts/inject-sw.mjs):
 *   self.__BUILD_ID__ = '<hash of the built files>';
 *   self.__PRECACHE__ = ['./index.html', './assets/…', …];
 * so a new build gets a new cache and the old one is dropped.
 */

const BUILD = self.__BUILD_ID__ || 'dev';
const CACHE = `all-and-everything-${BUILD}`;
const PRECACHE = self.__PRECACHE__ || ['./', './index.html'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      // "reload" bypasses the HTTP cache so an update never installs stale files.
      .then((cache) => cache.addAll(PRECACHE.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key.startsWith('all-and-everything-') && key !== CACHE).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // Only this site: never touch the optional AI endpoint or any other origin.
  if (url.origin !== self.location.origin) return;

  // Read only from this app's own cache. Cache Storage is shared by every app
  // on the origin, so a plain caches.match() could answer from a sibling app.
  const openCache = () => caches.open(CACHE);

  // Pages: network first, so an update shows up at once; the cached shell is the fallback.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          openCache().then((cache) => cache.put('./index.html', copy));
          return response;
        })
        .catch(() => openCache().then((cache) => cache.match('./index.html'))),
    );
    return;
  }

  // Everything else (hashed JS/CSS, fonts, icons): cache first, then network.
  event.respondWith(
    openCache()
      .then((cache) => cache.match(request))
      .then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            if (response.ok && response.type === 'basic') {
              const copy = response.clone();
              openCache().then((cache) => cache.put(request, copy));
            }
            return response;
          }),
      ),
  );
});
