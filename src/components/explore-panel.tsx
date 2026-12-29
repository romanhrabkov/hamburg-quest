'use client'

import Link from 'next/link'
import { questProgress } from '@/lib/progress'
import { useProgress } from '@/lib/progress-store'
import { questHref, quests } from '@/lib/quests'
import { LandfallView } from './art/landfall'
import { ProgressScale } from './progress-scale'
import { QuestFacts } from './quest-facts'
import { SeamarkIcon } from './seamark'

export function ExplorePanel() {
  const { visits } = useProgress()
  return (
    <>
      <div className="px-5 pt-6 pb-5 lg:px-7 lg:pt-8">
        <h1 className="text-3xl">Explore Hamburg</h1>
        <p className="text-slate mt-2">
          Pick a route, or press any mark on the map to read about a place.
        </p>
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
