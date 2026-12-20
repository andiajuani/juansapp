// Offline support: the app files are cached on first visit, fonts as they load.
// Bump VERSION whenever you change a file so phones pick up the new version.
const VERSION = "juansapp-v1";
const FILES = [
  "./", "./index.html", "./styles.css", "./app.js", "./store.js", "./data.js", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin !== location.origin && !isFont) return; // YouTube links etc. go straight to the network

  // Network first for our own files (so updates show up), cache as fallback offline. Fonts: cache first.
  e.respondWith(
    isFont
      ? caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => store(e.request, res)))
      : fetch(e.request).then((res) => store(e.request, res)).catch(() => caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || caches.match("./index.html")))
  );
});

function store(req, res) {
  if (res.ok || res.type === "opaque") {
    const copy = res.clone();
    caches.open(VERSION).then((c) => c.put(req, copy));
  }
  return res;
}
