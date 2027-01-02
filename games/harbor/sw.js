const CACHE = 'harbor-v21';
const FILES = ['./', 'style.css', 'core.js', 'learn.js', 'art.js', 'numbers.js', 'letters.js', 'shapes.js', 'words.js', 'kitchen.js', 'build.js', 'voice.js', 'niqqud.js', 'say.js', 'main.js', 'manifest.webmanifest', 'record.html', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'fonts/fredoka-hebrew.woff2', 'fonts/fredoka-latin.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('harbor-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// answer from the cache, refresh it in the background for the next launch
self.addEventListener('fetch', e => {
  const { request } = e;
  const url = new URL(request.url);
  // audio is streamed in ranges, so it goes straight to the network
  if (request.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/words/audio/')) return;
  const key = request.mode === 'navigate' && !request.url.includes('record.html') ? './' : request;
  const fresh = fetch(request, { cache: 'no-cache' }).then(async res => {
    if (res.ok && !res.redirected) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.match(key).then(hit => hit || fresh));
});
