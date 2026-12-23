// Remotion dashboard service worker: always asks the network first, so every site update reaches the app;
// the saved copy is used only when there is no connection. Data requests are never stored here.
const C = 'rm-app-v2', SHELL = '/projects/';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll([SHELL, '/projects/app/icon-192.png'])).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('rm-app-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(C).then(c => c.match(r, { ignoreVary: true }).then(hit => {
      if (hit && hit.type === 'opaque' && r.mode === 'cors') hit = null;   // the PDF maker needs a readable copy
      const net = fetch(r).then(x => { if (x.ok || x.type === 'opaque') c.put(r, x.clone()); return x; });
      if (hit) { net.catch(() => {}); return hit; } return net; })));
    return;
  }
  // the dashboard page itself; client portal links (?c=) are left alone
  if (r.mode === 'navigate' && u.origin === self.location.origin && /^\/projects\/(index\.html)?$/.test(u.pathname) && !u.searchParams.has('c')) {
    e.respondWith(fetch(r).then(x => { if (x.ok) { const k = x.clone(); e.waitUntil(caches.open(C).then(c => c.put(SHELL, k))); } return x; })
      .catch(() => caches.match(SHELL).then(x => x || Response.error())));
  }
});
