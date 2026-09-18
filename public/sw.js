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
                cacheName !== CACHE_NAME
            )
            .map((cacheName) =>
              caches.delete(cacheName)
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

self.addEventListener("push", (event) => {
  let payload = {
    title: "Arsenal Match Center",
    body: "There is a new match update.",
    url: "/",
    tag: "arsenal-match-update",
  };

  if (event.data) {
    try {
      payload = {
        ...payload,
        ...event.data.json(),
      };
    } catch (error) {
      console.error(
        "Unable to read push payload:",
        error
      );
    }
  }

  event.waitUntil(
    self.registration.showNotification(
      payload.title,
      {
        body: payload.body,
        icon: "/icons/icon-192.png",
        badge: "/icons/icon-192.png",
        tag: payload.tag,
        data: {
          url: payload.url,
        },
      }
    )
  );
});

self.addEventListener(
  "notificationclick",
  (event) => {
    event.notification.close();

    const targetUrl =
      event.notification.data?.url ||
      "/";

    const absoluteUrl =
      new URL(
        targetUrl,
        self.location.origin
      ).href;

    event.waitUntil(
      self.clients
        .matchAll({
          type: "window",
          includeUncontrolled: true,
        })
        .then((clientList) => {
          for (const client of clientList) {
            if (
              client.url ===
                absoluteUrl &&
              "focus" in client
            ) {
              return client.focus();
            }
          }

          if (
            self.clients.openWindow
          ) {
            return self.clients.openWindow(
              absoluteUrl
            );
          }
        })
    );
  }
);