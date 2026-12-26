// Selalu ambil versi terbaru; simpanan dipakai hanya saat tidak ada sinyal.
const SIMPANAN = 'jms-apart-1';
const BERKAS = ['./', 'index.html', 'config.js', 'manifest.json', 'huruf.woff2', 'ikon-192.png', 'ikon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(SIMPANAN).then(c => c.addAll(BERKAS))); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('jms-apart-') && x !== SIMPANAN).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const s = r.clone(); e.waitUntil(caches.open(SIMPANAN).then(c => c.put(e.request, s))); }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || Response.error())));
});
