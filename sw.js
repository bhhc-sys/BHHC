
const CACHE_NAME = "bhhc-shift-report-logo-reworked-v1";
const ASSETS = ["./","./index.html","./manifest.webmanifest","./sw.js","./logo-original.jpg","./icon-180.png","./icon-192.png","./icon-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE_NAME ? caches.delete(k) : null))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
    const copy = resp.clone();
    caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
    return resp;
  }).catch(() => r)));
});
