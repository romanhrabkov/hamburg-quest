'use client'

import { useSyncExternalStore } from 'react'
import { stopLocating } from './location'
import { removeWalker } from './walker'
import { allStops } from './quests'
import {
  emptyProgress,
  parseProgress,
  recordAnswer,
  recordArrival,
  recordSkip,
  undoArrival,
} from './progress'
import type { ProgressState } from './progress'
import type { ArrivalMethod, Mode } from './types'

export const STORAGE_KEY = 'hamburg-quest:progress'

const knownStops = new Set(allStops.map((stop) => stop.id))
const listeners = new Set<() => void>()
let state: ProgressState | undefined
let storageFailed = false

function load(): ProgressState {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    storageFailed = false
    return parseProgress(saved, knownStops)
  } catch {
    storageFailed = true
    return emptyProgress // storage is blocked: keep progress for this visit only
  }
}

function getSnapshot(): ProgressState {
  state ??= load()
  return state
}

function onStorage(event: StorageEvent) {
  if (event.key !== null && event.key !== STORAGE_KEY) return
  const previous = state
  state = load()
  if (state.mode !== 'demo' || previous?.demoGeneration !== state.demoGeneration) removeWalker()
  if (state.mode === 'demo') stopLocating()
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener('storage', onStorage)
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.removeEventListener('storage', onStorage)
  }
}

function update(next: ProgressState) {
  state = next
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    storageFailed = false
  } catch {
    storageFailed = true
    // Storage is full or blocked. The session still works from memory.
  }
  listeners.forEach((listener) => listener())
}

export function useStorageFailed() {
  return useSyncExternalStore(
    subscribe,
    () => {
      getSnapshot()
      return storageFailed
    },
    () => false,
  )
}

/** Stops solved since the logbook was last open, so it can colour them in once. */
export const justSolved = new Set<string>()

export const progressActions = {
  retrySave() {
    update(getSnapshot())
  },
  setMode(mode: Mode) {
    if (mode === 'demo') stopLocating()
    const current = getSnapshot()
    if (mode === current.mode) return
    if (mode === 'real') removeWalker()
    update({ ...current, mode, demoGeneration: current.demoGeneration + (mode === 'real' ? 1 : 0) })
  },
  arrive(stopId: string, via: ArrivalMethod) {
    const current = getSnapshot()
    const mode: Mode = via === 'simulated' ? 'demo' : 'real'
    if (current.mode !== mode) return
    const visits = recordArrival(current.visits[mode], stopId, via)
    update({ ...current, visits: { ...current.visits, [mode]: visits } })
  },
  /** Real walks only: take back a visit marked by mistake. */
  undoArrival(stopId: string) {
    const current = getSnapshot()
    if (current.mode !== 'real') return
    const real = undoArrival(current.visits.real, stopId)
    if (real !== current.visits.real) update({ ...current, visits: { ...current.visits, real } })
  },
  answer(stopId: string, correct: boolean) {
    const current = getSnapshot()
    if (correct) justSolved.add(`${current.mode}:${stopId}`)
    const visits = recordAnswer(current.visits[current.mode], stopId, correct)
    update({ ...current, visits: { ...current.visits, [current.mode]: visits } })
  },
  /** Simulated walks only: close several stops at once without playing them. */
  skipStops(stopIds: string[]) {
    const current = getSnapshot()
    const demo = stopIds.reduce((visits, id) => recordSkip(visits, id), current.visits.demo)
    update({ ...current, visits: { ...current.visits, demo } })
  },
  reopenSkipped(stopId: string) {
    const current = getSnapshot()
    const visit = current.visits.demo[stopId]
    if (current.mode !== 'demo' || !visit?.skipped) return
    const demo = {
      ...current.visits.demo,
      [stopId]: { ...visit, skipped: false, arrivedAt: new Date().toISOString() },
    }
    update({ ...current, visits: { ...current.visits, demo } })
  },
  resetDemo(stopIds?: string[]) {
    removeWalker()
    const current = getSnapshot()
    const demo = stopIds ? { ...current.visits.demo } : {}
    for (const id of stopIds ?? []) delete demo[id]
    update({
      ...current,
      demoGeneration: current.demoGeneration + 1,
      visits: { ...current.visits, demo },
    })
  },
  resetReal() {
    const current = getSnapshot()
    update({ ...current, visits: { ...current.visits, real: {} } })
  },
}

const noopSubscribe = () => () => {}

/** False while rendering on the server and during hydration. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )
}

export function useProgress() {
  const progress = useSyncExternalStore(subscribe, getSnapshot, () => emptyProgress)
  return { mode: progress.mode, visits: progress.visits[progress.mode], all: progress.visits }
}
