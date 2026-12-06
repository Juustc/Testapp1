const CACHE_PREFIX = `billet-demo:${self.registration.scope}:`;
const CACHE = `${CACHE_PREFIX}v11`;
const APP_ENTRY = new URL("./index.html", self.registration.scope);
const ASSETS = [
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./pattern-frame.jpeg",
  "./vendor/jsQR.js"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll(ASSETS.map(url => new Request(url, {cache:"reload"}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE)
      .map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const {request} = event;
  const url = new URL(request.url);
  if(request.method !== "GET" || url.origin !== self.location.origin) return;

  const appNavigation = request.mode === "navigate" &&
    (url.pathname === new URL(self.registration.scope).pathname || url.pathname === APP_ENTRY.pathname);
  const cacheKey = appNavigation ? APP_ENTRY.href : request;

  event.respondWith(caches.open(CACHE).then(async cache =>
    (await cache.match(cacheKey)) || fetch(request)
  ));
});
