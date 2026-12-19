/* Service Worker tối giản giúp cài đặt AI QuizMaster dưới dạng Web App (PWA) trên điện thoại và máy tính */
const CACHE_NAME = 'qm-pwa-v2';
const CORE_ASSETS = [
  './manifest.webmanifest',
  './manifest-giaovien.webmanifest',
  './manifest-luyentap.webmanifest',
  './assets/logo.png',
  './assets/icon-192.png',
  './assets/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

// Luôn ưu tiên mạng (network-first) để không bao giờ hiển thị bản cũ sau khi thầy cập nhật GitHub
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
