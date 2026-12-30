'use client'

import { Footprints, LocateFixed, MapPin } from 'lucide-react'
import { walkTo } from '@/lib/demo'
import { distance, formatDistance } from '@/lib/geo'
import { isAtStop, startLocating, useLocation } from '@/lib/location'
import { canUndoArrival } from '@/lib/progress'
import { progressActions } from '@/lib/progress-store'
import type { ArrivalMethod, Mode, Quest, Stop, Visit } from '@/lib/types'
import { useWalk } from '@/lib/walker'
import { Button, ButtonLink, TextButton } from './ui'
import { useKeepFocus } from './use-keep-focus'

const arrivalText: Record<ArrivalMethod, string> = {
  gps: 'You were here, confirmed by GPS',
  self: 'You marked this stop as visited',
  simulated: 'Reached in a simulated walk',
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' })

export function ArrivalCard({
  quest,
  stop,
  visit,
  mode,
}: {
  quest: Quest
  stop: Stop
  visit: Visit | undefined
  mode: Mode
}) {
  const section = useKeepFocus<HTMLElement>()
  return (
    <section
      ref={section}
      tabIndex={-1}
      aria-label="Arrival"
      aria-live="polite"
      className="outline-none"
    >
      {visit ? (
        <>
          <div className="bg-land-pale rounded-panel flex flex-wrap items-center gap-x-3 px-4 py-2.5">
            <MapPin aria-hidden="true" className="stamp text-magenta size-7 shrink-0" />
            <p className="flex-1">
              <strong className="block">
                {visit.skipped ? 'Skipped in the simulated walk' : arrivalText[visit.via]}
              </strong>
              <span className="text-sm">{dateFormat.format(new Date(visit.arrivedAt))}</span>
            </p>
            {mode === 'real' && canUndoArrival(visit) && (
              <TextButton
                aria-label={`Undo: I have not been to ${stop.name}`}
                onClick={() => progressActions.undoArrival(stop.id)}
              >
                Undo
              </TextButton>
            )}
          </div>
          {!visit.solvedAt && !visit.skipped && (
            <ButtonLink href="#challenge" className="mt-3 w-full">
              Go to the challenge
            </ButtonLink>
          )}
        </>
      ) : mode === 'demo' ? (
        <SimulatedArrival quest={quest} stop={stop} />
      ) : (
        <RealArrival stop={stop} />
      )}
    </section>
  )
}

function SimulatedArrival({ quest, stop }: { quest: Quest; stop: Stop }) {
  const walk = useWalk()
  if (walk?.toStopId === stop.id) {
    return (
      <p className="flex items-center gap-3 font-semibold">
        <Footprints aria-hidden="true" className="text-magenta size-7 shrink-0" />
        Walking to {stop.name}…
      </p>
    )
  }
  return (
    <>
      <p>You have not simulated this stop yet.</p>
      <Button className="mt-3 w-full" onClick={() => walkTo(quest, stop.id)}>
        <Footprints aria-hidden="true" className="size-5" /> Walk here
      </Button>
    </>
  )
}

/** Beyond this the visitor is not in the area the map covers. */
const FAR_AWAY_M = 15_000
/** Worse than this and a visitor at the stop may still be told they are not there. */
const ROUGH_ACCURACY_M = 100

function RealArrival({ stop }: { stop: Stop }) {
  const location = useLocation()
  const markSelf = (
    <Button
      variant="outline"
      className="w-full"
      onClick={() => progressActions.arrive(stop.id, 'self')}
    >
      I’m here, mark as visited
    </Button>
  )

  if (location.status === 'on') {
    const toStop = distance(location.position, stop.position)
    const metres = stop.viewpoint
      ? Math.min(toStop, distance(location.position, stop.viewpoint))
      : toStop
    if (isAtStop(metres, location.accuracy)) {
      return (
        <>
          <p className="font-semibold">You have arrived at {stop.name}.</p>
          <Button className="mt-3 w-full" onClick={() => progressActions.arrive(stop.id, 'gps')}>
            <MapPin aria-hidden="true" className="size-5" /> Check in
          </Button>
        </>
      )
    }
    return (
      <>
        <p>
          <strong>{formatDistance(metres)} away</strong>{' '}
          {metres > FAR_AWAY_M
            ? 'and outside central Hamburg. You can still read the stories here or simulate the walk.'
            : location.accuracy > ROUGH_ACCURACY_M
              ? `in a straight line, but your position is only accurate to about ${formatDistance(location.accuracy)}. If you are here, mark it yourself.`
              : 'in a straight line. Check-in opens when you are close.'}
        </p>
        <div className="mt-3">{markSelf}</div>
      </>
    )
  }

  const problem = {
    off: null,
    asking: null,
    denied:
      'Your browser is blocking location for this site. You can change that in the site settings, or carry on without it.',
    unavailable: 'Your position could not be found right now. You can carry on without it.',
  }[location.status]

  return (
    <>
      {problem && <p className="mb-3">{problem}</p>}
      <div className="flex flex-col gap-3">
        {location.status !== 'denied' && (
          <Button onClick={startLocating} disabled={location.status === 'asking'}>
            <LocateFixed aria-hidden="true" className="size-5" />
            {location.status === 'asking' ? 'Finding you…' : 'Use my location'}
          </Button>
        )}
        {markSelf}
      </div>
      {!problem && (
        <p className="text-slate mt-2.5 text-center text-sm">
          {location.status === 'asking'
            ? 'This can take a few seconds between tall buildings.'
            : 'GPS is optional. Your location stays on this device.'}
        </p>
      )}
    </>
  )
}
