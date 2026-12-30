'use client'

import clsx from 'clsx'
import { ArrowLeft, ArrowRight, ExternalLink, Footprints } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { walkTo } from '@/lib/demo'
import { nextUnresolved, questProgress } from '@/lib/progress'
import { progressActions, useProgress } from '@/lib/progress-store'
import { getQuest, getStop, questHref, stopHref } from '@/lib/quests'
import { ArrivalCard } from './arrival-card'
import { LandfallView } from './art/landfall'
import { ChallengeCard } from './challenge-card'
import { ProgressScale } from './progress-scale'
import { SeamarkIcon } from './seamark'
import { Button, ButtonLink, TextLink } from './ui'

/** Prompts are stored as sentences. Only the first article changes case, never a name. */
const lowerFirst = (text: string) => text.replace(/^(The|A) /, (word) => word.toLowerCase())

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
  // Skip what is already solved, and after the last stop go back to anything left open.
  const onward = getStop(quest, nextUnresolved(quest, visits, stop.id))

  const preview = next && (!visit?.solvedAt || progress.complete)
  return (
    <article>
      <div className="px-5 pt-1 pb-6 lg:px-7 lg:pt-3">
        <div className="flex items-center justify-between gap-3">
          <Link
            href={questHref(quest.id)}
            className="hover:text-magenta -ml-1 inline-flex min-h-11 items-center gap-1.5 pr-2 font-semibold transition-colors duration-(--motion-state)"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            <SeamarkIcon mark={quest.seamark} className="text-magenta size-4" />
            {quest.title}
          </Link>
          <p className="text-slate shrink-0 text-sm font-semibold">
            Stop {index + 1} of {quest.stops.length}
          </p>
        </div>
        <h1 className="text-3xl hyphens-manual">{stop.name}</h1>
        <p className="story mt-1.5">
          {mode === 'real' && stop.approach ? (
            stop.approach
          ) : (
            <>
              <strong className="font-semibold">Look for:</strong> {lowerFirst(stop.lookFor)}
            </>
          )}
        </p>
        <div className="mt-4">
          <ArrivalCard quest={quest} stop={stop} visit={visit} mode={mode} />
        </div>
      </div>

      <LandfallView stopId={stop.id} className="block h-48 w-full lg:h-64" />

      <div className="px-5 py-6 lg:px-7">
        <h2 className="text-xl">{stop.tagline}</h2>
        <div className="story mt-3 space-y-4">
          {stop.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {stop.access && (
          <p className="mt-5 text-sm">
            <strong>Access.</strong> {stop.access.note}{' '}
            <TextLink href={stop.access.source.url} target="_blank" rel="noreferrer">
              Source
            </TextLink>
          </p>
        )}
      </div>

      <ChallengeCard
        key={`${mode}:${stop.id}:${visit?.arrivedAt ?? 'open'}`}
        onReplay={() => progressActions.reopenSkipped(stop.id)}
        observation={mode === 'demo' ? stop.demoObservation : undefined}
        medallion={stop.id === 'rathaus'}
        challenge={
          mode === 'demo' && stop.demoClue
            ? { ...stop.challenge, clue: stop.demoClue }
            : stop.challenge
        }
        stopName={stop.name}
        progress={(earned) => (
          <ProgressScale quest={quest} visits={visits} earned={earned ? stop.id : undefined} />
        )}
        visit={visit}
        onAnswer={(correct) => progressActions.answer(stop.id, correct)}
      >
        {!onward ? (
          <ButtonLink href={questHref(quest.id)}>See your finished route</ButtonLink>
        ) : mode === 'demo' ? (
          <Button
            onClick={() => {
              if (!visits[onward.id]) walkTo(quest, onward.id)
              router.push(stopHref(quest.id, onward.id))
            }}
          >
            <Footprints aria-hidden="true" className="size-5" /> Walk to {onward.name}
          </Button>
        ) : (
          <ButtonLink href={stopHref(quest.id, onward.id)}>Continue to {onward.name}</ButtonLink>
        )}
      </ChallengeCard>

      {(previous || preview) && (
        <nav aria-label="Stops in this route" className="border-rule flex border-y">
          {previous && (
            <Link
              href={stopHref(quest.id, previous.id)}
              className="hover:bg-mist flex min-h-14 min-w-0 flex-1 items-center gap-2 px-5 py-2 text-sm font-semibold lg:px-7"
            >
              <ArrowLeft aria-hidden="true" className="size-4 shrink-0" />
              <span className="min-w-0">
                <span className="sr-only">Previous stop: </span>
                {previous.name}
              </span>
            </Link>
          )}
          {preview && next && (
            <Link
              href={stopHref(quest.id, next.id)}
              className={clsx(
                'hover:bg-mist border-rule flex min-h-14 min-w-0 flex-1 items-center justify-end gap-2 px-5 py-2 text-right text-sm font-semibold lg:px-7',
                previous && 'border-l',
              )}
            >
              <span className="min-w-0">
                {mode === 'demo' ? 'Preview stop · ' : <span className="sr-only">Next stop: </span>}
                {next.name}
              </span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          )}
        </nav>
      )}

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
