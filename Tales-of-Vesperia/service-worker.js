const CACHE_NAME = 'vesperia-guide-v1';
const CACHE_PREFIX = 'vesperia-guide-';
const APP_FILES = [
  './index.html',
  './styles.css',
  './app.js',
  './arts-data.js',
  './arts-learning.js',
  './altered-artes-data.js',
  './skills-data.js',
  './weapons-data.js',
  './Imagen/logo.png',
  './Imagen/Estelle.png',
  './Imagen/Flynn.jpeg',
  './Imagen/Judith.jpg',
  './Imagen/Karol.png',
  './Imagen/Patty.jpg',
  './Imagen/Raven.jpg',
  './Imagen/Repede.jpg',
  './Imagen/Rita.jpg',
  './Imagen/Yuri.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const {request} = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request))
  );
});
