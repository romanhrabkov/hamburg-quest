/**
 * Decides which marks fit on the map. Everything here is in pixels from the top left of the
 * map and works on whole touch targets, not on the smaller drawn shapes inside them.
 */

export interface Rect {
  left: number
  top: number
  right: number
  bottom: number
}

export interface Point {
  id: string
  x: number
  y: number
}

/** One mark on the map: a single stop, or several that would overlap at this scale. */
export interface Group {
  ids: string[]
  x: number
  y: number
  /** False when the mark would sit under a control, the attribution or the map edge. */
  visible: boolean
}

/** Keep in step with `.marker` and `.cluster` in globals.css. */
export const TARGET = 44
export const CLUSTER_WIDTH = 64

export const overlaps = (a: Rect, b: Rect): boolean =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom

const inside = (rect: Rect, width: number, height: number): boolean =>
  rect.left >= 0 && rect.top >= 0 && rect.right <= width && rect.bottom <= height

export const rectAround = (x: number, y: number, width: number, height: number): Rect => ({
  left: x - width / 2,
  top: y - height / 2,
  right: x + width / 2,
  bottom: y + height / 2,
})

interface Space {
  width: number
  height: number
  blocked: Rect[]
}

const isFree = (rect: Rect, { width, height, blocked }: Space): boolean =>
  inside(rect, width, height) && !blocked.some((other) => overlaps(rect, other))

export const groupRect = ({ ids, x, y }: Pick<Group, 'ids' | 'x' | 'y'>): Rect =>
  rectAround(x, y, ids.length > 1 ? CLUSTER_WIDTH : TARGET, TARGET)

/** Merge stops whose targets overlap until none do, then hide marks that have no free space. */
export function groupStops(points: Point[], space: Space): Group[] {
  const groups = points.map((point) => ({ ids: [point.id], x: point.x, y: point.y }))
  const findOverlap = () => {
    for (let i = 0; i < groups.length; i++) {
      for (let j = i + 1; j < groups.length; j++) {
        if (overlaps(groupRect(groups[i]!), groupRect(groups[j]!))) return [i, j] as const
      }
    }
    return undefined
  }
  for (let pair = findOverlap(); pair; pair = findOverlap()) {
    const a = groups[pair[0]]!
    const [b] = groups.splice(pair[1], 1)
    const total = a.ids.length + b!.ids.length
    a.x = (a.x * a.ids.length + b!.x * b!.ids.length) / total
    a.y = (a.y * a.ids.length + b!.y * b!.ids.length) / total
    a.ids.push(...b!.ids)
  }
  return groups.map((group) => ({ ...group, visible: isFree(groupRect(group), space) }))
}

/** Points a few pixels apart along a drawn path, to measure how much of it a label hides. */
export function alongPath(path: { x: number; y: number }[], step = 4): { x: number; y: number }[] {
  return path.slice(1).flatMap((to, i) => {
    const from = path[i]!
    const count = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / step))
    return Array.from({ length: count }, (_, n) => ({
      x: from.x + ((to.x - from.x) * n) / count,
      y: from.y + ((to.y - from.y) * n) / count,
    }))
  })
}

/**
 * Find room for a label beside its point, where it hides the fewest points to avoid.
 * Returns the centre of the label, or nothing.
 */
export function placeLabel(
  { x, y }: { x: number; y: number },
  size: { width: number; height: number },
  { avoid = [], ...space }: Space & { avoid?: { x: number; y: number }[] },
  gap = 6,
): { x: number; y: number } | undefined {
  const dx = size.width / 2 + gap
  const dy = size.height / 2 + gap
  const slide = size.width / 2 - gap
  const offsets = [
    [0, -dy],
    [0, dy],
    [dx, 0],
    [-dx, 0],
    [slide, -dy],
    [-slide, -dy],
    [slide, dy],
    [-slide, dy],
  ] as const
  let best: { x: number; y: number } | undefined
  let fewest = Infinity
  for (const [ox, oy] of offsets) {
    const centre = { x: x + ox, y: y + oy }
    const rect = rectAround(centre.x, centre.y, size.width, size.height)
    if (!isFree(rect, space)) continue
    const hidden = avoid.filter(
      ({ x, y }) => x > rect.left && x < rect.right && y > rect.top && y < rect.bottom,
    ).length
    if (hidden < fewest) {
      best = centre
      fewest = hidden
    }
  }
  return best
}

/** Short text for a merged mark: "3–5", "3, 5", or a count when routes are mixed. */
export function groupText(numbers: number[], sameRoute: boolean): string {
  if (!sameRoute || numbers.length === 0) return `${numbers.length} stops`
  const sorted = [...numbers].sort((a, b) => a - b)
  const run = sorted.at(-1)! - sorted[0]! === sorted.length - 1
  if (run && sorted.length > 2) return `${sorted[0]}–${sorted.at(-1)}`
  return sorted.length <= 3 ? sorted.join(', ') : `${sorted.length} stops`
}
