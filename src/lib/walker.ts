'use client'

import { useSyncExternalStore } from 'react'
import { pointAlong } from './geo'
import type { LngLat, Quest } from './types'

/** The simulated visitor. Lives in memory only and never touches geolocation. */
export interface Walk {
  questId: string
  toStopId: string
  path: readonly LngLat[]
}

const WALK_MS = 2600

let walk: Walk | null = null
let position: LngLat | null = null
let questId: string | undefined
let frame = 0
const listeners = new Set<() => void>()
type MoveListener = (position: LngLat | null, questId: string | undefined) => void
const moveListeners = new Set<MoveListener>()

const emit = () => listeners.forEach((listener) => listener())

function moveTo(next: LngLat | null) {
  position = next
  moveListeners.forEach((listener) => listener(next, questId))
}

export function startWalk(quest: Quest, stopId: string, onArrive: () => void) {
  const stop = quest.stops.find((s) => s.id === stopId)
  if (!stop) return
  cancelAnimationFrame(frame)
  const leg = quest.legs.find((l) => l.to === stopId)
  const arrival = stop.viewpoint ?? stop.position
  const path = leg ? [...leg.path, arrival] : [arrival]
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const duration = leg && !reduced ? WALK_MS : 0

  questId = quest.id
  walk = { questId, toStopId: stopId, path }
  moveTo(path[0]!)
  emit()

  const startedAt = performance.now()
  const step = (now: number) => {
    const t = duration === 0 ? 1 : Math.min(1, Math.max(0, (now - startedAt) / duration))
    moveTo(pointAlong(path, t))
    if (t < 1) {
      frame = requestAnimationFrame(step)
      return
    }
    walk = null
    onArrive()
    emit()
  }
  frame = requestAnimationFrame(step)
}

export function placeWalker(quest: Quest, at: LngLat) {
  cancelAnimationFrame(frame)
  walk = null
  questId = quest.id
  moveTo(at)
  emit()
}

export function removeWalker() {
  cancelAnimationFrame(frame)
  walk = null
  moveTo(null)
  emit()
}

export function onWalkerMove(listener: MoveListener) {
  moveListeners.add(listener)
  listener(position, questId)
  return () => {
    moveListeners.delete(listener)
  }
}

export function useWalk(): Walk | null {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => walk,
    () => null,
  )
}
