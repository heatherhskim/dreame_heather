/*
  Keeps a copy of the app so it opens without internet.
  Online it always asks for the newest file first, so a change on GitHub shows up the next time the app opens.
*/
const CACHE = 'ai-heather';
const FILES = [
  './',
  'index.html',
  'style.css',
  'heather.js',
  'manifest.webmanifest',
  'vendor/three.min.js',
  'src/util.js',
  'src/doll.js',
  'src/house.js',
  'src/life.js',
  'src/mind.js',
  'src/main.js',
  'fonts/Galmuri11.woff2',
  'fonts/Galmuri11-Bold.woff2',
  'fonts/GowunDodum-korean.woff2',
  'fonts/GowunDodum-latin.woff2',
  'icons/icon-192.png',
  'icons/icon-512.png',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then(cache => cache.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  event.respondWith(
    fetch(request, { cache: 'no-cache' })
      .then(answer => {
        if (answer.ok) {
          const copy = answer.clone();
          event.waitUntil(caches.open(CACHE).then(cache => cache.put(request, copy)));
        }
        return answer;
      })
      .catch(async () => (await caches.match(request, { ignoreSearch: true })) || Response.error()),
  );
});
