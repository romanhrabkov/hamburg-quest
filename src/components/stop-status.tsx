import { Check, CircleDot, SkipForward } from 'lucide-react'
import { stopStatus } from '@/lib/progress'
import type { Visits } from '@/lib/types'

/** Where a stop stands, in words and with a mark. Says nothing about stops not visited yet. */
export function StopStatusLabel({ visits, stopId }: { visits: Visits; stopId: string }) {
  const status = stopStatus(visits, stopId)
  if (status === 'open') return null
  const {
    icon: Icon,
    text,
    color,
  } = {
    done: { icon: Check, text: 'Solved', color: 'text-copper' },
    arrived: { icon: CircleDot, text: 'Challenge open', color: 'text-magenta' },
    skipped: { icon: SkipForward, text: 'Skipped', color: 'text-slate' },
  }[status]
  return (
    <span className={`${color} inline-flex shrink-0 items-center gap-1 text-sm font-semibold`}>
      <Icon aria-hidden="true" className="size-4" strokeWidth={2.5} />
      {text}
    </span>
  )
}
