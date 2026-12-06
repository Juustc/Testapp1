const CACHE_PREFIX = `billet-demo:${self.registration.scope}:`;
const CACHE = `${CACHE_PREFIX}v12`;
const APP_ENTRY = new URL("./index.html", self.registration.scope);
const START_PATH = new URL(self.registration.scope).pathname;
const STATIC_ASSETS = [
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./pattern-frame.jpeg"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.add(new Request(APP_ENTRY.href, {cache:"reload"}));
    await Promise.allSettled(STATIC_ASSETS.map(url => cache.add(new Request(url, {cache:"reload"}))));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE)
      .map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

async function loadAppPage(request, cache){
  try{
    const response = await fetch(request, {cache:"no-cache"});
    if(response.ok){
      await cache.put(APP_ENTRY.href, response.clone()).catch(() => {});
      return response;
    }
    return (await cache.match(APP_ENTRY.href)) || response;
  }catch(error){
    const cached = await cache.match(APP_ENTRY.href);
    if(cached) return cached;
    throw error;
  }
}

self.addEventListener("fetch", event => {
  const {request} = event;
  const url = new URL(request.url);
  if(request.method !== "GET" || url.origin !== self.location.origin) return;

  const appNavigation = request.mode === "navigate" &&
    (url.pathname === START_PATH || url.pathname === APP_ENTRY.pathname);

  event.respondWith(caches.open(CACHE).then(async cache => {
    if(appNavigation) return loadAppPage(request, cache);
    return (await cache.match(request)) || fetch(request);
  }));
});
