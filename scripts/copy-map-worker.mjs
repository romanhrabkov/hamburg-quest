// MapLibre GL v6 runs its parser in a module worker that bundlers cannot
// resolve on their own, so it is served as a static file next to the app.
import { copyFile, mkdir } from 'node:fs/promises'

const target = new URL('../public/vendor/', import.meta.url)
await mkdir(target, { recursive: true })
await copyFile(
  new URL('../node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs', import.meta.url),
  new URL('maplibre-gl-worker.mjs', target),
)
