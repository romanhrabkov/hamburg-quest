'use client'

import clsx from 'clsx'
import { ArrowLeft, ArrowRight, ExternalLink, Footprints } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { walkTo } from '@/lib/demo'
import { pagesFound, questProgress } from '@/lib/progress'
import { progressActions, useProgress } from '@/lib/progress-store'
import { getQuest, getStop, questHref, stopHref } from '@/lib/quests'
import { ArrivalCard } from './arrival-card'
import { LandfallView } from './art/landfall'
import { ChallengeCard } from './challenge-card'
import { DetailCard } from './detail-card'
import { SeamarkIcon } from './seamark'
import { DiaryPage } from './storyline'
import { Button, ButtonLink, TextLink } from './ui'

export function StopPanel({ questId, stopId }: { questId: string; stopId: string }) {
  const quest = getQuest(questId)!
  const stop = getStop(quest, stopId)!
  const router = useRouter()
  const { mode, visits } = useProgress()
  const visit = visits[stop.id]

  const index = quest.stops.indexOf(stop)
  const previous = quest.stops[index - 1]
  const next = quest.stops[index + 1]
  const progress = questProgress(quest, visits)
  // After the last stop, send people back to anything they skipped.
  const suggested = next ?? quest.stops.find((s) => s.id === progress.nextStopId)

  // The next stop is a riddle too, so its name stays hidden until someone gets there.
  const nameOf = (s: typeof stop) => (s === next && !visits[s.id] ? 'the next stop' : s.name)

  return (
    <article>
      <div className="px-5 pt-2 lg:px-7 lg:pt-3 lg:pb-3">
        <Link
          href={questHref(quest.id)}
          className="hover:text-magenta -ml-1 inline-flex min-h-11 items-center gap-1.5 pr-2 font-semibold"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          <SeamarkIcon mark={quest.seamark} className="text-magenta size-4" />
          {quest.title}
        </Link>
      </div>

      <div className="flex flex-col-reverse lg:flex-col">
        <LandfallView
          stopId={stop.id}
          className="border-ink block h-48 w-full border-y-2 lg:h-64"
        />
        <div className="px-5 pb-6 lg:px-7 lg:pt-6">
          <p className="text-slate font-semibold">
            Stop {index + 1} of {quest.stops.length} in “{quest.storyline.title}”
          </p>
          <h1 className="mt-1 text-3xl">{stop.name}</h1>
          <p className="mt-1.5 text-lg">{stop.tagline}</p>

          <div className="mt-6">
            <ArrivalCard quest={quest} stop={stop} visit={visit} mode={mode} />
          </div>
        </div>
      </div>

      <DetailCard detail={stop.detail} arrived={Boolean(visit)} simulated={mode === 'demo'} />

      <ChallengeCard
        challenge={stop.challenge}
        visit={visit}
        onAnswer={(correct) => progressActions.answer(stop.id, correct)}
      />

      {visit?.solvedAt && <DiaryPage quest={quest} stop={stop} visits={visits} />}

      {(visit?.solvedAt || visit?.skipped) && (
        <div className="rise flex flex-col gap-3 px-5 pt-6 lg:px-7">
          {progress.complete ? (
            <ButtonLink href={questHref(quest.id)}>
              {pagesFound(quest, visits) === quest.stops.length
                ? 'Solve the final riddle'
                : 'See your finished route'}
            </ButtonLink>
          ) : (
            suggested &&
            (mode === 'demo' ? (
              <Button
                onClick={() => {
                  if (!visits[suggested.id]) walkTo(quest, suggested.id)
                  router.push(stopHref(quest.id, suggested.id))
                }}
              >
                <Footprints aria-hidden="true" className="size-5" /> Walk to {nameOf(suggested)}
              </Button>
            ) : (
              <ButtonLink href={stopHref(quest.id, suggested.id)}>
                Continue to {nameOf(suggested)}
              </ButtonLink>
            ))
          )}
        </div>
      )}

      <details className="border-rule mt-6 border-t px-5 py-2 lg:px-7">
        <summary className="flex min-h-11 cursor-pointer items-center font-semibold underline underline-offset-4">
          The history of this place
        </summary>
        <div className="story space-y-4 pb-4">
          {stop.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </details>
      {stop.access && (
        <p className="border-rule border-t px-5 py-4 text-sm lg:px-7">
          <strong>Access.</strong> {stop.access.note}{' '}
          <TextLink href={stop.access.source.url} target="_blank" rel="noreferrer">
            Source
          </TextLink>
        </p>
      )}

      <nav aria-label="Stops in this route" className="flex border-y border-rule">
        {previous && (
          <Link
            href={stopHref(quest.id, previous.id)}
            className="hover:bg-mist flex min-h-14 flex-1 items-center gap-2 px-5 py-2 text-sm font-semibold lg:px-7"
          >
            <ArrowLeft aria-hidden="true" className="size-4 shrink-0" />
            <span>
              <span className="sr-only">Previous stop: </span>
              {previous.name}
            </span>
          </Link>
        )}
        {next && (
          <Link
            href={stopHref(quest.id, next.id)}
            className={clsx(
              'hover:bg-mist border-rule flex min-h-14 flex-1 items-center justify-end gap-2 px-5 py-2 text-right text-sm font-semibold lg:px-7',
              previous && 'border-l',
            )}
          >
            <span>
              {visits[next.id] ? (
                <>
                  <span className="sr-only">Next stop: </span>
                  {next.name}
                </>
              ) : (
                'Next stop'
              )}
            </span>
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        )}
      </nav>

      <div className="px-5 py-6 text-sm lg:px-7">
        <h2 className="text-base">Sources</h2>
        <ul className="mt-1">
          {stop.sources.map((source) => (
            <li key={source.url}>
              <TextLink
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-8 items-center gap-1.5"
              >
                {source.label}
                <ExternalLink aria-hidden="true" className="size-3.5 shrink-0" />
              </TextLink>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
