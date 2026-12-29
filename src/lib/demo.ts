'use client'

import { progressActions } from './progress-store'
import { placeWalker, removeWalker, startWalk } from './walker'
import type { Quest } from './types'

export function enterDemo() {
  progressActions.setMode('demo')
}

export function leaveDemo() {
  removeWalker()
  progressActions.setMode('real')
}

/** Stop any walk first, or its arrival would be logged after the reset. */
export function resetDemo() {
  removeWalker()
  progressActions.reset('demo')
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
  placeWalker(quest, earlier.at(-1)!.position)
}
