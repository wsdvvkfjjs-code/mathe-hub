/* Il vecchio service worker di Mathe Hub si toglie di mezzo: l'app ora è su https://mathehub.github.io/ */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.registration.unregister()
  .then(() => self.clients.matchAll({ type: 'window' }))
  .then((cs) => Promise.all(cs.map((c) => c.navigate(c.url).catch(() => {}))))));
