'use client'

import clsx from 'clsx'
import { resumePoint } from '@/lib/progress'
import { useProgress } from '@/lib/progress-store'
import { getStop, quests, stopHref } from '@/lib/quests'
import { SimulateButton } from './simulate-button'
import { ButtonLink } from './ui'

export function HeroActions() {
  const { visits } = useProgress()
  const resume = resumePoint(quests, visits)
  const stop = resume && getStop(resume.quest, resume.stopId)

  return (
    <>
      {resume && stop && (
        <p className="mt-6 font-semibold">
          {resume.open
            ? `Your challenge at ${stop.name} is still open.`
            : `Next on your walk: ${stop.name}.`}
        </p>
      )}
      <div className={clsx('flex flex-col gap-3 sm:flex-row sm:flex-wrap', stop ? 'mt-3' : 'mt-7')}>
        {resume && (
          <ButtonLink
            href={stopHref(resume.quest.id, resume.stopId) + (resume.open ? '#challenge' : '')}
          >
            Resume {resume.quest.title}
          </ButtonLink>
        )}
        <ButtonLink href="/explore" variant={resume ? 'outline' : 'primary'}>
          Open the map
        </ButtonLink>
        {!resume && <SimulateButton quest={quests[0]!} home />}
      </div>
    </>
  )
}
