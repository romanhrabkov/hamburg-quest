import type { PictureId } from '@/components/art/pictures'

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

export interface PictureOption {
  label: string
  picture: PictureId
  /** What to look at again. Every wrong option has one; it must not name the answer. */
  nudge?: string
}

/** Pick the drawing that matches what you see. */
export interface ChoiceChallenge extends ChallengeBase {
  kind: 'choice'
  options: PictureOption[]
  answer: number
}

/** Type a number or a word that is written on the spot. */
export interface ReadChallenge extends ChallengeBase {
  kind: 'read'
  label: string
  accepted: string[]
  numeric: boolean
  nudge: string
}

export type Challenge = ChoiceChallenge | ReadChallenge

/** The one thing to find at a stop. The challenge is about it. */
export interface Detail {
  where: string
  /** For people who are there and cannot find it. */
  hint: string
  /** What it looks like, for simulated walks and in case it is hidden or gone. */
  view: string
}

/** What a solved stop gives: a diary page, and the way to the next stop. */
export interface Clue {
  page: string
  /** One line of the route's final riddle. */
  line: string
  /** A hint to the next stop. The last stop has none. */
  next?: string
}

/** The invented diary that ties the stops of one route together. */
export interface Storyline {
  title: string
  premise: string[]
  riddle: {
    question: string
    /** The lines in the right order. */
    lines: string[]
    accepted: string[]
    nudge: string
  }
  finale: { title: string; text: string[] }
}

export interface Stop {
  id: string
  name: string
  /** One line that says why this place is on the route. */
  tagline: string
  story: string[]
  detail: Detail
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
