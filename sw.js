const CACHE = 'mimmo-ada-v1';
const FILES = [
  './', './index.html', './manifest.json',
  './assets/wedding.webp', './assets/birthday-71.webp', './assets/three-generations.webp',
  './assets/kiko-astro.webp', './assets/dog-duo.webp', './assets/boris-bench.webp',
  './assets/giuseppe-dogs.webp', './assets/christmas-boris.webp', './assets/giuseppe-federica.webp',
  './assets/kids-seats.webp', './assets/kids-eating.webp', './assets/playroom.webp',
  './assets/hay-kids.webp', './assets/giuseppe-kids.webp', './assets/kids-couch.webp',
  './assets/mimmo-kiko.webp', './assets/ada-kiko.webp', './assets/ada-caterina.webp',
  './assets/mimmo-caterina.webp'
];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))));
self.addEventListener('fetch', event => event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request))));
