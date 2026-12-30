import clsx from 'clsx'
import { stopStatus } from '@/lib/progress'
import type { Quest, Visits } from '@/lib/types'

/**
 * Quest progress drawn as the graduated scale on the edge of a chart. `earned` is a stop that
 * was solved a moment ago, whose segment fills in.
 */
export function ProgressScale({
  quest,
  visits,
  earned,
}: {
  quest: Quest
  visits: Visits
  earned?: string
}) {
  const statuses = quest.stops.map((stop) => stopStatus(visits, stop.id))
  const count = (wanted: string) => statuses.filter((status) => status === wanted).length
  return (
    <span className="flex items-center gap-3">
      <span aria-hidden="true" className="border-ink flex h-2.5 flex-1 border">
        {statuses.map((status, i) => {
          const { id } = quest.stops[i]!
          return (
            <span key={id} className="border-ink flex-1 not-last:border-r">
              <span
                className={clsx(
                  'block h-full',
                  status === 'done' && 'bg-ink',
                  status === 'arrived' && 'bg-magenta',
                  status === 'skipped' && 'hatch',
                  id === earned && 'fill-in',
                )}
              />
            </span>
          )
        })}
      </span>
      <span className="text-sm font-semibold tabular-nums">
        {count('done')} of {statuses.length} solved
        {count('skipped') > 0 && `, ${count('skipped')} skipped`}
      </span>
    </span>
  )
}
