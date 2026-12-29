import { describe, expect, it } from 'vitest'
import { landmarkArt } from '@/components/art/landmarks'
import { pictureIds } from '@/components/art/pictures'
import { mapBounds } from '@/components/map/chart-style'
import { isCorrect } from '@/lib/challenge'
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
    '%s has a solvable riddle with a nudge for every wrong answer',
    (_, challenge) => {
      if (challenge.kind === 'read') {
        expect(challenge.accepted.length).toBeGreaterThan(0)
        for (const answer of challenge.accepted) {
          expect(isCorrect(challenge, answer)).toBe(true)
          for (const text of [challenge.prompt, challenge.nudge]) {
            expect(text).not.toMatch(new RegExp(`\\b${answer}\\b`, 'i'))
          }
        }
        return
      }
      const right = challenge.options[challenge.answer]!
      expect(new Set(challenge.options.map((option) => option.label)).size).toBe(3)
      expect(new Set(challenge.options.map((option) => option.picture)).size).toBe(3)
      for (const option of challenge.options) {
        expect(pictureIds).toContain(option.picture)
        expect(Boolean(option.nudge)).toBe(option !== right)
        expect(option.nudge ?? '').not.toContain(right.label)
      }
    },
  )

  it('draws no picture that is never used', () => {
    const used = allStops.flatMap(({ challenge }) =>
      challenge.kind === 'choice' ? challenge.options.map((option) => option.picture) : [],
    )
    expect(new Set(used)).toEqual(new Set(pictureIds))
  })

  it('gives every route its own diary and final riddle', () => {
    const answers = quests.map(({ storyline }) => storyline.riddle.accepted[0])
    expect(answers).toEqual(['bricks', 'beacon', 'encore'])
    expect(new Set(quests.map((quest) => quest.storyline.title)).size).toBe(quests.length)
    for (const { stops, storyline } of quests) {
      const { lines, accepted, question, nudge } = storyline.riddle
      const found = stops.map((stop) => stop.clue.line)
      expect(lines.toSorted()).toEqual(found.toSorted())
      // Handed out in the right order, the riddle would not need assembling.
      expect(lines).not.toEqual(found)
      expect(lines.map((line) => line[0]).join('')).toBe(accepted[0]!.toUpperCase())
      const before = [...storyline.premise, ...stops.map((s) => s.clue.page), ...lines, question]
      expect([...before, nudge].join(' ').toLowerCase()).not.toContain(accepted[0])
      for (const [i, { clue }] of stops.entries()) {
        const next = stops[i + 1]
        // Every stop but the last hints at the next one without naming it.
        expect(Boolean(clue.next)).toBe(Boolean(next))
        if (next) expect(clue.next).not.toContain(next.name)
      }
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
