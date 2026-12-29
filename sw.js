/* Keeps LETODEN Mfaso on the phone so it opens without internet.
   You do not need to edit this file: when index.html changes on GitHub, phones pick it up by themselves. */
const CACHE = 'letoden-mfaso-2';
const FILES = ['index.html', 'manifest.webmanifest', 'outfit.woff2', 'logo.png', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const fresh = f => fetch(new Request(f, { cache: 'no-cache' }));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('letoden-mfaso-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => (await c.match(e.request.mode === 'navigate' ? 'index.html' : e.request)) || fetch(e.request)));
});

async function update() {
  const c = await caches.open(CACHE), now = await c.match('index.html'), r = await fresh('index.html');
  if (!r.ok) return;
  const text = await r.clone().text();
  /* Only accept the whole app, never an error page or a Wi-Fi login page. */
  if (!text.trimEnd().endsWith('<!-- LETODEN-MFASO-COMPLETE -->') || (now && text === await now.text())) return;
  for (const f of FILES.slice(1)) { const x = await fresh(f); if (x.ok) await c.put(f, x); }
  await c.put('index.html', r);
  for (const w of await self.clients.matchAll()) w.postMessage('new');
}
self.addEventListener('message', e => { if (e.data === 'check') e.waitUntil(update().catch(() => {})); });
