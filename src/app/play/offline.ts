// Keep a complete snapshot for direct visits to /play without a connection.
// Fetch the standalone document even if the player arrived via client navigation.
export async function saveForOffline() {
  if (process.env.NODE_ENV !== "production" || !navigator.onLine ||
      !("serviceWorker" in navigator) || !("caches" in window)) return;

  await navigator.serviceWorker.register("/orca-sw.js", { scope: "/play", updateViaCache: "none" });
  const cache = await caches.open("orca-drift");
  const response = await fetch("/play", { cache: "no-cache", headers: { Accept: "text/html" } });
  if (!response.ok || response.redirected || !response.headers.get("content-type")?.includes("text/html")) return;
  const html = await response.clone().text();
  const previous = await cache.match("/play", { ignoreVary: true });
  if (previous && await previous.text() === html) return;

  const doc = new DOMParser().parseFromString(html, "text/html");
  if (!doc.querySelector('main[aria-label="Orca Drift"]')) return;
  const assets = new Set<string>();
  for (const tag of doc.querySelectorAll("link[href], script[src]")) {
    const path = tag.getAttribute("href") || tag.getAttribute("src");
    if (!path) continue;
    const url = new URL(path, location.origin);
    const metadata = tag.matches('link[rel="icon"], link[rel="apple-touch-icon"], link[rel="manifest"]');
    if (url.origin === location.origin && (metadata || url.pathname.startsWith("/_next/static/"))) assets.add(url.href);
  }
  if (!assets.size) return;

  // A failed download leaves the previous complete version playable.
  await cache.addAll([...assets].map(url => new Request(url, { cache: "force-cache" })));
  await cache.put("/play", response);
  for (const entry of await cache.keys()) {
    if (new URL(entry.url).pathname !== "/play" && !assets.has(entry.url)) await cache.delete(entry);
  }
}
