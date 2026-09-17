const CACHE_NAME = "arsenal-pwa-v1";

const OFFLINE_URL = "/offline";

const PRECACHE_URLS = [
  "/offline",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        cache.addAll(PRECACHE_URLS)
      )
  );

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter(
              (cacheName) =>
                cacheName !==
                CACHE_NAME
            )
            .map((cacheName) =>
              caches.delete(
                cacheName
              )
            )
        )
      )
  );

  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") {
    return;
  }

  const url = new URL(
    request.url
  );

  if (
    url.origin !==
    self.location.origin
  ) {
    return;
  }

  if (
    request.mode ===
    "navigate"
  ) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          return response;
        })
        .catch(async () => {
          const cache =
            await caches.open(
              CACHE_NAME
            );

          return (
            (await cache.match(
              OFFLINE_URL
            )) ||
            Response.error()
          );
        })
    );

    return;
  }

  if (
    url.pathname.startsWith(
      "/icons/"
    ) ||
    url.pathname ===
      "/manifest.webmanifest"
  ) {
    event.respondWith(
      caches
        .match(request)
        .then(
          (cachedResponse) =>
            cachedResponse ||
            fetch(request)
        )
    );
  }
});