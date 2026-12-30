'use client'

import clsx from 'clsx'
import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import { Component, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Button } from '@/components/ui'
import { stopLocating } from '@/lib/location'
import { getQuest, getStop } from '@/lib/quests'
import { MapViewContext } from './map-view'

const ChartMap = dynamic(() => import('./chart-map'), { ssr: false })

type Status = 'loading' | 'ready' | 'failed'

/** Catches a failed download of the map code, for example on a weak connection. */
class MapBoundary extends Component<{ onError: () => void; children: ReactNode }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export function MapStage({ children }: { children: ReactNode }) {
  useEffect(() => stopLocating, [])
  const [, section, questId, stopId] = usePathname().split('/')
  const quest = section === 'quests' ? getQuest(questId) : undefined
  const stop = getStop(quest, stopId)

  const [status, setStatus] = useState<Status>('loading')
  const [attempt, setAttempt] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const [places, setPlaces] = useState(false)
  const view = useMemo(() => ({ places, setPlaces }), [places])

  return (
    <div className="flex flex-1 flex-col lg:grid lg:grid-cols-[minmax(24rem,30rem)_1fr]">
      <main
        id="content"
        tabIndex={-1}
        className="border-ink relative z-10 order-2 border-t bg-white outline-none lg:order-1 lg:border-t-0 lg:border-r"
      >
        <MapViewContext value={view}>{children}</MapViewContext>
      </main>
      <section
        aria-label="Map"
        onFocus={(event) => {
          // On phones the page scrolls over the map. Uncover it for keyboard users.
          const covered = window.matchMedia('(max-width: 63.99rem)').matches && window.scrollY > 0
          if (covered && event.target.matches(':focus-visible')) window.scrollTo({ top: 0 })
        }}
        className={clsx(
          'bg-land-pale sticky top-(--top) order-1 [@media(max-height:31rem)]:relative [@media(max-height:31rem)]:top-0 transition-[height] motion-reduce:transition-none lg:order-2 lg:h-[calc(100svh-var(--top))]',
          expanded
            ? 'h-[calc(100svh-var(--top)-var(--spacing-tabs)-5rem)] min-h-[240px]'
            : stop
              ? 'h-[31svh] min-h-[184px]' // leaves room for both ways to arrive
              : 'h-[38svh] min-h-[280px]',
        )}
      >
        {status !== 'failed' && (
          <MapBoundary key={attempt} onError={() => setStatus('failed')}>
            <ChartMap
              quest={quest}
              stop={stop}
              places={places}
              expanded={expanded}
              onToggleExpanded={() => setExpanded((value) => !value)}
              onReady={() => setStatus('ready')}
              onError={() => setStatus('failed')}
            />
          </MapBoundary>
        )}
        {status === 'loading' && (
          <p
            role="status"
            className="bg-land-pale pointer-events-none absolute inset-0 grid place-items-center font-semibold"
          >
            Unrolling the chart…
          </p>
        )}
        {status === 'failed' && (
          <div role="alert" className="absolute inset-0 grid place-items-center p-6 text-center">
            <div className="max-w-sm">
              <p className="text-lg font-bold">The map could not load</p>
              <p className="mt-1">
                Your connection may have dropped, or this browser cannot draw it. Every route and
                story still works from the list.
              </p>
              <Button
                className="mt-4"
                onClick={() => {
                  setStatus('loading')
                  setAttempt((n) => n + 1)
                }}
              >
                Try again
              </Button>
            </div>
          </div>
        )}
        <div aria-hidden="true" className="pointer-events-none">
          <div className="chart-scale-x absolute inset-x-0 top-0 max-lg:hidden" />
          <div className="chart-scale-x absolute inset-x-0 bottom-0 max-lg:hidden" />
          <div className="chart-scale-y absolute inset-y-0 left-0 max-lg:hidden" />
          <div className="chart-scale-y absolute inset-y-0 right-0 max-lg:hidden" />
        </div>
      </section>
    </div>
  )
}
