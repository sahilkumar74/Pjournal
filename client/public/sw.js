const CACHE = 'yubnotes-v2';
const OFFLINE_QUEUE = 'offline-queue';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(cache => cache.addAll(['/', '/index.html'])));
});

self.addEventListener('fetch', e => {
  if (e.request.method === 'POST' || e.request.method === 'PATCH') {
    if (!navigator.onLine) {
      e.respondWith(
        caches.match(e.request).then(() => {
          const clone = e.request.clone();
          clone.json().then(data => {
            const id = Date.now();
            localforage.setItem(id, { url: e.request.url, method: e.request.method, body: data });
          });
          return Response.json({ offline: true });
        })
      );
    }
  }
});