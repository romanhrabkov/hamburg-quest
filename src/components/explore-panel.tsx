'use client'

import clsx from 'clsx'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { formatDistance } from '@/lib/geo'
import { questProgress } from '@/lib/progress'
import { useProgress } from '@/lib/progress-store'
import {
  allStops,
  formatMinutes,
  questHref,
  quests,
  routeLength,
  routeMinutes,
  stopHref,
} from '@/lib/quests'
import type { Quest, Visits } from '@/lib/types'
import { LandfallView } from './art/landfall'
import { useMapView } from './map/map-view'
import { ProgressScale } from './progress-scale'
import { SeamarkIcon } from './seamark'
import { StopStatusLabel } from './stop-status'

export function ExplorePanel() {
  const { visits } = useProgress()
  const { places, setPlaces } = useMapView()
  return (
    <div className="px-5 pt-5 pb-8 lg:px-7 lg:pt-8">
      <h1 className="text-3xl">Explore Hamburg</h1>
      <p className="text-slate mt-2">
        {places
          ? 'Pick any place to read its story. You can solve its challenge on its own.'
          : 'Pick a walk to see its six stops.'}
      </p>
      <div role="group" aria-label="Show on the map" className="mt-2 flex gap-6">
        {[false, true].map((value) => (
          <button
            key={String(value)}
            type="button"
            aria-pressed={places === value}
            onClick={() => setPlaces(value)}
            className={clsx(
              'min-h-11 border-b-3 font-semibold transition-colors duration-(--motion-state)',
              places === value
                ? 'border-magenta text-ink'
                : 'text-slate hover:text-ink border-transparent',
            )}
          >
            {value ? `All ${allStops.length} places` : 'Walks'}
          </button>
        ))}
      </div>
      {places ? <Places visits={visits} /> : <Routes visits={visits} />}
    </div>
  )
}

function Routes({ visits }: { visits: Visits }) {
  return (
    <ul className="border-rule divide-rule divide-y border-y">
      {quests.map((quest) => (
        <li key={quest.id}>
          <Link
            href={questHref(quest.id)}
            className="group hover:bg-mist active:bg-mist -mx-2 flex items-center gap-3 px-2 py-3.5 sm:gap-4 transition-colors duration-(--motion-state)"
          >
            <LandfallView
              stopId={quest.stops[0]!.id}
              className="rounded-control h-18 w-20 shrink-0 sm:w-22"
            />
            <span className="min-w-0 flex-1">
              <RouteName quest={quest} />
              <span className="text-slate mt-0.5 block text-sm">
                {formatDistance(routeLength(quest))} · {formatMinutes(routeMinutes(quest))}
              </span>
              {questProgress(quest, visits).started && (
                <span className="mt-1.5 block">
                  <ProgressScale quest={quest} visits={visits} />
                </span>
              )}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="text-magenta size-5 shrink-0 transition-transform duration-(--motion-state) motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </li>
      ))}
    </ul>
  )
}

function RouteName({ quest }: { quest: Quest }) {
  return (
    <h2 className="flex items-center gap-2 text-[clamp(1rem,4.6vw,1.125rem)]">
      <SeamarkIcon mark={quest.seamark} className="text-magenta size-4 shrink-0" />
      {quest.title}
    </h2>
  )
}

function Places({ visits }: { visits: Visits }) {
  return quests.map((quest) => (
    <section key={quest.id} className="mt-5">
      <RouteName quest={quest} />
      <ul className="border-rule divide-rule mt-1.5 divide-y border-y">
        {quest.stops.map((stop, i) => (
          <li key={stop.id}>
            <Link
              href={stopHref(quest.id, stop.id)}
              className="hover:bg-mist active:bg-mist -mx-2 flex min-h-12 items-center gap-3 px-2 py-2 transition-colors duration-(--motion-state)"
            >
              <span className="text-slate w-4 text-right tabular-nums">{i + 1}</span>
              <span className="min-w-0 flex-1 font-semibold">{stop.name}</span>
              <StopStatusLabel visits={visits} stopId={stop.id} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  ))
}
