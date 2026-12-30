export type LngLat = readonly [lng: number, lat: number]

export type Seamark = 'can' | 'cone' | 'sphere'

export interface Source {
  label: string
  url: string
}

interface ChallengeBase {
  clue?: string
  prompt: string
  explanation: string
}

/** Pick one answer. */
export interface ChoiceChallenge extends ChallengeBase {
  kind: 'choice'
  options: string[]
  answer: number
}

/** Put events or items in order. `items` is stored in the correct order. */
export interface OrderChallenge extends ChallengeBase {
  kind: 'order'
  hint: string
  items: string[]
}

/** Estimate a number on a slider; close enough counts. */
export interface EstimateChallenge extends ChallengeBase {
  kind: 'estimate'
  unit: string
  min: number
  max: number
  step: number
  answer: number
  tolerance: number
}

export interface EntryChallenge extends ChallengeBase {
  kind: 'entry'
  inputMode: 'numeric' | 'text'
  answers: [string, ...string[]]
}

export type Challenge = EntryChallenge | ChoiceChallenge | OrderChallenge | EstimateChallenge

export interface Stop {
  id: string
  name: string
  /** One line that says why this place is on the route. */
  tagline: string
  story: string[]
  /** Something to look for when standing there. */
  lookFor: string
  /** For a real walk: how to stand and what to look at, when that needs saying. */
  approach?: string
  demoObservation: string
  demoClue?: string
  challenge: Challenge
  /** Only present when a published source backs the statement. */
  access?: { note: string; source: Source }
  sources: Source[]
  /** Where to stand, when the detail is best seen from somewhere other than the landmark. */
  viewpoint?: LngLat
  viewpointName?: string
  position: LngLat
}

export interface Leg {
  from: string
  to: string
  metres: number
  /** Separate flights of steps mapped in OpenStreetMap along this path. */
  stairs: number
  path: LngLat[]
}

export interface Quest {
  id: string
  title: string
  theme: string
  seamark: Seamark
  summary: string
  intro: string
  stops: Stop[]
  legs: Leg[]
}

export type ArrivalMethod = 'gps' | 'self' | 'simulated'

export interface Visit {
  via: ArrivalMethod
  arrivedAt: string
  wrongAnswers: number
  tried?: string[]
  solvedAt?: string
  /** Closed by skipping ahead in a simulated walk. */
  skipped?: boolean
}

export type Mode = 'real' | 'demo'

export type Visits = Record<string, Visit>
