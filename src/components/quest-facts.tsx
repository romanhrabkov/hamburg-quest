import { formatDistance } from '@/lib/geo'
import { formatMinutes, routeLength, routeMinutes } from '@/lib/quests'
import type { Quest } from '@/lib/types'

export function QuestFacts({ quest }: { quest: Quest }) {
  const stairs = quest.legs.reduce((sum, leg) => sum + leg.stairs, 0)
  const facts = [
    ['Stops', String(quest.stops.length)],
    ['Walk', `about ${formatDistance(routeLength(quest))}`],
    ['Time', `about ${formatMinutes(routeMinutes(quest))}`],
  ]
  return (
    <dl className="flex flex-wrap gap-x-3 gap-y-2 sm:gap-x-7">
      {facts.map(([term, value]) => (
        <div key={term}>
          <dt className="text-slate text-sm">{term}</dt>
          <dd className="font-bold max-sm:text-sm">{value}</dd>
        </div>
      ))}
      <div className="flex w-full flex-wrap gap-x-2 text-sm">
        <dt className="text-slate">Mapped stairs</dt>
        <dd className="font-semibold">
          {stairs} {stairs === 1 ? 'flight' : 'flights'} · unverified
        </dd>
      </div>
    </dl>
  )
}
