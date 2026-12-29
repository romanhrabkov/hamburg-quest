'use client'

import Link from 'next/link'
import { questProgress } from '@/lib/progress'
import { useProgress } from '@/lib/progress-store'
import { questHref, quests } from '@/lib/quests'
import { LandfallView } from './art/landfall'
import { ProgressScale } from './progress-scale'
import { QuestFacts } from './quest-facts'
import { SeamarkIcon, seamarkNames } from './seamark'

export function ExplorePanel() {
  const { visits } = useProgress()
  return (
    <>
      <div className="px-5 pt-6 pb-5 lg:px-7 lg:pt-8">
        <h1 className="text-3xl">Explore Hamburg</h1>
        <p className="text-slate mt-2 text-pretty">
          Zoom in to reveal overlapping stops. Choose a route to see its path.
        </p>
        <nav aria-label="Map key" className="mt-3 grid grid-cols-3 gap-1">
          {quests.map((q) => (
            <Link
              key={q.id}
              href={questHref(q.id)}
              className="hover:bg-mist flex flex-col items-center text-center text-sm font-semibold py-2"
            >
              <SeamarkIcon mark={q.seamark} className="text-magenta size-6" />
              <span className="sr-only">{seamarkNames[q.seamark]} · </span>
              {q.title}
            </Link>
          ))}
        </nav>
      </div>
      <ul>
        {quests.map((quest) => {
          const { started, complete } = questProgress(quest, visits)
          return (
            <li key={quest.id} className="border-ink border-t-2">
              <Link href={questHref(quest.id)} className="group block hover:bg-mist">
                <div className="border-ink grid grid-cols-3 border-b-2">
                  {quest.stops.slice(0, 3).map((stop) => (
                    <LandfallView key={stop.id} stopId={stop.id} className="h-24 w-full" />
                  ))}
                </div>
                <div className="px-5 pt-4 pb-6 lg:px-7">
                  <h2 className="flex items-center gap-2.5 text-xl">
                    <SeamarkIcon mark={quest.seamark} className="text-magenta size-5 shrink-0" />
                    <span className="decoration-magenta decoration-2 underline-offset-4 group-hover:underline">
                      {quest.title}
                    </span>
                  </h2>
                  <p className="text-slate mt-1">{quest.theme}</p>
                  <div className="mt-4">
                    <QuestFacts quest={quest} />
                  </div>
                  {started && (
                    <div className="mt-4">
                      <ProgressScale quest={quest} visits={visits} />
                    </div>
                  )}
                  <p className="text-magenta mt-4 font-semibold">
                    {complete ? 'See your finished route' : started ? 'Continue' : 'View route'}
                  </p>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </>
  )
}
