'use client'

import clsx from 'clsx'
import { Check, CircleDot, SkipForward } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { achievements, earnedAchievements } from '@/lib/achievements'
import { questProgress, stopStatus } from '@/lib/progress'
import { justSolved, progressActions, useHydrated, useProgress } from '@/lib/progress-store'
import { allStops, questHref, quests, stopHref } from '@/lib/quests'
import { LandfallView } from './art/landfall'
import { ProgressScale } from './progress-scale'
import { SeamarkIcon } from './seamark'
import { Button, ButtonLink, ConfirmDialog, TextButton } from './ui'
import { useKeepFocus } from './use-keep-focus'

export function Logbook() {
  const hydrated = useHydrated()
  const { mode, visits, all } = useProgress()
  const dialog = useRef<HTMLDialogElement>(null)

  const root = useKeepFocus<HTMLDivElement>()
  // Colour in what was solved since the last look, once.
  const [fresh] = useState(() => new Set(justSolved))
  useEffect(() => () => justSolved.clear(), [])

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
          ? 'Nothing logged yet. Reach a stop and solve its challenge, and its picture gains its colours here.'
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
          <TextButton onClick={() => progressActions.setMode('demo')}>
            Return to the simulation
          </TextButton>
        </p>
      )}

      <h2 className="mt-12 text-2xl lg:text-3xl">Routes</h2>
      <ul className="mt-5 grid gap-x-10 gap-y-8 lg:grid-cols-3">
        {quests.map((quest) => (
          <li key={quest.id}>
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
            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
              {quest.stops.map((stop) => {
                const status = stopStatus(visits, stop.id)
                const done = status === 'done'
                const pending = status === 'arrived'
                const StatusIcon = done ? Check : pending ? CircleDot : SkipForward
                return (
                  <li key={stop.id}>
                    <Link
                      href={stopHref(quest.id, stop.id) + (pending ? '#challenge' : '')}
                      className="group block"
                    >
                      <span className="relative block">
                        <LandfallView
                          stopId={stop.id}
                          className={clsx(
                            'rounded-control h-22 w-full',
                            pending && 'ring-magenta ring-2',
                            !done && !pending && 'opacity-45 grayscale',
                            done && fresh.has(`${mode}:${stop.id}`) && 'colour-in',
                          )}
                        />
                        {status !== 'open' && (
                          <span
                            aria-hidden="true"
                            className={clsx(
                              'rounded-small absolute right-1.5 bottom-1.5 grid size-6 place-items-center',
                              done && 'bg-copper text-white',
                              pending && 'bg-magenta text-white',
                              status === 'skipped' && 'hatch text-ink',
                            )}
                          >
                            <StatusIcon className="size-4" strokeWidth={2.75} />
                          </span>
                        )}
                      </span>
                      <span
                        className={clsx(
                          'group-hover:text-magenta mt-1.5 block text-[0.8125rem] leading-tight hyphens-auto font-semibold transition-colors duration-(--motion-state)',
                          !done && 'text-slate',
                        )}
                      >
                        <span lang="de">{stop.name}</span>
                        {pending ? (
                          <span className="text-magenta mt-1 block">
                            {simulated ? 'Simulated' : 'Visited'} · Resume challenge
                          </span>
                        ) : status === 'skipped' ? (
                          <span className="mt-0.5 block font-normal">Skipped</span>
                        ) : (
                          <span className="sr-only">{done ? ', solved' : ', not visited'}</span>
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
      <ul className="border-rule mt-5 grid border-t sm:grid-cols-2 sm:gap-x-10">
        {achievements.map(({ id, title, rule, realOnly }) => {
          const has = earned.has(id)
          return (
            <li key={id} className="border-rule flex items-center gap-4 border-b py-4">
              <span
                aria-hidden="true"
                className={clsx(
                  'rounded-control grid size-11 shrink-0 place-items-center border',
                  has ? 'border-magenta bg-magenta text-white' : 'border-edge border-dashed',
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

      <ConfirmDialog
        key={mode}
        ref={dialog}
        titleId="reset-title"
        title={simulated ? 'Clear simulated progress?' : 'Clear your progress?'}
        keep="Keep it"
        confirm="Clear progress"
        onConfirm={() => (simulated ? progressActions.resetDemo() : progressActions.resetReal())}
      >
        This removes every stop and achievement from {simulated ? 'the simulated' : 'your'} logbook
        on this device. It cannot be undone.
        {simulated && ' Real visits are not affected.'}
      </ConfirmDialog>
    </div>
  )
}
