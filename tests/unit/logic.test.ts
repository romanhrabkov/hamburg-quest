import { describe, expect, it } from 'vitest'
import { earnedAchievements } from '@/lib/achievements'
import { inPlace, isCorrect, matches, moveItem } from '@/lib/challenge'
import { distance, formatDistance, pointAlong } from '@/lib/geo'
import { isAtStop } from '@/lib/location'
import {
  pagesFound,
  recordSkip,
  solvedFirstTry,
  emptyProgress,
  parseProgress,
  questProgress,
  recordAnswer,
  recordArrival,
  stopStatus,
} from '@/lib/progress'
import { allStops, quests } from '@/lib/quests'
import type { ArrivalMethod, LngLat, Quest, Visits } from '@/lib/types'

const quest = quests[0]!
const known = new Set(allStops.map((stop) => stop.id))

const solve = (quest: Quest, via: ArrivalMethod, visits: Visits = {}) =>
  quest.stops.reduce(
    (all, stop) => recordAnswer(recordArrival(all, stop.id, via), stop.id, true),
    visits,
  )

describe('geo', () => {
  it('measures distance in metres', () => {
    // One thousandth of a degree of latitude is about 111 metres everywhere.
    expect(distance([10, 53.55], [10, 53.551])).toBeCloseTo(111.2, 0)
    // A degree of longitude shrinks with the cosine of the latitude.
    expect(distance([10, 53.55], [10.001, 53.55])).toBeCloseTo(66.1, 0)
  })

  it('finds points along a path', () => {
    const path: LngLat[] = [
      [10, 53],
      [10, 53.1],
      [10, 53.2],
    ]
    expect(pointAlong(path, -1)).toEqual([10, 53])
    expect(pointAlong(path, 0.75)[1]).toBeCloseTo(53.15, 5)
    expect(pointAlong(path, 2)).toEqual([10, 53.2])
    expect(pointAlong([[1, 2]], 0.5)).toEqual([1, 2])
  })

  it('formats distances', () => {
    expect(formatDistance(264)).toBe('260 m')
    expect(formatDistance(3815)).toBe('3.8 km')
  })
})

describe('arrival radius', () => {
  it('allows for poor accuracy, but only up to a point', () => {
    expect(isAtStop(80, 0)).toBe(true)
    expect(isAtStop(120, 10)).toBe(false)
    expect(isAtStop(120, 45)).toBe(true)
    expect(isAtStop(500, 2000)).toBe(false)
  })
})

describe('challenges', () => {
  const base = { prompt: '', hint: '', explanation: '' }

  it('checks a chosen picture', () => {
    const options = [
      { label: 'a', picture: 'record' as const },
      { label: 'b', picture: 'guitar' as const },
    ]
    const choice = { ...base, kind: 'choice' as const, options, answer: 1 }
    expect(isCorrect(choice, 1)).toBe(true)
    expect(isCorrect(choice, 0)).toBe(false)
  })

  it('forgives case, spaces and punctuation in typed answers', () => {
    const read = {
      ...base,
      kind: 'read' as const,
      label: '',
      accepted: ['Hans'],
      numeric: false,
      sketch: 'plaque' as const,
    }
    for (const typed of ['Hans', ' hans ', 'HANS!']) expect(isCorrect(read, typed)).toBe(true)
    for (const typed of ['', 'Blanke', 'Hansa']) expect(isCorrect(read, typed)).toBe(false)
    expect(matches(['a beacon'], 'A  Beacon.')).toBe(true)
  })

  it('counts the lines that are in the right place', () => {
    expect(inPlace(['a', 'c', 'b'], ['a', 'b', 'c'])).toBe(1)
    expect(inPlace(['a', 'b', 'c'], ['a', 'b', 'c'])).toBe(3)
  })

  it('moves items without going out of range', () => {
    expect(moveItem(['a', 'b', 'c'], 0, 1)).toEqual(['b', 'a', 'c'])
    expect(moveItem(['a', 'b'], 0, -1)).toEqual(['a', 'b'])
  })
})

describe('progress', () => {
  it('goes from open to arrived to done', () => {
    let visits: Visits = {}
    expect(stopStatus(visits, 'rathaus')).toBe('open')
    visits = recordAnswer(visits, 'rathaus', true)
    expect(stopStatus(visits, 'rathaus')).toBe('open') // no answers before arriving
    visits = recordArrival(visits, 'rathaus', 'self')
    expect(stopStatus(visits, 'rathaus')).toBe('arrived')
    visits = recordAnswer(visits, 'rathaus', false)
    visits = recordAnswer(visits, 'rathaus', true)
    expect(stopStatus(visits, 'rathaus')).toBe('done')
    expect(visits.rathaus?.wrongAnswers).toBe(1)
  })

  it('keeps the first arrival', () => {
    const first = recordArrival({}, 'rathaus', 'gps')
    expect(recordArrival(first, 'rathaus', 'self')).toBe(first)
  })

  it('points to the first unsolved stop, even after a skipped one', () => {
    const second = quest.stops[1]!.id
    const visits = recordAnswer(recordArrival({}, second, 'self'), second, true)
    expect(questProgress(quest, visits)).toMatchObject({
      done: 1,
      started: true,
      complete: false,
      nextStopId: quest.stops[0]!.id,
    })
    expect(questProgress(quest, solve(quest, 'self'))).toMatchObject({
      complete: true,
      nextStopId: undefined,
    })
  })
})

describe('saved progress', () => {
  it('survives a round trip', () => {
    const state = {
      ...emptyProgress,
      visits: { real: solve(quest, 'gps'), demo: solve(quest, 'simulated') },
      riddles: { real: [], demo: [quest.id] },
    }
    expect(parseProgress(JSON.stringify(state), known)).toEqual(state)
  })

  it.each([null, '', 'not json', '[]', '{"version":2}', '{"version":1,"visits":3}'])(
    'falls back to empty for %j',
    (json) => expect(parseProgress(json, known)).toEqual(emptyProgress),
  )

  it('reads progress saved before there were final riddles', () => {
    const visits = { real: solve(quest, 'gps'), demo: {} }
    const old = JSON.stringify({ version: 1, mode: 'real', visits })
    expect(parseProgress(old, known)).toEqual({ ...emptyProgress, visits })
  })

  it('drops unknown stops, broken entries and visits filed under the wrong mode', () => {
    const arrivedAt = new Date().toISOString()
    const json = JSON.stringify({
      version: 1,
      mode: 'real',
      visits: {
        real: {
          rathaus: { via: 'gps', arrivedAt, wrongAnswers: 0 },
          atlantis: { via: 'gps', arrivedAt, wrongAnswers: 0 },
          michel: { via: 'gps', arrivedAt: 'yesterday' },
          chilehaus: { via: 'simulated', arrivedAt, wrongAnswers: 0 },
        },
        demo: { davidwache: { via: 'gps', arrivedAt, wrongAnswers: 0 } },
      },
    })
    const { visits } = parseProgress(json, known)
    expect(Object.keys(visits.real)).toEqual(['rathaus'])
    expect(visits.demo).toEqual({})
  })
})

describe('achievements', () => {
  it('starts with none', () => {
    expect(earnedAchievements({}, quests, 'real').size).toBe(0)
  })

  it('rewards a flawless GPS walk of one quest', () => {
    expect([...earnedAchievements(solve(quest, 'gps'), quests, 'real')]).toEqual([
      'first-landfall',
      'heritage-explorer',
      'true-bearing',
      'boots-on-cobbles',
    ])
  })

  it('cannot give the GPS achievement for simulated or self-reported visits', () => {
    const simulated = quests.reduce<Visits>((all, q) => solve(q, 'simulated', all), {})
    const earned = earnedAchievements(simulated, quests, 'demo')
    expect(earned.has('full-chart')).toBe(true)
    expect(earned.has('boots-on-cobbles')).toBe(false)
    expect(earnedAchievements(solve(quest, 'self'), quests, 'real').has('boots-on-cobbles')).toBe(
      false,
    )
  })
})

describe('diary pages', () => {
  it('come from stops skipped on a real walk too, and survive a reload', () => {
    const id = quest.stops[0]!.id
    const visits = recordSkip(recordArrival({}, id, 'self'), id)
    expect(pagesFound(quest, visits)).toBe(1)
    expect(questProgress(quest, visits).done).toBe(0)
    const saved = JSON.stringify({ version: 1, mode: 'real', visits: { real: visits } })
    expect(parseProgress(saved, new Set([id])).visits.real).toEqual(visits)
  })

  it('are not given for stops skipped in a simulation', () => {
    const [first, second, third] = quest.stops.map((stop) => stop.id)
    let visits: Visits = recordArrival({}, first!, 'simulated')
    expect(pagesFound(quest, visits)).toBe(0)
    visits = recordSkip(recordAnswer(visits, first!, true), second!)
    visits = recordAnswer(recordArrival(visits, third!, 'simulated'), third!, true)
    expect(pagesFound(quest, visits)).toBe(2)
  })
})

describe('skipped stops', () => {
  it('keeps demo shortcuts separate from answers and achievements after reload', () => {
    const demo = allStops.reduce<Visits>((visits, stop) => recordSkip(visits, stop.id), {})
    expect(earnedAchievements(demo, quests, 'demo').size).toBe(0)
    const id = allStops[0]!.id
    expect(demo[id]?.solvedAt).toBeUndefined()
    const legacy = { ...demo, [id]: { ...demo[id], solvedAt: new Date().toISOString() } }
    const saved = JSON.stringify({ version: 1, mode: 'demo', visits: { demo: legacy } })
    const restored = parseProgress(saved, new Set(allStops.map((stop) => stop.id))).visits.demo
    expect(restored).toEqual(demo)
    expect(stopStatus(restored, id)).toBe('skipped')
    expect(questProgress(quests[0]!, restored)).toMatchObject({
      done: 0,
      complete: true,
      nextStopId: undefined,
    })
    expect(earnedAchievements(restored, quests, 'demo').size).toBe(0)
  })

  it('close a stop without counting as a first-try answer', () => {
    const quest = quests[0]!
    const visits = quest.stops.reduce((all, stop) => recordSkip(all, stop.id), {} as Visits)
    expect(quest.stops.some((stop) => solvedFirstTry(visits[stop.id]))).toBe(false)
    expect(earnedAchievements(visits, quests, 'demo').has('true-bearing')).toBe(false)
  })

  it('never overwrite a stop that was solved by answering', () => {
    const id = allStops[0]!.id
    const solved = recordAnswer(recordArrival({}, id, 'simulated'), id, true)
    expect(recordSkip(solved, id)).toBe(solved)
  })
})
