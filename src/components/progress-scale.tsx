import clsx from 'clsx'
import { stopStatus } from '@/lib/progress'
import type { Quest, Visits } from '@/lib/types'

/** Quest progress drawn as the graduated scale on the edge of a chart. */
export function ProgressScale({ quest, visits }: { quest: Quest; visits: Visits }) {
  const statuses = quest.stops.map((stop) => stopStatus(visits, stop.id))
  const done = statuses.filter((status) => status === 'done').length
  return (
    <div className="flex items-center gap-3">
      <div aria-hidden="true" className="border-ink flex h-3 flex-1 border">
        {statuses.map((status, i) => (
          <span
            key={quest.stops[i]!.id}
            className={clsx(
              'border-ink flex-1 not-last:border-r',
              status === 'done' && 'bg-ink not-last:border-r-white',
              status === 'arrived' && 'bg-magenta',
              status === 'open' && 'bg-white',
              status === 'skipped' && 'hatch',
            )}
          />
        ))}
      </div>
      <span className="text-sm font-semibold tabular-nums">
        {done} of {statuses.length} <span className="sr-only">stops solved</span>
      </span>
    </div>
  )
}
