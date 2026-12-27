// Garde l'app utilisable sans réseau : images et moteur 3D depuis le cache, page et code depuis le réseau quand il est là.
const C = 'sdb-gh-2';
addEventListener('install', () => skipWaiting());
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('sdb-') && n !== C).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  const fixe = /\/(tex|img|vendor|icones)\//.test(u.pathname), garde = x => { if (x.ok && !x.redirected) { const c = x.clone(); e.waitUntil(caches.open(C).then(k => k.put(r, c))); } return x; };
  if (fixe) e.respondWith(caches.match(r).then(x => x || fetch(r).then(garde)));
  else if (r.mode === 'navigate' || /\.(js|webmanifest)$/.test(u.pathname)) e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(garde).catch(() => caches.match(r, { ignoreSearch: true }).then(x => x || Response.error())));
});
