const CACHE_NAME = "today-in-history-app-v1";
const APP_SHELL = [
  "/",
  "/index.html",
  "/css/styles.css",
  "/js/theme.js",
  "/js/script.js",
  "/manifest.webmanifest",
  "/assets/icons/favicon.png",
  "/assets/icons/pwa-icon-192.png",
  "/assets/icons/pwa-icon-512.png",
  "/assets/images/Logo.png",
  "/assets/images/Logo-white.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then((cachedResponse) => cachedResponse || fetch(event.request))
  );
});
