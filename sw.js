// AR Fade Guide service worker
// - Page and small files: network first (never a stale screen), cached copy only as an offline/slow-network backup
// - /vendor/ (MediaPipe wasm + face model, ~15 MB): cache first, downloaded once
// Bump SHELL when you change the app files; VENDOR only when the vendor files change.
const SHELL = "fade-guide-shell-v3";
const VENDOR = "fade-guide-vendor-v1";
const KEEP = [SHELL, VENDOR];
const NETWORK_TIMEOUT_MS = 4000;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL)
      .then((c) => c.addAll([new Request("./", { cache: "reload" }), new Request("./index.html", { cache: "reload" })]))
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !KEEP.includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function put(cacheName, request, response) {
  if (response && response.status === 200 && response.type !== "opaque") {
    const copy = response.clone();
    caches.open(cacheName).then((c) => c.put(request, copy)).catch(() => {});
  }
  return response;
}

function networkFirst(request) {
  return new Promise((resolve) => {
    let settled = false;
    const fallback = () => caches.match(request, { ignoreSearch: true });
    const timer = setTimeout(async () => {
      const hit = await fallback();
      if (hit && !settled) { settled = true; resolve(hit); }
    }, NETWORK_TIMEOUT_MS);
    fetch(request)
      .then((res) => {
        clearTimeout(timer);
        if (!settled) { settled = true; resolve(put(SHELL, request, res)); }
        else put(SHELL, request, res);          // slow response arrived after the fallback: refresh the cache
      })
      .catch(async () => {
        clearTimeout(timer);
        if (settled) return;
        const hit = await fallback();
        settled = true;
        resolve(hit || Response.error());
      });
  });
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;        // CDN fallbacks are left to the browser's HTTP cache
  if (req.headers.has("range")) return;

  if (url.pathname.includes("/vendor/")) {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => put(VENDOR, req, res)))
    );
    return;
  }
  event.respondWith(networkFirst(req));
});
