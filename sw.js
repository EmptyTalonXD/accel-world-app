self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('accel-cache').then(cache => 
      cache.addAll([
        '/ACCELxd3.html',
        '/pwa_manifest.json',
        '/icon-192.png',
        '/icon-512.png'
      ])
    )
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(resp => resp || fetch(e.request))
  );
});
