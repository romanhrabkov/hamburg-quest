export type LngLat = readonly [lng: number, lat: number]

export type Seamark = 'can' | 'cone' | 'sphere'

export interface Source {
  label: string
  url: string
}

interface ChallengeBase {
  prompt: string
  explanation: string
}

/** Pick one answer. */
export interface ChoiceChallenge extends ChallengeBase {
  kind: 'choice'
  options: string[]
  answer: number
  /** A nudge for each wrong option, by its index. Must not name the answer. */
  nudges: Record<number, string>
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

export type Challenge = ChoiceChallenge | OrderChallenge | EstimateChallenge

/** What a solved stop adds to the route's storyline. */
export interface Clue {
  /** One letter of the route's word. It is also the first letter of `title`. */
  letter: string
  title: string
  entry: string
  /** Why the next stop continues the story. The last stop has none. */
  bridge?: string
}

/** The invented frame story that ties the stops of one route together. */
export interface Storyline {
  title: string
  premise: string[]
  /** Spelled by the clues, in walking order. */
  word: string
  finale: { title: string; text: string[] }
}

export interface Stop {
  id: string
  name: string
  /** One line that says why this place is on the route. */
  tagline: string
  story: string[]
  /** Something to look for when standing there. */
  lookFor: string
  challenge: Challenge
  /** Only present when a published source backs the statement. */
  access?: { note: string; source: Source }
  sources: Source[]
  position: LngLat
  clue: Clue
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
  storyline: Storyline
  stops: Stop[]
  legs: Leg[]
}

export type ArrivalMethod = 'gps' | 'self' | 'simulated'

export interface Visit {
  via: ArrivalMethod
  arrivedAt: string
  wrongAnswers: number
  solvedAt?: string
  /** Closed by skipping ahead in a simulated walk. */
  skipped?: boolean
}

export type Mode = 'real' | 'demo'

export type Visits = Record<string, Visit>
