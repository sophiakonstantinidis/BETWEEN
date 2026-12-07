/* BETWEEN service worker: keeps the app and data usable on weak connections.
 * App shell and data: network first, cached copy as fallback. Map tiles: not cached here. */
const CACHE = "between-v16";
// The app is cached as "./" only: Cloudflare Pages redirects /index.html to /, and a redirected
// copy can't be used to open the app offline.
const CORE = ["./", "manifest.webmanifest", "icon.svg", "data/sources.json", "data/postal.json"];
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/")) return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        if (r.ok) {
          const copy = r.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return r;
      })
      .catch(() => caches.match(e.request).then((m) => m || caches.match("./")))
  );
});
