'use client'

import { ArrowLeft, Check } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { skipToLastStop, walkTo } from '@/lib/demo'
import { formatDistance } from '@/lib/geo'
import { questProgress, solvedFirstTry, stopStatus } from '@/lib/progress'
import { useProgress } from '@/lib/progress-store'
import { formatMinutes, getQuest, routeMinutes, stopHref } from '@/lib/quests'
import type { Quest, Visits } from '@/lib/types'
import { LandfallView } from './art/landfall'
import { ProgressScale } from './progress-scale'
import { QuestFacts } from './quest-facts'
import { SeamarkIcon } from './seamark'
import { FinalRiddle, StorylineIntro } from './storyline'
import { Button, ButtonLink } from './ui'

export function QuestPanel({ questId }: { questId: string }) {
  const quest = getQuest(questId)!
  const { mode, visits } = useProgress()
  const progress = questProgress(quest, visits)

  return (
    <article>
      <div className="px-5 pt-3 pb-7 lg:px-7">
        <Link
          href="/explore"
          className="hover:text-magenta -ml-1 inline-flex min-h-11 items-center gap-1.5 pr-2 font-semibold"
        >
          <ArrowLeft aria-hidden="true" className="size-4" /> All routes
        </Link>
        <h1 className="mt-1 flex items-center gap-3 text-3xl">
          <SeamarkIcon mark={quest.seamark} className="text-magenta size-7 shrink-0" />
          {quest.title}
        </h1>
        <p className="text-slate mt-1.5">{quest.theme}</p>

        {progress.complete ? (
          <Completion quest={quest} visits={visits} simulated={mode === 'demo'} />
        ) : (
          <>
            <p className="story mt-5">{quest.intro}</p>
            <div className="mt-5">
              <QuestFacts quest={quest} />
            </div>
            <StorylineIntro quest={quest} visits={visits} />
            {progress.started && (
              <div className="mt-5">
                <ProgressScale quest={quest} visits={visits} />
              </div>
            )}
            <StartActions
              quest={quest}
              nextStopId={progress.nextStopId!}
              started={progress.started}
            />
          </>
        )}
      </div>

      {!progress.started && <BeforeYouGo quest={quest} />}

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
                <LandfallView stopId={stop.id} className="border-ink h-16 w-20 shrink-0 border-2" />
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
                  <span className="text-magenta shrink-0 text-sm font-semibold">Here now</span>
                )}
              </Link>
              {leg && (
                <p className="text-slate border-magenta ml-[3.6rem] border-l-4 border-dotted py-1 pl-[3.1rem] text-sm lg:ml-[4.1rem]">
                  {formatDistance(leg.metres)} on foot
                </p>
              )}
            </li>
          )
        })}
      </ol>

      {progress.started && <BeforeYouGo quest={quest} />}
    </article>
  )
}

function BeforeYouGo({ quest }: { quest: Quest }) {
  const stairs = quest.legs.reduce((sum, leg) => sum + leg.stairs, 0)
  return (
    <div className="border-ink bg-mist border-t-2 px-5 py-6 text-sm lg:px-7">
      <h2 className="text-base">Before you go</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>Allow about {formatMinutes(routeMinutes(quest))}, and more if you like breaks.</li>
        <li>Charge your phone. The map and GPS use battery.</li>
        <li>Take water and comfortable shoes.</li>
      </ul>
      <p className="mt-3">
        Distances follow footpaths in OpenStreetMap. The mapped path includes{' '}
        {stairs === 0
          ? 'no steps'
          : stairs === 1
            ? 'one flight of steps'
            : `${stairs} flights of steps`}
        . Nobody has walked or checked this route for the app, so it may not be step-free, lit or
        open at all times. Follow signs and closures on the ground.
      </p>
    </div>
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
      <div className="mt-6 flex flex-col gap-3">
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
    <div className="mt-6 flex flex-col gap-3">
      <ButtonLink href={stopHref(quest.id, next.id)}>
        {started ? `Continue at ${next.name}` : `Start at ${next.name}`}
      </ButtonLink>
      <Button
        variant="outline"
        onClick={() => {
          walkTo(quest, quest.stops[0]!.id)
          router.push(stopHref(quest.id, quest.stops[0]!.id))
        }}
      >
        Not in Hamburg? Simulate the walk
      </Button>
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
  const { riddles } = useProgress()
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
      <FinalRiddle quest={quest} visits={visits} solved={riddles.includes(quest.id)} />
      <div className="mt-4 flex flex-col gap-3">
        <ButtonLink href="/logbook">Open your logbook</ButtonLink>
        <ButtonLink href="/explore" variant="outline">
          Choose another route
        </ButtonLink>
      </div>
    </div>
  )
}
