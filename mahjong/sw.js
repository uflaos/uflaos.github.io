// Keeps the published version working offline. Always tries the network first, so a new version shows up at once.
const NAME = 'teahouse-2', FIRST = ['./', 'art/student.webp', 'art/coach.webp', 'art/lobby.webp', 'art/lattice.webp', 'art/tiles-index.webp', 'art/tiles-plain.webp'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(FIRST))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(NAME).then(c => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r ?? Response.error())));
});
