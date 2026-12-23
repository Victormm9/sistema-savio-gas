/* Sávio Gás — service worker (app da equipe e loja): cache de assets estáticos */
const CACHE = 'savio-estatico-v2';
const ASSETS = ['./', 'index.html', 'app.html', 'style.css', 'redesign.css', 'admin.css', 'app.css', 'site.js', 'app.js', 'img/logo.png', 'icon-192.png', 'icon-512.png', 'manifest-loja.webmanifest', 'manifest.webmanifest'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()).catch(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(cache => cache.put('index.html', c)); return r; }).catch(() => caches.match('index.html')));
    return;
  }
  const isCode = /\.(js|css)(\?.*)?$/.test(url.pathname);
  if (isCode) { // código do site: busca sempre a versão nova primeiro
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(cache => cache.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(cache => cache.put(e.request, c)); return r; })));
});
