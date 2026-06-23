// sw.js — Forge of Fates service worker
// Caches all game files so the PWA launches offline after first load.
// Update CACHE_NAME when you deploy a new version.

const CACHE_NAME = 'forge-of-fates-v1';

const PRECACHE_FILES = [
  '/',
  '/index.html',
  '/index.js',
  '/index.wasm',
  '/index.pck',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-apple.png',
  '/manifest.webmanifest',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(cached => cached || fetch(event.request))
  );
});