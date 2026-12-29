'use client'

import { questProgress } from '@/lib/progress'
import { useProgress } from '@/lib/progress-store'
import { quests, stopHref } from '@/lib/quests'
import { SimulateButton } from './simulate-button'
import { ButtonLink } from './ui'

export function HeroActions() {
  const { visits } = useProgress()
  const open = quests.find((quest) => {
    const { started, complete } = questProgress(quest, visits)
    return started && !complete
  })
  const nextStopId = open && questProgress(open, visits).nextStopId

  return (
    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      {open && nextStopId ? (
        <ButtonLink href={stopHref(open.id, nextStopId)}>Resume {open.title}</ButtonLink>
      ) : null}
      <ButtonLink href="/explore" variant={open ? 'outline' : 'primary'}>
        Open the map
      </ButtonLink>
      {!open && <SimulateButton quest={quests[0]!} home />}
    </div>
  )
}
