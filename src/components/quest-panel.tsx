'use client'

import { ArrowLeft, Check } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { skipToLastStop, walkTo } from '@/lib/demo'
import { formatDistance } from '@/lib/geo'
import { questProgress, resumeStopId, solvedFirstTry, stopStatus } from '@/lib/progress'
import { useProgress } from '@/lib/progress-store'
import { getQuest, stopHref } from '@/lib/quests'
import type { Quest, Visits } from '@/lib/types'
import { LandfallView } from './art/landfall'
import { ProgressScale } from './progress-scale'
import { QuestFacts } from './quest-facts'
import { SimulateButton } from './simulate-button'
import { routeColours, SeamarkIcon } from './seamark'
import { Button, ButtonLink } from './ui'

export function QuestPanel({ questId }: { questId: string }) {
  const quest = getQuest(questId)!
  const { mode, visits } = useProgress()
  const progress = questProgress(quest, visits)
  const hasStairs = quest.legs.some((leg) => leg.stairs > 0)

  return (
    <article>
      <div className="px-5 pt-1 sm:pt-3 pb-7 lg:px-7">
        <Link
          href="/explore"
          className="hover:text-magenta -ml-1 inline-flex min-h-11 items-center gap-1.5 pr-2 font-semibold"
        >
          <ArrowLeft aria-hidden="true" className="size-4" /> All routes
        </Link>
        <h1 className="mt-1 flex items-center gap-3 text-2xl sm:text-3xl">
          <SeamarkIcon mark={quest.seamark} className="size-7 shrink-0" />
          {quest.title}
        </h1>
        <p className="text-slate mt-1.5 max-sm:text-sm [@media(max-height:42rem)]:hidden">
          {quest.theme}
        </p>

        {progress.complete ? (
          <Completion quest={quest} visits={visits} simulated={mode === 'demo'} />
        ) : (
          <>
            <div className="mt-3 sm:mt-5">
              <QuestFacts quest={quest} />
            </div>
            {progress.started && (
              <div className="mt-5">
                <ProgressScale quest={quest} visits={visits} />
              </div>
            )}
            <StartActions
              quest={quest}
              nextStopId={resumeStopId(quest, visits)!}
              started={progress.started}
            />
            <p className="story mt-5">{quest.intro}</p>
          </>
        )}
      </div>

      <h2 className="border-ink border-t-2 px-5 pt-5 pb-3 text-xl lg:px-7">Stops</h2>
      <ol>
        {quest.stops.map((stop, i) => {
          const status = stopStatus(visits, stop.id)
          const leg = quest.legs.find((l) => l.from === stop.id)
          return (
            <li key={stop.id}>
              <Link
                href={stopHref(quest.id, stop.id)}
                className="border-rule hover:bg-mist group flex items-center gap-4 border-t px-5 py-3 lg:px-7"
              >
                <LandfallView
                  stopId={stop.id}
                  className="rounded-control border-ink h-16 w-20 shrink-0 border-2"
                />
                <span className="min-w-0 flex-1">
                  <span className="group-hover:text-magenta block font-bold">
                    {i + 1}. {stop.name}
                  </span>
                  <span className="text-slate block text-sm">{stop.tagline}</span>
                </span>
                {status === 'done' && (
                  <span className="bg-ink grid size-7 shrink-0 place-items-center text-white">
                    <Check aria-hidden="true" className="size-4" strokeWidth={3} />
                    <span className="sr-only">Solved</span>
                  </span>
                )}
                {status === 'skipped' && (
                  <span className="text-slate shrink-0 text-sm font-semibold">Skipped</span>
                )}
                {status === 'arrived' && (
                  <span className="text-magenta shrink-0 text-sm font-semibold">
                    Challenge open
                  </span>
                )}
              </Link>
              {leg && (
                <p
                  style={{ borderColor: routeColours[quest.seamark].line }}
                  className="text-slate ml-[3.6rem] border-l-4 border-dotted py-1 pl-[3.1rem] text-sm lg:ml-[4.1rem]"
                >
                  {formatDistance(leg.metres)} on foot
                </p>
              )}
            </li>
          )
        })}
      </ol>

      <div className="border-ink bg-mist mt-4 border-t-2 px-5 py-6 text-sm lg:px-7">
        <h2 className="text-base">Before you go</h2>
        <p className="mt-2">
          <strong>Accessibility</strong> —{' '}
          {hasStairs
            ? 'The map shows stairs on this route. They may be difficult to navigate with a wheelchair or stroller.'
            : 'We can’t confirm that this route is step-free.'}
        </p>
        <p className="mt-2">
          This route follows paths from OpenStreetMap. We haven’t checked it in person. Some paths
          may be unlit or closed. Follow local signs.
        </p>
      </div>
    </article>
  )
}

function StartActions({
  quest,
  nextStopId,
  started,
}: {
  quest: Quest
  nextStopId: string
  started: boolean
}) {
  const router = useRouter()
  const { mode, visits } = useProgress()
  const next = quest.stops.find((stop) => stop.id === nextStopId)!
  const last = quest.stops.at(-1)!

  const simulate = () => {
    if (!visits[next.id] || mode !== 'demo') walkTo(quest, next.id)
    router.push(stopHref(quest.id, next.id))
  }

  if (mode === 'demo') {
    return (
      <div className="mt-3 sm:mt-6 flex flex-col gap-3">
        <Button onClick={simulate}>
          {started ? `Continue at ${next.name}` : 'Start simulated walk'}
        </Button>
        {next.id !== last.id && (
          <Button
            variant="outline"
            onClick={() => {
              skipToLastStop(quest)
              walkTo(quest, last.id)
              router.push(stopHref(quest.id, last.id))
            }}
          >
            Skip to the last stop
          </Button>
        )}
      </div>
    )
  }

  return (
    <div className="mt-3 sm:mt-6 flex flex-col gap-3">
      <ButtonLink href={stopHref(quest.id, next.id)}>
        {started ? `Continue at ${next.name}` : `Start at ${next.name}`}
      </ButtonLink>
      <SimulateButton quest={quest} />
    </div>
  )
}

function Completion({
  quest,
  visits,
  simulated,
}: {
  quest: Quest
  visits: Visits
  simulated: boolean
}) {
  const firstTry = quest.stops.filter((stop) => solvedFirstTry(visits[stop.id])).length
  const skipped = quest.stops.filter((stop) => visits[stop.id]?.skipped).length
  return (
    <div className="mt-5">
      <div className="border-ink bg-land rise border-2 p-5">
        <p className="text-xl font-extrabold [font-stretch:118%]">
          {simulated ? 'Simulated route complete' : 'Route complete'}
        </p>
        <p className="mt-1.5">
          {skipped === 0
            ? `All ${quest.stops.length} stops solved, ${firstTry} of them on the first try.`
            : `${quest.stops.length - skipped} solved and ${skipped} skipped.`}
          {simulated && ' This was a simulation, so it does not count as a real visit.'}
        </p>
        <div className="mt-4">
          <ProgressScale quest={quest} visits={visits} />
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-3">
        {simulated && <SimulateButton quest={quest} />}
        <ButtonLink href="/logbook">Open your logbook</ButtonLink>
        <ButtonLink href="/explore" variant="outline">
          Choose another route
        </ButtonLink>
      </div>
    </div>
  )
}
