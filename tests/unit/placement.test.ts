import { describe, expect, it } from 'vitest'
import {
  alongPath,
  groupRect,
  groupStops,
  groupText,
  overlaps,
  placeLabel,
  rectAround,
  TARGET,
} from '@/components/map/placement'

const space = { width: 390, height: 320, blocked: [] }

describe('grouping stops', () => {
  it('keeps stops apart when whole targets fit side by side', () => {
    const points = [
      { id: 'a', x: 100, y: 100 },
      { id: 'b', x: 100 + TARGET, y: 100 },
    ]
    expect(groupStops(points, space).map(({ ids }) => ids)).toEqual([['a'], ['b']])
  })

  it('merges diagonal neighbours whose corners overlap', () => {
    // 57 px apart centre to centre, so a distance check of 34 or 44 px would miss this.
    const points = [
      { id: 'a', x: 100, y: 100 },
      { id: 'b', x: 140, y: 140 },
    ]
    expect(groupStops(points, space)).toEqual([{ ids: ['a', 'b'], x: 120, y: 120, visible: true }])
  })

  it('leaves no overlap, even when a merged mark reaches its neighbours', () => {
    const points = Array.from({ length: 18 }, (_, i) => ({
      id: String(i),
      x: 40 + ((i * 67) % 300),
      y: 40 + ((i * 41) % 230),
    }))
    const groups = groupStops(points, space)
    expect(groups.flatMap(({ ids }) => ids)).toHaveLength(18)
    for (const [i, a] of groups.entries()) {
      for (const b of groups.slice(i + 1)) expect(overlaps(groupRect(a), groupRect(b))).toBe(false)
    }
  })

  it('hides marks under a control or across the edge', () => {
    const blocked = [rectAround(360, 60, 46, 90)]
    const points = [
      { id: 'under', x: 330, y: 60 },
      { id: 'edge', x: 10, y: 200 },
      { id: 'free', x: 200, y: 200 },
    ]
    const visible = groupStops(points, { ...space, blocked }).filter((group) => group.visible)
    expect(visible.map(({ ids }) => ids)).toEqual([['free']])
  })
})

describe('labels', () => {
  const size = { width: 140, height: 44 }

  it('prefers the space above and moves when it is taken', () => {
    expect(placeLabel({ x: 200, y: 150 }, size, space)).toEqual({ x: 200, y: 122 })
    const blocked = [rectAround(200, 122, 20, 20)]
    expect(placeLabel({ x: 200, y: 150 }, size, { ...space, blocked })).toEqual({ x: 200, y: 178 })
  })

  it('prefers the free place that hides the fewest points of a route', () => {
    const above = alongPath([
      { x: 200, y: 150 },
      { x: 200, y: 60 },
    ])
    expect(above.length).toBeGreaterThan(20)
    expect(placeLabel({ x: 200, y: 150 }, size, { ...space, avoid: above })).toEqual({
      x: 200,
      y: 178,
    })
  })

  it('gives up when nothing fits', () => {
    expect(placeLabel({ x: 50, y: 20 }, size, { width: 100, height: 40, blocked: [] })).toBe(
      undefined,
    )
  })

  it('names merged stops', () => {
    expect(groupText([5, 3, 4], true)).toBe('3–5')
    expect(groupText([4, 5], true)).toBe('4, 5')
    expect(groupText([1, 3, 4, 6], true)).toBe('4 stops')
    expect(groupText([1, 2, 3], false)).toBe('3 stops')
  })
})
