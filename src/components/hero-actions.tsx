'use client'

import { useRouter } from 'next/navigation'
import { enterDemo, walkTo } from '@/lib/demo'
import { questProgress } from '@/lib/progress'
import { useProgress } from '@/lib/progress-store'
import { quests, stopHref } from '@/lib/quests'
import { Button, ButtonLink } from './ui'

export function HeroActions() {
  const router = useRouter()
  const { visits, all } = useProgress()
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
      {!open && (
        <Button
          variant="outline"
          onClick={() => {
            const quest = quests[0]!
            const first = quest.stops[0]!
            enterDemo()
            if (!all.demo[first.id]) walkTo(quest, first.id)
            router.push(stopHref(quest.id, first.id))
          }}
        >
          Not in Hamburg? Simulate a walk
        </Button>
      )}
    </div>
  )
}
