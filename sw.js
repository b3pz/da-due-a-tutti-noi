const CACHE = 'mimmo-ada-v15';

const ASSETS = [
  './',
  './index.html',
  './assets/art/pacco-regalo.png',
  './assets/art/pacco-regalo-mini.png',
  './assets/art/mappa-viaggio-natalizia.png',
  './assets/photos/birthday-71-new.webp',
  './assets/photos/wedding-mimmo-ada.webp',
  './assets/photos/childhood-ada-boys.webp',
  './assets/photos/childhood-brothers.webp',
  './assets/photos/childhood-mimmo-boys.webp',
  './assets/photos/childhood-baby-portraits-wall.webp',
  './assets/photos/duccio-tricycle.webp',
  './assets/photos/onomastico-1993-ada-mimmo.webp',
  './assets/photos/onomastico-1993-mimmo-child.webp',
  './assets/photos/family-boris-astro-outside.webp',
  './assets/photos/kiko-astro-room.webp',
  './assets/photos/duccio-laurea.webp',
  './assets/photos/battesimo-caterina.webp',
  './assets/photos/caterina-birthday-family.webp',
  './assets/photos/christmas-family-boris.webp',
  './assets/art/carta-ricordo.webp',
  './assets/art/biglietto-ferrovia.webp',
  './assets/art/angolo-cucina.webp',
  './assets/art/banco-fai-da-te.webp',
  './assets/art/vetrina-fondale.webp',
  './assets/art/album-aperto.webp'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const copy = response.clone();
    caches.open(CACHE).then(cache => cache.put(event.request, copy));
    return response;
  })));
});