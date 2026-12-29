import type { ArrivalMethod, Mode, Quest, Visit, Visits } from './types'

/**
 * Everything the app remembers. Real and simulated visits live in separate
 * records, so a demo can never be mistaken for a walk. No positions are stored.
 */
export interface ProgressState {
  version: 1
  mode: Mode
  visits: Record<Mode, Visits>
  /** Ids of the quests whose final riddle is solved. */
  riddles: Record<Mode, string[]>
}

export const emptyProgress: ProgressState = {
  version: 1,
  mode: 'real',
  visits: { real: {}, demo: {} },
  riddles: { real: [], demo: [] },
}

export function recordArrival(
  visits: Visits,
  stopId: string,
  via: ArrivalMethod,
  now = new Date(),
): Visits {
  if (visits[stopId]) return visits
  return { ...visits, [stopId]: { via, arrivedAt: now.toISOString(), wrongAnswers: 0 } }
}

export function recordAnswer(
  visits: Visits,
  stopId: string,
  correct: boolean,
  now = new Date(),
): Visits {
  const visit = visits[stopId]
  if (!visit || visit.solvedAt || visit.skipped) return visits
  const next: Visit = correct
    ? { ...visit, solvedAt: now.toISOString() }
    : { ...visit, wrongAnswers: visit.wrongAnswers + 1 }
  return { ...visits, [stopId]: next }
}

/** Close a stop without answering. A stop nobody has reached counts as simulated. */
export function recordSkip(visits: Visits, stopId: string, now = new Date()): Visits {
  if (visits[stopId]?.solvedAt || visits[stopId]?.skipped) return visits
  const arrived = recordArrival(visits, stopId, 'simulated', now)
  return { ...arrived, [stopId]: { ...arrived[stopId]!, skipped: true } }
}

/** Solved by answering, without a wrong try. */
export const solvedFirstTry = (visit: Visit | undefined): boolean =>
  Boolean(visit?.solvedAt && !visit.skipped && visit.wrongAnswers === 0)

export type StopStatus = 'open' | 'arrived' | 'done' | 'skipped'

export function stopStatus(visits: Visits, stopId: string): StopStatus {
  const visit = visits[stopId]
  if (!visit) return 'open'
  if (visit.skipped) return 'skipped'
  return visit.solvedAt ? 'done' : 'arrived'
}

/**
 * A solved stop gives its diary page. So does one skipped on a real walk, because
 * a closed gate must not end the route. Skipping ahead in a simulation gives none.
 */
export const hasPage = (visit: Visit | undefined): boolean =>
  Boolean(visit?.solvedAt || (visit?.skipped && visit.via !== 'simulated'))

export const pagesFound = (quest: Quest, visits: Visits): number =>
  quest.stops.filter((stop) => hasPage(visits[stop.id])).length

export interface QuestProgress {
  done: number
  total: number
  started: boolean
  complete: boolean
  /** The stop to continue with: the first one that is not done. */
  nextStopId: string | undefined
}

export function questProgress(quest: Quest, visits: Visits): QuestProgress {
  const statuses = quest.stops.map((stop) => stopStatus(visits, stop.id))
  const done = statuses.filter((status) => status === 'done').length
  const next = statuses.findIndex((status) => status === 'open' || status === 'arrived')
  return {
    done,
    total: quest.stops.length,
    started: statuses.some((status) => status !== 'open'),
    complete: next === -1,
    nextStopId: quest.stops[next]?.id,
  }
}

const methods: ArrivalMethod[] = ['gps', 'self', 'simulated']
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
const isDate = (value: unknown): value is string =>
  typeof value === 'string' && !Number.isNaN(Date.parse(value))

function parseVisits(value: unknown, mode: Mode, knownStops: ReadonlySet<string>): Visits {
  if (!isRecord(value)) return {}
  const visits: Visits = {}
  for (const [stopId, raw] of Object.entries(value)) {
    if (!knownStops.has(stopId) || !isRecord(raw) || !isDate(raw.arrivedAt)) continue
    const via = methods.find((method) => method === raw.via)
    if (!via || (via === 'simulated') !== (mode === 'demo')) continue
    // Older versions also stored a solved timestamp for skipped stops.
    const skipped = raw.skipped === true
    visits[stopId] = {
      via,
      arrivedAt: raw.arrivedAt,
      wrongAnswers: typeof raw.wrongAnswers === 'number' ? raw.wrongAnswers : 0,
      ...(!skipped && isDate(raw.solvedAt) && { solvedAt: raw.solvedAt }),
      ...(skipped && { skipped: true }),
    }
  }
  return visits
}

// Older versions had no final riddles.
function parseRiddles(value: unknown, mode: Mode): string[] {
  const ids: unknown = isRecord(value) ? value[mode] : []
  return Array.isArray(ids) ? ids.filter((id) => typeof id === 'string') : []
}

/** Read saved progress, dropping anything malformed instead of failing. */
export function parseProgress(json: string | null, knownStops: ReadonlySet<string>): ProgressState {
  if (!json) return emptyProgress
  try {
    const data: unknown = JSON.parse(json)
    if (!isRecord(data) || data.version !== 1 || !isRecord(data.visits)) return emptyProgress
    return {
      version: 1,
      mode: data.mode === 'demo' ? 'demo' : 'real',
      visits: {
        real: parseVisits(data.visits.real, 'real', knownStops),
        demo: parseVisits(data.visits.demo, 'demo', knownStops),
      },
      riddles: {
        real: parseRiddles(data.riddles, 'real'),
        demo: parseRiddles(data.riddles, 'demo'),
      },
    }
  } catch {
    return emptyProgress
  }
}
