// 舊網址 /stock/ 的 service worker：自行解除註冊，App 已搬到 /joey-investing/
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: "window" })) c.navigate("/joey-investing/");
  })());
});
