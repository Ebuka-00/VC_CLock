/* global self, caches */
const CACHE = 'vc-clock-v1';
const ASSETS = [
  '/', '/index.html', '/alarm.html', '/stopwatch.html',
  '/style.css',
  '/js/zip.js', '/js/yah.js', '/js/zipup.js',
  '/js/pwa.js', '/js/push.js',
  '/icons/icon-192.png', '/icons/icon-512.png', '/icons/maskable-512.png',
  '/manifest.webmanifest'
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS);
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter(k => k !== CACHE).map(k => caches.delete(k))
    );
    self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  e.respondWith((async () => {
    // Cache-first for same-origin GET
    if (request.method === 'GET' && new URL(request.url).origin === self.location.origin) {
      const cached = await caches.match(request);
      if (cached) return cached;
      const res = await fetch(request);
      const cache = await caches.open(CACHE);
      cache.put(request, res.clone());
      return res;
    }
    return fetch(request);
  })());
});

// Handle push (from backend)
self.addEventListener('push', (e) => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch { data = {}; }
  const title = data.title || '⏰ VC Clock';
  const body  = data.body  || 'Alarm!';
  const options = {
    body,
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-192.png',
    data: data.data || {},
    vibrate: [200, 100, 200],
    actions: [{action:'stop', title:'Stop'}]
  };
  e.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  if (e.action === 'stop') {
    // open or focus the alarm page (optional)
  }
  e.waitUntil((async () => {
    const allClients = await clients.matchAll({type: 'window', includeUncontrolled: true});
    const url = '/alarm.html';
    const client = allClients.find(c => c.url.includes(url));
    if (client) return client.focus();
    return clients.openWindow(url);
  })());
});
