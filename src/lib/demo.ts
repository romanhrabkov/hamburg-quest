'use client'

import { progressActions } from './progress-store'
import { placeWalker, startWalk } from './walker'
import type { Quest } from './types'

export function enterDemo() {
  progressActions.setMode('demo')
}

export function leaveDemo() {
  progressActions.setMode('real')
}

export function walkTo(quest: Quest, stopId: string) {
  enterDemo()
  startWalk(quest, stopId, () => progressActions.arrive(stopId, 'simulated'))
}

/** Skip everything before the last stop, so a short demo can show the ending. */
export function skipToLastStop(quest: Quest) {
  enterDemo()
  const earlier = quest.stops.slice(0, -1)
  progressActions.skipStops(earlier.map((stop) => stop.id))
  const previous = earlier.at(-1)!
  placeWalker(quest, previous.viewpoint ?? previous.position)
}
