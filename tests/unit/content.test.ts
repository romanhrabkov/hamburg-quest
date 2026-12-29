import { describe, expect, it } from 'vitest'
import { landmarkArt } from '@/components/art/landmarks'
import { mapBounds } from '@/components/map/chart-style'
import { distance } from '@/lib/geo'
import { allStops, questOfStop, quests, routeLength, routeMinutes } from '@/lib/quests'

describe('quest content', () => {
  it('has three quests with unique stops', () => {
    expect(quests).toHaveLength(3)
    expect(new Set(allStops.map((stop) => stop.id)).size).toBe(allStops.length)
  })

  it.each(allStops.map((stop) => [stop.id, stop] as const))('%s is complete', (id, stop) => {
    const [west, south] = mapBounds[0]
    const [east, north] = mapBounds[1]
    const [lng, lat] = stop.position
    expect(lng).toBeGreaterThan(west)
    expect(lng).toBeLessThan(east)
    expect(lat).toBeGreaterThan(south)
    expect(lat).toBeLessThan(north)
    expect(landmarkArt[id]).toBeDefined()
    expect(questOfStop(id)).toBeDefined()
    expect(stop.sources.length).toBeGreaterThan(0)
    for (const source of stop.sources) expect(source.url).toMatch(/^https:\/\//)
  })

  it.each(allStops.map((stop) => [stop.id, stop.challenge] as const))(
    '%s has a solvable challenge',
    (_, challenge) => {
      if (challenge.kind === 'choice') {
        expect(challenge.options[challenge.answer]).toBeDefined()
        expect(new Set(challenge.options).size).toBe(challenge.options.length)
        const wrong = challenge.options.flatMap((_, i) => (i === challenge.answer ? [] : [i]))
        expect(Object.keys(challenge.nudges).map(Number)).toEqual(wrong)
        for (const nudge of Object.values(challenge.nudges)) {
          expect(nudge).not.toContain(challenge.options[challenge.answer])
        }
      } else if (challenge.kind === 'order') {
        expect(new Set(challenge.items).size).toBe(challenge.items.length)
      } else {
        expect(challenge.answer).toBeGreaterThan(challenge.min)
        expect(challenge.answer).toBeLessThan(challenge.max)
        // Accepting a slider's resting position would give the answer away.
        expect(challenge.answer - challenge.min).toBeGreaterThan(challenge.tolerance)
      }
    },
  )

  it('gives every route its own storyline', () => {
    expect(quests.map((quest) => quest.storyline.word)).toEqual(['BRICKS', 'BEACON', 'ENCORE'])
    expect(new Set(quests.map((quest) => quest.storyline.title)).size).toBe(quests.length)
    for (const { stops, storyline } of quests) {
      for (const [i, { clue }] of stops.entries()) {
        expect(clue.title[0]).toBe(clue.letter)
        // Every stop but the last leads on to the next one.
        expect(Boolean(clue.bridge)).toBe(i < stops.length - 1)
      }
      expect(storyline.premise.join(' ').toUpperCase()).not.toContain(storyline.word)
    }
  })

  it.each(quests.map((quest) => [quest.id, quest] as const))(
    '%s has walking paths that join its stops in order',
    (_, quest) => {
      expect(quest.legs.map((leg) => [leg.from, leg.to])).toEqual(
        quest.stops.slice(1).map((stop, i) => [quest.stops[i]!.id, stop.id]),
      )
      for (const leg of quest.legs) {
        const from = quest.stops.find((stop) => stop.id === leg.from)!
        const to = quest.stops.find((stop) => stop.id === leg.to)!
        expect(distance(leg.path[0]!, from.position)).toBeLessThan(110)
        expect(distance(leg.path.at(-1)!, to.position)).toBeLessThan(110)
        const drawn = leg.path
          .slice(1)
          .reduce((sum, point, i) => sum + distance(leg.path[i]!, point), 0)
        expect(Math.abs(drawn - leg.metres) / leg.metres).toBeLessThan(0.03)
      }
      expect(routeLength(quest)).toBeLessThan(6000)
      expect(routeMinutes(quest) % 15).toBe(0)
    },
  )
})
