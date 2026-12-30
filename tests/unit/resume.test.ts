import { describe, expect, it } from 'vitest'
import { answerKey } from '@/lib/challenge'
import {
  nextUnresolved,
  parseProgress,
  recordSkip,
  resumePoint,
  resumeStopId,
  undoArrival,
} from '@/lib/progress'
import { allStops, quests } from '@/lib/quests'
import type { Visit, Visits } from '@/lib/types'

const [brick, harbour] = quests as [(typeof quests)[number], (typeof quests)[number]]
const visit = (hour: number, solved = false, via: Visit['via'] = 'self'): Visit => {
  const time = new Date(Date.UTC(2026, 11, 28, hour)).toISOString()
  return { via, arrivedAt: time, wrongAnswers: 0, ...(solved && { solvedAt: time }) }
}
const pick = (visits: Visits) => {
  const point = resumePoint(quests, visits)
  return point && [point.quest.id, point.stopId, point.open]
}

describe('resuming', () => {
  it('has nothing to offer before a start or after the end', () => {
    expect(pick({})).toBeUndefined()
    const all = Object.fromEntries(brick.stops.map(({ id }) => [id, visit(9, true)]))
    expect(pick(all)).toBeUndefined()
    expect(resumeStopId(brick, all)).toBeUndefined()
  })

  it('prefers the latest open challenge over catalogue order and later solved stops', () => {
    expect(
      pick({
        rathaus: visit(8),
        elbphilharmonie: visit(10),
        davidwache: visit(12, true),
      }),
    ).toEqual(['harbour-marks', 'elbphilharmonie', true])
  })

  it('otherwise continues the route walked last, from where it stopped', () => {
    expect(pick({ rathaus: visit(8, true), michel: visit(10, true) })).toEqual([
      'harbour-marks',
      'rickmer-rickmers',
      false,
    ])
  })

  it('goes round to stops left out earlier', () => {
    const last = harbour.stops.at(-1)!.id
    expect(resumeStopId(harbour, { [last]: visit(9, true) })).toBe('elbphilharmonie')
    expect(nextUnresolved(harbour, { michel: visit(9, true) }, 'elbphilharmonie')).toBe(
      'rickmer-rickmers',
    )
  })

  it('does not return to a skipped stop', () => {
    const visits = recordSkip({}, 'rathaus', new Date(Date.UTC(2026, 11, 28)))
    expect(resumeStopId(brick, visits)).toBe('st-nikolai')
  })
})

describe('undoing an arrival', () => {
  it('removes only that visit', () => {
    const visits = { rathaus: visit(8), michel: visit(9, true) }
    expect(undoArrival(visits, 'rathaus')).toEqual({ michel: visits.michel })
    expect(visits.rathaus).toBeDefined()
  })

  it('keeps solved, GPS and simulated visits', () => {
    for (const kept of [
      { ...visit(8), wrongAnswers: 1 },
      visit(8, true),
      visit(8, false, 'gps'),
      visit(8, false, 'simulated'),
    ]) {
      const visits = { rathaus: kept }
      expect(undoArrival(visits, 'rathaus')).toBe(visits)
    }
  })
})

it('treats case and spacing as the same answer, but not another order', () => {
  expect(answerKey(' Hans ')).toBe(answerKey('hans'))
  expect(answerKey(0)).not.toBe(answerKey(1))
  expect(answerKey(['a', 'b'])).not.toBe(answerKey(['b', 'a']))
})

it('reads progress saved by the previous release unchanged', () => {
  const visits = { real: { rathaus: visit(8, true), michel: visit(9) }, demo: {} }
  const saved = { version: 1, demoGeneration: 3, mode: 'real', visits }
  const known = new Set(allStops.map(({ id }) => id))
  expect(parseProgress(JSON.stringify(saved), known)).toEqual(saved)
})
