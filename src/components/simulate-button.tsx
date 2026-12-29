'use client'

import { useRouter } from 'next/navigation'
import { enterDemo, walkTo } from '@/lib/demo'
import { questProgress } from '@/lib/progress'
import { progressActions, useProgress } from '@/lib/progress-store'
import { stopHref } from '@/lib/quests'
import type { Quest } from '@/lib/types'
import { Button } from './ui'

/** Starting a simulation always uses its own logbook, even from real mode. */
export function SimulateButton({ quest, home = false }: { quest: Quest; home?: boolean }) {
  const router = useRouter()
  const { all, mode } = useProgress()
  const { complete, started, nextStopId } = questProgress(quest, all.demo)
  const target = nextStopId ?? quest.stops[0]!.id
  let label = home ? 'Not in Hamburg? Simulate a walk' : 'Not in Hamburg? Simulate the walk'
  if (started) label = `Resume ${quest.title} simulation`
  if (complete) label = `Restart ${quest.title} simulation`
  return (
    <Button
      variant={home || mode === 'real' ? 'outline' : 'primary'}
      onClick={() => {
        if (complete) progressActions.resetDemo(quest.stops.map((stop) => stop.id))
        if (complete || !all.demo[target]) walkTo(quest, target)
        else enterDemo()
        router.push(stopHref(quest.id, target))
      }}
    >
      {label}
    </Button>
  )
}
