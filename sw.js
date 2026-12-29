// Service worker mínimo: permite instalar la app y abrirla sin conexión (el vídeo de YouTube sí necesita Internet).
// Estrategia "red primero": si hay conexión se usa siempre la versión más reciente; si no, la guardada.
const CACHE = 'guitarra-c1e08de';   // al publicar, preparar-publicar.py le pone la versión
const ARCHIVOS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './portada.jpg', './version.json', './MANUAL.md', './METODOLOGIA.md', './METODOLOGIA.pdf', './metodologia/fig-01.png', './metodologia/fig-02.png', './metodologia/fig-03.png', './metodologia/fig-04.png', './metodologia/fig-05.png', './metodologia/fig-06.png', './metodologia/fig-07.png', './metodologia/fig-08.png', './metodologia/fig-09.png', './metodologia/fig-10.png', './metodologia/fig-11.png', './metodologia/fig-12.png', './metodologia/fig-13.png', './metodologia/fig-14.png', './metodologia/fig-15.png', './metodologia/fig-16.png', './metodologia/fig-17.png', './fonts/BarlowCondensed-500.woff2', './fonts/BarlowCondensed-600.woff2', './fonts/Inter.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('guitarra-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;   // YouTube y demás: directo a la red
  e.respondWith(
    fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' })     // pregunta siempre al servidor si hay versión nueva
      .then(resp => { if (resp.ok) { const copia = resp.clone(); caches.open(CACHE).then(c => c.put(r, copia)); } return resp; })
      .catch(() => caches.match(r).then(x => x || caches.match('./index.html')))
  );
});
