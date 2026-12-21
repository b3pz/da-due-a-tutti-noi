const CACHE = 'mimmo-ada-v25';
const FILES = [
  './', './index.html', './manifest.json',
  './assets/wedding.webp', './assets/birthday-71.webp', './assets/three-generations.webp',
  './assets/kiko-astro.webp', './assets/dog-duo.webp', './assets/boris-bench.webp',
  './assets/giuseppe-dogs.webp', './assets/christmas-boris.webp', './assets/giuseppe-federica.webp',
  './assets/kids-seats.webp', './assets/kids-eating.webp', './assets/playroom.webp',
  './assets/hay-kids.webp', './assets/giuseppe-kids.webp', './assets/kids-couch.webp',
  './assets/mimmo-kiko.webp', './assets/ada-kiko.webp', './assets/ada-caterina.webp',
  './assets/mimmo-caterina.webp',
  './assets/photos/wedding-mimmo-ada.webp', './assets/photos/childhood-ada-boys.webp',
  './assets/photos/childhood-brothers.webp', './assets/photos/childhood-mimmo-boys.webp',
  './assets/photos/childhood-baby-portraits-wall.webp', './assets/photos/duccio-tricycle.webp',
  './assets/photos/onomastico-1993-ada-mimmo.webp', './assets/photos/onomastico-1993-mimmo-child.webp',
  './assets/photos/birthday-71-new.webp', './assets/photos/caterina-birthday-family.webp',
  './assets/photos/family-boris-astro-outside.webp', './assets/photos/kiko-astro-room.webp',
  './assets/photos/dog-duo-new.webp', './assets/photos/boris-bench-new.webp',
  './assets/photos/giuseppe-dogs-new.webp', './assets/photos/christmas-family-boris.webp',
  './assets/photos/duccio-laurea.webp', './assets/photos/battesimo-caterina.webp'
  , './assets/art/vetrina-fondale.webp', './assets/art/biglietto-ferrovia.webp'
  , './assets/art/carta-ricordo.webp', './assets/art/fascia-vetrina.webp'
  , './assets/art/presepe-scena.webp', './assets/art/banco-fai-da-te.webp'
  , './assets/art/angolo-cucina.webp', './assets/art/album-aperto.webp'
  , './assets/art/pacco-regalo-mini.png'
  , './assets/art/mappa-viaggio-natalizia.webp'
  , './assets/art/tavolo-quiz-natalizio.webp'
  , './assets/art/stanza-sacrifici-natalizia.webp'
];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  const requestUrl = new URL(event.request.url);
  const isDocument = event.request.mode === 'navigate' || requestUrl.pathname.endsWith('/index.html') || requestUrl.pathname.endsWith('/');
  if (isDocument) {
    event.respondWith(
      fetch(event.request.url, {cache:'reload'})
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then(cache => cache.put(event.request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match(event.request).then(cached => cached || caches.match('./index.html')))
    );
    return;
  }
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
