'use client'

import clsx from 'clsx'
import { Check } from 'lucide-react'
import Link from 'next/link'
import { useRef } from 'react'
import { achievements, earnedAchievements } from '@/lib/achievements'
import { questProgress, stopStatus } from '@/lib/progress'
import { progressActions, useHydrated, useProgress } from '@/lib/progress-store'
import { allStops, questHref, quests, stopHref } from '@/lib/quests'
import { LandfallView } from './art/landfall'
import { ProgressScale } from './progress-scale'
import { SeamarkIcon } from './seamark'
import { Button, ButtonLink } from './ui'
import { useKeepFocus } from './use-keep-focus'

export function Logbook() {
  const hydrated = useHydrated()
  const { mode, visits, all } = useProgress()
  const dialog = useRef<HTMLDialogElement>(null)

  const root = useKeepFocus<HTMLDivElement>()

  const simulated = mode === 'demo'
  const statuses = allStops.map((stop) => stopStatus(visits, stop.id))
  const solved = statuses.filter((status) => status === 'done').length
  const skipped = statuses.filter((status) => status === 'skipped').length
  const empty = Object.keys(visits).length === 0
  const earned = earnedAchievements(visits, quests, mode)
  const hiddenDemo = !simulated && Object.keys(all.demo).length > 0

  return (
    <div ref={root} className={clsx(!hydrated && 'invisible')}>
      <h1 data-focus-home tabIndex={-1} className="outline-none text-4xl lg:text-5xl">
        {simulated ? 'Simulated logbook' : 'Logbook'}
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-pretty">
        {empty
          ? 'Nothing logged yet. Reach a stop and solve its challenge, and it will appear here.'
          : `${solved} of ${allStops.length} stops solved, ${skipped ? `${skipped} skipped, ` : ''}${earned.size} of ${achievements.length} achievements earned.`}
        {simulated && ' These entries come from a simulated walk, not from real visits.'}
      </p>
      {empty && (
        <ButtonLink href="/explore" className="mt-6">
          Find a route
        </ButtonLink>
      )}
      {hiddenDemo && (
        <p className="text-slate mt-3">
          You also have simulated progress.{' '}
          <button
            type="button"
            onClick={() => progressActions.setMode('demo')}
            className="text-ink decoration-magenta min-h-6 underline decoration-2 underline-offset-4"
          >
            Return to the simulation
          </button>
        </p>
      )}

      <h2 className="mt-12 text-2xl lg:text-3xl">Routes</h2>
      <ul className="mt-5 grid gap-x-10 gap-y-8 lg:grid-cols-3">
        {quests.map((quest) => (
          <li key={quest.id} className="border-ink border-t-2 pt-4">
            <h3 className="text-xl">
              <Link
                href={questHref(quest.id)}
                className="hover:text-magenta flex items-center gap-2.5"
              >
                <SeamarkIcon mark={quest.seamark} className="text-magenta size-5 shrink-0" />
                {quest.title}
              </Link>
            </h3>
            <div className="mt-3">
              <ProgressScale quest={quest} visits={visits} />
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
              {quest.stops.map((stop) => {
                const status = stopStatus(visits, stop.id)
                const done = status === 'done'
                const pending = status === 'arrived'
                return (
                  <li key={stop.id}>
                    <Link
                      href={stopHref(quest.id, stop.id) + (pending ? '#challenge' : '')}
                      className="group block"
                    >
                      <LandfallView
                        stopId={stop.id}
                        className={clsx(
                          'h-20 w-full border-2',
                          done
                            ? 'border-ink'
                            : pending
                              ? 'border-magenta'
                              : 'border-rule opacity-45 grayscale',
                        )}
                      />
                      <span
                        className={clsx(
                          'group-hover:text-magenta mt-1 block text-[0.8125rem] leading-tight font-semibold',
                          !done && 'text-slate',
                        )}
                      >
                        {stop.name}
                        {pending ? (
                          <span className="block text-magenta mt-1">
                            {simulated ? 'Simulated' : 'Visited'} · Resume challenge
                          </span>
                        ) : status === 'skipped' ? (
                          ' (skipped)'
                        ) : (
                          <span className="sr-only">{done ? ', solved' : ', not solved'}</span>
                        )}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
            {questProgress(quest, visits).complete && (
              <p className="text-copper mt-3 font-semibold">Route complete</p>
            )}
          </li>
        ))}
      </ul>

      <h2 className="mt-14 text-2xl lg:text-3xl">Achievements</h2>
      <ul className="border-ink mt-5 grid border-t-2 sm:grid-cols-2 sm:gap-x-10">
        {achievements.map(({ id, title, rule, realOnly }) => {
          const has = earned.has(id)
          return (
            <li key={id} className="border-rule flex items-center gap-4 border-b py-4">
              <span
                aria-hidden="true"
                className={clsx(
                  'grid size-11 shrink-0 place-items-center border-2',
                  has ? 'stamp border-magenta bg-magenta text-white' : 'border-rule border-dashed',
                )}
              >
                {has && <Check className="size-6" strokeWidth={3} />}
              </span>
              <span>
                <span className={clsx('block font-bold', !has && 'text-slate')}>
                  {title}
                  <span className="sr-only">{has ? ', earned' : ', not earned'}</span>
                </span>
                <span className="text-slate block text-sm">
                  {rule}
                  {realOnly && ' Real walks only.'}
                </span>
              </span>
            </li>
          )
        })}
      </ul>

      {!empty && (
        <div className="mt-12">
          <Button variant="outline" onClick={() => dialog.current?.showModal()}>
            {simulated ? 'Clear simulated progress' : 'Clear my progress'}
          </Button>
        </div>
      )}

      <dialog
        key={mode}
        ref={dialog}
        aria-labelledby="reset-title"
        className="border-ink backdrop:bg-ink/60 m-auto max-w-md border-2 bg-white p-6"
      >
        <h2 id="reset-title" className="text-xl">
          {simulated ? 'Clear simulated progress?' : 'Clear your progress?'}
        </h2>
        <p className="mt-2">
          This removes every stop and achievement from {simulated ? 'the simulated' : 'your'}{' '}
          logbook on this device. It cannot be undone.
          {simulated && ' Real visits are not affected.'}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => dialog.current?.close()}>
            Keep it
          </Button>
          <Button
            onClick={() => {
              dialog.current?.close()
              if (simulated) progressActions.resetDemo()
              else progressActions.resetReal()
            }}
          >
            Clear progress
          </Button>
        </div>
      </dialog>
    </div>
  )
}
