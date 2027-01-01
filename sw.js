const CACHE_NAME = "ss-shikshalaya-v2";
const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./courses.html",
  "./lectures.html",
  "./notes.html",
  "./tests.html",
  "./updates.html",
  "./notifications.html",
  "./student.html",
  "./parent.html",
  "./manifest.json",
  "./js/config.js",
  "./js/ui.js",
  "./assets/upi-qr.jpg",
  "./assets/ig-qr.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // Never cache Apps Script API responses or admin console
  if (url.hostname.includes("script.google.com") || url.pathname.endsWith("/admin.html")) {
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && url.origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
