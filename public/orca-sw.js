// This worker is registered only under /play. Never substitute game HTML for
// an App Router request, or intercept portfolio pages and third-party requests.
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  const game = url.pathname === "/play" && !request.headers.has("RSC") &&
    (request.mode === "navigate" || request.headers.get("Accept") === "text/html");
  const metadata = /^\/(?:favicon[.-]|rn-logo\.svg|apple-touch-icon\.png|manifest\.webmanifest)/.test(url.pathname);
  if (!game && !metadata && !url.pathname.startsWith("/_next/static/")) return;

  event.respondWith(fetch(request).catch(async error => {
    const cache = await caches.open("orca-drift");
    const saved = await cache.match(game ? "/play" : request.url, { ignoreVary: true });
    if (!saved) throw error;
    return saved;
  }));
});
