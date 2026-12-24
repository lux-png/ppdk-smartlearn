const CACHE = 'smartlearn-v1'

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))

// Use the network when it works, and the saved copy when it does not.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return
  e.respondWith(
    fetch(e.request)
      .then(async (response) => {
        if (response.ok) {
          const cache = await caches.open(CACHE)
          await cache.put(e.request, response.clone())
        }
        return response
      })
      .catch(() => caches.match(e.request, { ignoreVary: true }))
  )
})
