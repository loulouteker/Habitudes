/* Copie de l'app sur le téléphone pour l'ouvrir sans réseau.
   Relit toujours la version en ligne d'abord ; ne touche jamais aux échanges avec Microsoft. */
const CACHE = 'habitudes-v12';
const JSZIP = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icon.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all([c.addAll(SHELL), c.add(new Request(JSZIP, { mode: 'cors' })).catch(() => {})])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request; const url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (req.url === JSZIP) { // bibliothèque : la copie suffit
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })));
    return;
  }
  if (url.origin !== location.origin) return; // Microsoft, OneDrive : jamais interceptés
  if (url.search.includes('code=') || url.search.includes('error=')) return; // retour de connexion Microsoft
  e.respondWith(fetch(req).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return r; })
    .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('index.html'))));
});
