// Offline support. Network first, so a deploy shows up on the next load;
// the cache is only used when the network is unreachable.
const CACHE = "100k-v4";
const SHELL = ["./", "index.html", "styles.css", "tokens.css", "base.css", "app.js", "favicon.svg", "manifest.webmanifest", "icons/icon-192.png", "illo/study.svg", "illo/review.svg", "illo/focus.svg", "illo/roadmap.svg", "illo/helpers.svg"];
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com", "api.fontshare.com", "cdn.fontshare.com"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  // Firebase reserved paths (sign-in handler, init.json) must always hit the network.
  if (sameOrigin && url.pathname.startsWith("/__/")) return;

  if (sameOrigin) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        // ignoreSearch: styles.css?v=... still matches the cached copy offline.
        .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error())))
    );
  } else if (FONT_HOSTS.includes(url.hostname)) {
    // Fonts never change at a URL, so the cached copy is always good.
    e.respondWith(
      caches.match(req).then((hit) =>
        hit ||
        fetch(req).then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
      )
    );
  }
});
