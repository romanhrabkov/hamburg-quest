import { questProgress, solvedFirstTry } from './progress'
import type { Mode, Quest, Visits } from './types'

export interface Achievement {
  id: string
  title: string
  rule: string
  /** Needs GPS arrivals, so it cannot be earned in a simulated walk. */
  realOnly?: boolean
  earned: (visits: Visits, quests: Quest[]) => boolean
}

const solved = (visits: Visits) => Object.values(visits).filter((visit) => visit.solvedAt).length

const completesQuest = (questId: string) => (visits: Visits, quests: Quest[]) =>
  quests.some((quest) => quest.id === questId && questProgress(quest, visits).complete)

export const achievements: Achievement[] = [
  {
    id: 'first-landfall',
    title: 'First landfall',
    rule: 'Solve the challenge at any stop.',
    earned: (visits) => solved(visits) >= 1,
  },
  {
    id: 'heritage-explorer',
    title: 'Heritage explorer',
    rule: 'Finish Brick and fire.',
    earned: completesQuest('brick-and-fire'),
  },
  {
    id: 'maritime-master',
    title: 'Maritime master',
    rule: 'Finish Harbour marks.',
    earned: completesQuest('harbour-marks'),
  },
  {
    id: 'night-owl',
    title: 'Night owl',
    rule: 'Finish St. Pauli remix.',
    earned: completesQuest('st-pauli-remix'),
  },
  {
    id: 'under-the-elbe',
    title: 'Under the Elbe',
    rule: 'Reach the Old Elbe Tunnel.',
    earned: (visits) => Boolean(visits['alter-elbtunnel']),
  },
  {
    id: 'true-bearing',
    title: 'True bearing',
    rule: 'Finish a quest without a single wrong answer.',
    earned: (visits, quests) =>
      quests.some(
        (quest) =>
          questProgress(quest, visits).complete &&
          quest.stops.every((stop) => solvedFirstTry(visits[stop.id])),
      ),
  },
  {
    id: 'boots-on-cobbles',
    title: 'Boots on cobbles',
    rule: 'Reach every stop of one quest with GPS.',
    realOnly: true,
    earned: (visits, quests) =>
      quests.some((quest) => quest.stops.every((stop) => visits[stop.id]?.via === 'gps')),
  },
  {
    id: 'full-chart',
    title: 'Full chart',
    rule: 'Finish all three quests.',
    earned: (visits, quests) => quests.every((quest) => questProgress(quest, visits).complete),
  },
]

export function earnedAchievements(visits: Visits, quests: Quest[], mode: Mode): Set<string> {
  // A shortcut advances the demo itinerary but earns no visit or solution credit.
  const played = Object.fromEntries(Object.entries(visits).filter(([, visit]) => !visit.skipped))
  return new Set(
    achievements
      .filter((a) => !(a.realOnly && mode === 'demo') && a.earned(played, quests))
      .map((a) => a.id),
  )
}
