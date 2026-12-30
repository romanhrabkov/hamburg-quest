'use client'

import { useId, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { enterDemo, walkTo } from '@/lib/demo'
import { questProgress, resumeStopId } from '@/lib/progress'
import { progressActions, useProgress } from '@/lib/progress-store'
import { stopHref } from '@/lib/quests'
import type { Quest } from '@/lib/types'
import { Button } from './ui'

/** Starting a simulation always uses its own logbook, even from real mode. */
export function SimulateButton({ quest, home = false }: { quest: Quest; home?: boolean }) {
  const router = useRouter()
  const { all, mode } = useProgress()
  const { complete, started } = questProgress(quest, all.demo)
  const target = resumeStopId(quest, all.demo) ?? quest.stops[0]!.id
  let label = home ? 'Not in Hamburg? Simulate a walk' : 'Not in Hamburg? Simulate the walk'
  if (started) label = `Resume ${quest.title} simulation`
  if (complete) label = `Restart ${quest.title} simulation`
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useId()
  const start = () => {
    if (complete) progressActions.resetDemo(quest.stops.map((stop) => stop.id))
    if (complete || !all.demo[target]) walkTo(quest, target)
    else enterDemo()
    router.push(stopHref(quest.id, target))
  }
  return (
    <>
      <Button
        variant={home || mode === 'real' ? 'outline' : 'primary'}
        onClick={() => (complete ? dialog.current?.showModal() : start())}
      >
        {label}
      </Button>
      {complete && (
        <dialog
          key={mode}
          ref={dialog}
          aria-labelledby={title}
          className="rounded-panel border-ink backdrop:bg-ink/60 m-auto max-w-md border-2 bg-white p-6"
        >
          <h2 id={title} className="text-xl">
            Restart {quest.title}?
          </h2>
          <p className="mt-2">
            This clears simulated progress for this route only. Your real visits and other routes
            stay in your logbook.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => dialog.current?.close()}>
              Keep progress
            </Button>
            <Button
              onClick={() => {
                dialog.current?.close()
                start()
              }}
            >
              Restart simulation
            </Button>
          </div>
        </dialog>
      )}
    </>
  )
}
