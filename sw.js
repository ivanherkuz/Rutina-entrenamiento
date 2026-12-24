// Guarda la app en el móvil para abrirla sin conexión. build-claude.mjs rellena VERSION y FILES.
const VERSION = '175fa9054d45';
const FILES = [
  "./",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./manifest.webmanifest"
];
const PREFIX = 'entreno-app-';

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(PREFIX + VERSION).then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
});

// La versión nueva entra cuando se cierran todas las ventanas de la anterior: así no se mezclan archivos.
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((k) => k.startsWith(PREFIX) && k !== PREFIX + VERSION).map((k) => caches.delete(k)))));
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(PREFIX + VERSION)
    .then((cache) => cache.match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true }))
    .then((hit) => hit ?? fetch(request)));
});
