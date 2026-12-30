import type { ArrivalMethod, Mode, Quest, Visit, Visits } from './types'

/**
 * Everything the app remembers. Real and simulated visits live in separate
 * records, so a demo can never be mistaken for a walk. No positions are stored.
 */
export interface ProgressState {
  version: 1
  /** Invalidates walks still running in other tabs after a reset or exit. */
  demoGeneration: number
  mode: Mode
  visits: Record<Mode, Visits>
}

export const emptyProgress: ProgressState = {
  version: 1,
  demoGeneration: 0,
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
  key?: string,
): Visits {
  const visit = visits[stopId]
  if (!visit || visit.solvedAt || visit.skipped) return visits
  if (!correct && key && visit.tried?.includes(key)) return visits
  const next: Visit = correct
    ? { ...visit, solvedAt: now.toISOString() }
    : {
        ...visit,
        wrongAnswers: visit.wrongAnswers + 1,
        ...(key && { tried: [...(visit.tried ?? []), key] }),
      }
  return { ...visits, [stopId]: next }
}

/** Take back a visit marked by hand. Anything solved, or confirmed another way, stays. */
export function undoArrival(visits: Visits, stopId: string): Visits {
  if (!canUndoArrival(visits[stopId])) return visits
  const rest = { ...visits }
  delete rest[stopId]
  return rest
}

export const canUndoArrival = (visit: Visit | undefined): boolean =>
  visit?.via === 'self' && !visit.solvedAt && visit.wrongAnswers === 0

/** Simulated walks only: close a stop without playing it. */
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

const lastActive = (visit: Visit | undefined): number =>
  visit ? Math.max(Date.parse(visit.arrivedAt), visit.solvedAt ? Date.parse(visit.solvedAt) : 0) : 0

const latest = <T>(items: T[], time: (item: T) => number): T | undefined =>
  items.reduce<T | undefined>(
    (best, item) => (best === undefined || time(item) > time(best) ? item : best),
    undefined,
  )

/** The first unresolved stop after the given one, going round to the start if needed. */
export function nextUnresolved(
  quest: Quest,
  visits: Visits,
  afterStopId: string,
): string | undefined {
  const from = quest.stops.findIndex((stop) => stop.id === afterStopId) + 1
  return [...quest.stops.slice(from), ...quest.stops.slice(0, from)].find((stop) => {
    const status = stopStatus(visits, stop.id)
    return stop.id !== afterStopId && (status === 'open' || status === 'arrived')
  })?.id
}

/** Where to pick a route up: its latest open challenge, else the stop after the latest one. */
export function resumeStopId(quest: Quest, visits: Visits): string | undefined {
  const time = (stop: { id: string }) => lastActive(visits[stop.id])
  const open = quest.stops.filter((stop) => stopStatus(visits, stop.id) === 'arrived')
  if (open.length > 0) return latest(open, time)!.id
  const visited = quest.stops.filter((stop) => visits[stop.id])
  if (visited.length === 0) return quest.stops[0]?.id
  return nextUnresolved(quest, visits, latest(visited, time)!.id)
}

/** The most recent open challenge on any route, else the most recently walked unfinished route. */
export function resumePoint(
  quests: Quest[],
  visits: Visits,
): { quest: Quest; stopId: string; open: boolean } | undefined {
  const unfinished = quests.filter((quest) => {
    const { started, complete } = questProgress(quest, visits)
    return started && !complete
  })
  const latestOf = (quest: Quest, status?: StopStatus) =>
    Math.max(
      0,
      ...quest.stops
        .filter((stop) => !status || stopStatus(visits, stop.id) === status)
        .map((stop) => lastActive(visits[stop.id])),
    )
  const waiting = unfinished.filter((quest) => latestOf(quest, 'arrived') > 0)
  const quest =
    latest(waiting, (q) => latestOf(q, 'arrived')) ?? latest(unfinished, (q) => latestOf(q))
  const stopId = quest && resumeStopId(quest, visits)
  return quest && stopId ? { quest, stopId, open: Boolean(visits[stopId]) } : undefined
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
    const skipped = mode === 'demo' && raw.skipped === true
    visits[stopId] = {
      via,
      ...(Array.isArray(raw.tried) && {
        tried: raw.tried.filter((key): key is string => typeof key === 'string'),
      }),
      arrivedAt: raw.arrivedAt,
      wrongAnswers: typeof raw.wrongAnswers === 'number' ? raw.wrongAnswers : 0,
      ...(!skipped && isDate(raw.solvedAt) && { solvedAt: raw.solvedAt }),
      ...(skipped && { skipped: true }),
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
      demoGeneration:
        typeof data.demoGeneration === 'number' && Number.isSafeInteger(data.demoGeneration)
          ? data.demoGeneration
          : 0,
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
