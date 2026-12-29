import type { LngLat } from './types'

const EARTH_RADIUS_M = 6_371_000
const rad = (deg: number) => (deg * Math.PI) / 180

/** Great-circle distance in metres. */
export function distance([lng1, lat1]: LngLat, [lng2, lat2]: LngLat): number {
  const dLat = rad(lat2 - lat1)
  const dLng = rad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2
  return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(a))
}

/** The point a given fraction (0 to 1) of the way along a path. */
export function pointAlong(path: readonly LngLat[], fraction: number): LngLat {
  const first = path[0]
  const last = path[path.length - 1]
  if (!first || !last) throw new Error('pointAlong needs a path with at least one point')
  if (fraction <= 0) return first
  if (fraction >= 1) return last

  const lengths = path.slice(1).map((point, i) => distance(path[i]!, point))
  let remaining = lengths.reduce((sum, length) => sum + length, 0) * fraction
  for (const [i, length] of lengths.entries()) {
    if (remaining <= length && length > 0) {
      const [lng1, lat1] = path[i]!
      const [lng2, lat2] = path[i + 1]!
      const t = remaining / length
      return [lng1 + (lng2 - lng1) * t, lat1 + (lat2 - lat1) * t]
    }
    remaining -= length
  }
  return last
}

export function formatDistance(metres: number): string {
  if (metres < 1000) return `${Math.round(metres / 10) * 10} m`
  return `${(metres / 1000).toFixed(1)} km`
}
