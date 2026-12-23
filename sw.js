// Network first, so a new version shows at once. The saved copy is used only when there is no internet.
const FILES = ['./', 'index.html', 'style.css', 'app.webmanifest', 'icon-192.png', 'icon-512.png', 'js/oir.js', 'js/math.js', 'js/gto.js', 'js/bank.js', 'js/scenes.js', 'js/core.js', 'js/qb.js', 'js/qb-eng.js', 'js/qb-gk1.js', 'js/qb-gk2.js', 'js/qb-def.js', 'js/mirror.js', 'js/tests.js', 'js/facts.js', 'js/know.js', 'js/know/awards.en.js', 'js/know/awards.hi.js', 'js/know/awards.hn.js', 'js/know/awards.img.js', 'js/know/borders.en.js', 'js/know/borders.hi.js', 'js/know/borders.hn.js', 'js/know/equipment.en.js', 'js/know/equipment.hi.js', 'js/know/equipment.hn.js', 'js/know/equipment.img.js', 'js/know/forces.en.js', 'js/know/forces.hi.js', 'js/know/forces.hn.js', 'js/know/heroes.en.js', 'js/know/heroes.hi.js', 'js/know/heroes.hn.js', 'js/know/heroes.img.js', 'js/know/more.en.js', 'js/know/more.hi.js', 'js/know/more.hn.js', 'js/know/wars.en.js', 'js/know/wars.hi.js', 'js/know/wars.hn.js', 'js/know/wars.img.js', 'js/account.js', 'js/app.js', 'fonts/Hind-400-latin.woff2', 'fonts/Hind-500-latin.woff2', 'fonts/Khand-600-devanagari.woff2', 'fonts/Khand-600-latin.woff2', 'fonts/Khand-700-latin.woff2'];
addEventListener('install', e => e.waitUntil(caches.open('ssb').then(c => c.addAll(FILES)).then(() => skipWaiting())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope) || e.request.url.includes('/papers/')) return; // papers are kept in device storage, not twice
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open('ssb').then(c => c.put(e.request, copy))); }
    return r;
  }).catch(async () => await caches.match(e.request) || Response.error()));
});
