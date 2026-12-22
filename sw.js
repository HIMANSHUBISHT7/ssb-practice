// Network first, so a new version shows at once. The saved copy is used only when there is no internet.
const FILES = ['./', 'index.html', 'style.css', 'app.webmanifest', 'icon-192.png', 'icon-512.png', 'js/oir.js', 'js/math.js', 'js/gto.js', 'js/bank.js', 'js/scenes.js', 'js/core.js', 'js/qb.js', 'js/qb-eng.js', 'js/qb-gk1.js', 'js/qb-gk2.js', 'js/qb-def.js', 'js/mirror.js', 'js/tests.js', 'js/facts.js', 'js/app.js', 'fonts/Hind-400-latin.woff2', 'fonts/Hind-500-latin.woff2', 'fonts/Khand-600-devanagari.woff2', 'fonts/Khand-600-latin.woff2', 'fonts/Khand-700-latin.woff2'];
addEventListener('install', e => e.waitUntil(caches.open('ssb').then(c => c.addAll(FILES)).then(() => skipWaiting())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope) || e.request.url.includes('/papers/')) return; // papers are kept in device storage, not twice
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open('ssb').then(c => c.put(e.request, copy))); }
    return r;
  }).catch(async () => await caches.match(e.request) || Response.error()));
});
