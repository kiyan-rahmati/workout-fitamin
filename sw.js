/* Service Worker — کش کردن اسکلیت اپ برای باز شدن سریع و آفلاین */
const CACHE = "fitness-app-v4";
const SHELL = [
  "./",
  "index.html",
  "style.css",
  "app.js",
  "manifest.json",
  "assets/hero.jpg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "icons/apple-touch-icon.png",
];

// نصب: ذخیره فایل‌های اصلی
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

// حذف کش‌های قدیمی
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);

  // ویدیوها و درخواست‌های خارجی: همیشه شبکه (کش نکن — بزرگن و Range دارن)
  if (url.origin !== self.location.origin || e.request.url.includes(".mp4")) {
    return;
    // از مرورگر خودش استفاده می‌شه
  }

  // فایل‌های خود اپ: کش اول، بعد شبکه
  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      });
    }).catch(() => caches.match("index.html"))
  );
});
