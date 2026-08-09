const CACHE_NAME = 'tradelog-v2';
const ASSETS = [
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];
const NETWORK_TIMEOUT_MS = 3000;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

function fetchConLimite(request, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    fetch(request).then(
      (res) => { clearTimeout(timer); resolve(res); },
      (err) => { clearTimeout(timer); reject(err); }
    );
  });
}

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Deja pasar SIN TOCAR todo lo que no sea nuestro propio sitio:
  // Firebase Auth, Firestore, y los scripts de gstatic no deben pasar por esta caché.
  if (url.origin !== self.location.origin) return;

  // Solo peticiones GET se pueden guardar en caché (evita errores con otros métodos).
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetchConLimite(event.request, NETWORK_TIMEOUT_MS)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((c) => c.put(event.request, copy)).catch(() => {});
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || fetch(event.request)))
  );
});
