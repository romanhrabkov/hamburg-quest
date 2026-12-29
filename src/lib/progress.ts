import type { ArrivalMethod, Mode, Quest, Visit, Visits } from './types'

/**
 * Everything the app remembers. Real and simulated visits live in separate
 * records, so a demo can never be mistaken for a walk. No positions are stored.
 */
export interface ProgressState {
  version: 1
  mode: Mode
  visits: Record<Mode, Visits>
}

export const emptyProgress: ProgressState = {
  version: 1,
  mode: 'real',
  visits: { real: {}, demo: {} },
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
  if (!visit || visit.solvedAt) return visits
  const next: Visit = correct
    ? { ...visit, solvedAt: now.toISOString() }
    : { ...visit, wrongAnswers: visit.wrongAnswers + 1 }
  return { ...visits, [stopId]: next }
}

/** Simulated walks only: close a stop without playing it. */
export function recordSkip(visits: Visits, stopId: string, now = new Date()): Visits {
  if (visits[stopId]?.solvedAt) return visits
  const arrived = recordArrival(visits, stopId, 'simulated', now)
  const solved = recordAnswer(arrived, stopId, true, now)
  return { ...solved, [stopId]: { ...solved[stopId]!, skipped: true } }
}

/** Solved by answering, without a wrong try. */
export const solvedFirstTry = (visit: Visit | undefined): boolean =>
  Boolean(visit?.solvedAt && !visit.skipped && visit.wrongAnswers === 0)

export type StopStatus = 'open' | 'arrived' | 'done'

export function stopStatus(visits: Visits, stopId: string): StopStatus {
  const visit = visits[stopId]
  if (!visit) return 'open'
  return visit.solvedAt ? 'done' : 'arrived'
}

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
  return {
    done,
    total: quest.stops.length,
    started: statuses.some((status) => status !== 'open'),
    complete: done === quest.stops.length,
    nextStopId: quest.stops[statuses.findIndex((status) => status !== 'done')]?.id,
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
    visits[stopId] = {
      via,
      arrivedAt: raw.arrivedAt,
      wrongAnswers: typeof raw.wrongAnswers === 'number' ? raw.wrongAnswers : 0,
      ...(isDate(raw.solvedAt) && { solvedAt: raw.solvedAt }),
      ...(raw.skipped === true && { skipped: true }),
    }
  }
  return visits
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
    }
  } catch {
    return emptyProgress
  }
}
