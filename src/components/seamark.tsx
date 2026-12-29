import type { Seamark } from '@/lib/types'

/**
 * Each quest is marked with a daymark shape used on real buoys and beacons,
 * so routes can be told apart without relying on colour.
 */
export const seamarkPaths: Record<Seamark, string> = {
  can: 'M5 5h22v22H5z',
  cone: 'M16 2 31 28H1z',
  sphere: 'M16 2.500a13.500 13.500 0 1 1 0 27 13.500 13.500 0 1 1 0-27z',
}

/** Optical centre for a number inside each shape. */
export const seamarkTextY: Record<Seamark, number> = { can: 20.5, cone: 24.5, sphere: 20.5 }

export const seamarkNames: Record<Seamark, string> = {
  can: 'square mark',
  cone: 'triangle mark',
  sphere: 'round mark',
}

export function SeamarkIcon({ mark, className }: { mark: Seamark; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d={seamarkPaths[mark]} fill="currentColor" />
    </svg>
  )
}
