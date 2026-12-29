'use client'

import { useSyncExternalStore } from 'react'
import type { LngLat } from './types'

export type LocationState =
  | { status: 'off' | 'asking' | 'denied' | 'unavailable' }
  | { status: 'on'; position: LngLat; accuracy: number }

/** How close counts as being there, before allowing for GPS accuracy. */
const ARRIVAL_RADIUS_M = 80
const MAX_ACCURACY_ALLOWANCE_M = 60

export function isAtStop(distanceToStop: number, accuracy: number): boolean {
  return distanceToStop <= ARRIVAL_RADIUS_M + Math.min(accuracy, MAX_ACCURACY_ALLOWANCE_M)
}

const off: LocationState = { status: 'off' }
let state: LocationState = off
let watchId: number | null = null
let lostTimer: ReturnType<typeof setTimeout> | undefined

/** How long the last position stays valid after the signal is lost. */
const SIGNAL_LOSS_MS = 60_000
const listeners = new Set<() => void>()

function set(next: LocationState) {
  state = next
  listeners.forEach((listener) => listener())
}

/**
 * Ask for the position. Only ever called from a button press. The position is
 * held in memory for distance checks and is neither stored nor sent anywhere.
 */
export function startLocating() {
  if (watchId !== null) return
  if (!('geolocation' in navigator)) {
    set({ status: 'unavailable' })
    return
  }
  set({ status: 'asking' })
  const id = navigator.geolocation.watchPosition(
    ({ coords }) => {
      if (watchId !== id) return
      clearLostTimer()
      set({
        status: 'on',
        position: [coords.longitude, coords.latitude],
        accuracy: coords.accuracy,
      })
    },
    (error) => {
      if (watchId !== id) return
      const denied = error.code === error.PERMISSION_DENIED
      // A brief signal loss should not wipe a position we already have.
      if (!denied && state.status === 'on') {
        lostTimer ??= setTimeout(() => {
          stopWatching()
          set({ status: 'unavailable' })
        }, SIGNAL_LOSS_MS)
        return
      }
      stopWatching()
      set({ status: denied ? 'denied' : 'unavailable' })
    },
    { enableHighAccuracy: true, timeout: 15_000, maximumAge: 10_000 },
  )
  watchId = id
}

function clearLostTimer() {
  clearTimeout(lostTimer)
  lostTimer = undefined
}

function stopWatching() {
  clearLostTimer()
  if (watchId !== null) navigator.geolocation.clearWatch(watchId)
  watchId = null
}

export function stopLocating() {
  stopWatching()
  set(off)
}

export function useLocation(): LocationState {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => state,
    () => off,
  )
}
