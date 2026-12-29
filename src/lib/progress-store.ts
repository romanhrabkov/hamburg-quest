'use client'

import { useSyncExternalStore } from 'react'
import { stopLocating } from './location'
import { allStops } from './quests'
import { emptyProgress, parseProgress, recordAnswer, recordArrival, recordSkip } from './progress'
import type { ProgressState } from './progress'
import type { ArrivalMethod, Mode } from './types'

export const STORAGE_KEY = 'hamburg-quest:progress'

const knownStops = new Set(allStops.map((stop) => stop.id))
const listeners = new Set<() => void>()
let state: ProgressState | undefined

function load(): ProgressState {
  try {
    return parseProgress(window.localStorage.getItem(STORAGE_KEY), knownStops)
  } catch {
    return emptyProgress // storage is blocked: keep progress for this visit only
  }
}

function getSnapshot(): ProgressState {
  state ??= load()
  return state
}

function onStorage(event: StorageEvent) {
  if (event.key !== null && event.key !== STORAGE_KEY) return
  state = load()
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
  } catch {
    // Storage is full or blocked. The session still works from memory.
  }
  listeners.forEach((listener) => listener())
}

export const progressActions = {
  setMode(mode: Mode) {
    if (mode === 'demo') stopLocating()
    update({ ...getSnapshot(), mode })
  },
  arrive(stopId: string, via: ArrivalMethod) {
    const current = getSnapshot()
    const mode: Mode = via === 'simulated' ? 'demo' : 'real'
    const visits = recordArrival(current.visits[mode], stopId, via)
    update({ ...current, visits: { ...current.visits, [mode]: visits } })
  },
  answer(stopId: string, correct: boolean) {
    const current = getSnapshot()
    const visits = recordAnswer(current.visits[current.mode], stopId, correct)
    update({ ...current, visits: { ...current.visits, [current.mode]: visits } })
  },
  /** For a stop that is closed or covered. Only after arriving, and never undone. */
  skip(stopId: string) {
    const current = getSnapshot()
    const visits = current.visits[current.mode]
    if (!visits[stopId]) return
    update({
      ...current,
      visits: { ...current.visits, [current.mode]: recordSkip(visits, stopId) },
    })
  },
  solveRiddle(questId: string) {
    const current = getSnapshot()
    const solved = current.riddles[current.mode]
    if (solved.includes(questId)) return
    update({ ...current, riddles: { ...current.riddles, [current.mode]: [...solved, questId] } })
  },
  /** Simulated walks only: close several stops at once without playing them. */
  skipStops(stopIds: string[]) {
    const current = getSnapshot()
    const demo = stopIds.reduce((visits, id) => recordSkip(visits, id), current.visits.demo)
    update({ ...current, visits: { ...current.visits, demo } })
  },
  reset(mode: Mode) {
    const current = getSnapshot()
    update({
      ...current,
      visits: { ...current.visits, [mode]: {} },
      riddles: { ...current.riddles, [mode]: [] },
    })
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
  const { mode, visits, riddles } = progress
  return { mode, visits: visits[mode], riddles: riddles[mode], all: visits }
}
