import { formatDistance } from '@/lib/geo'
import { formatMinutes, routeLength, routeMinutes } from '@/lib/quests'
import type { Quest } from '@/lib/types'

export function QuestFacts({ quest }: { quest: Quest }) {
  const facts = [
    ['Stops', String(quest.stops.length)],
    ['Walk', `about ${formatDistance(routeLength(quest))}`],
    ['Time', `about ${formatMinutes(routeMinutes(quest))}`],
  ]
  return (
    <dl className="flex flex-wrap gap-x-4 gap-y-2 sm:gap-x-7">
      {facts.map(([term, value]) => (
        <div key={term}>
          <dt className="text-slate text-sm">{term}</dt>
          <dd className="font-bold max-sm:text-sm">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
