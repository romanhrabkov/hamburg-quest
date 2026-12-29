// Keeps the whole app usable offline after the first visit. Every page and the
// map are small static files, so they are stored up front.
const CACHE = `hamburg-quest-${new URL(self.location.href).searchParams.get('build') ?? 'dev'}`
const ASSET = /(?:static|\.\.)\/((?:chunks|media)\/[\w.~-]+\.(?:js|css|woff2))/g
const UNUSED_FONT = /-(?:cyrillic|greek|vietnamese)(?:-ext)?-/

const assetsIn = (text) =>
  [...text.matchAll(ASSET)]
    .map(([, path]) => `/_next/static/${path}`)
    .filter((url) => !UNUSED_FONT.test(url))

async function fetchText(cache, url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Could not store ${url}`)
  await cache.put(url, response.clone())
  return url.endsWith('.woff2') ? '' : response.text()
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE)
      const { pages, files } = await (await fetch('/offline-files')).json()
      await cache.addAll(files)
      // Pages name their scripts, and scripts name the ones they load later,
      // such as the map. Follow those references until nothing new turns up.
      const seen = new Set()
      let queue = pages
      while (queue.length > 0) {
        const texts = await Promise.all(queue.map((url) => fetchText(cache, url)))
        queue = [...new Set(texts.flatMap(assetsIn))].filter((url) => !seen.has(url))
        queue.forEach((url) => seen.add(url))
      }
      // No skipWaiting: tabs that are still open need the files of their own release.
    })(),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys()
      await Promise.all(
        names
          .filter((n) => n.startsWith('hamburg-quest-') && n !== CACHE)
          .map((n) => caches.delete(n)),
      )
      await self.clients.claim()
    })(),
  )
})

const store = async (request, response) => {
  if (response.ok) {
    const copy = response.clone()
    const cache = await caches.open(CACHE)
    await cache.put(request, copy)
  }
  return response
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(
        async () =>
          (await caches.match(url.pathname)) ??
          (url.pathname === '/' ? Response.error() : Response.redirect('/')),
      ),
    )
    return
  }

  // Hashed build files never change, so the stored copy is always right.
  if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(
      caches.match(request).then((hit) => hit ?? fetch(request).then((r) => store(request, r))),
    )
    return
  }

  if (url.pathname.startsWith('/map/') || url.pathname.startsWith('/vendor/')) {
    event.respondWith(
      caches.open(CACHE).then(async (cache) => {
        const hit = await cache.match(url.pathname)
        return hit ?? fetch(request).then((r) => store(request, r))
      }),
    )
  }
})
