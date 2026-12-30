'use client'

import { resumePoint } from '@/lib/progress'
import { useProgress } from '@/lib/progress-store'
import { quests, stopHref } from '@/lib/quests'
import { SimulateButton } from './simulate-button'
import { ButtonLink } from './ui'

export function HeroActions() {
  const { visits } = useProgress()
  const resume = resumePoint(quests, visits)
  const open = resume?.quest
  const nextStopId = resume?.stopId

  return (
    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      {open && nextStopId ? (
        <ButtonLink href={stopHref(open.id, nextStopId) + (resume?.open ? '#challenge' : '')}>
          Resume {open.title}
        </ButtonLink>
      ) : null}
      <ButtonLink href="/explore" variant={open ? 'outline' : 'primary'}>
        Open the map
      </ButtonLink>
      {!open && <SimulateButton quest={quests[0]!} home />}
    </div>
  )
}
