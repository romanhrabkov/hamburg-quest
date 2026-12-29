import { mapFiles } from '@/components/map/chart-style'
import { questHref, quests, stopHref } from '@/lib/quests'

export const dynamic = 'force-static'

/** Read by the service worker to decide what to store for offline use. */
export function GET() {
  return Response.json({
    pages: [
      '/',
      '/explore',
      '/logbook',
      '/about',
      ...quests.flatMap((quest) => [
        questHref(quest.id),
        ...quest.stops.map((stop) => stopHref(quest.id, stop.id)),
      ]),
    ],
    files: [...mapFiles, '/vendor/maplibre-gl-worker.mjs'],
  })
}
