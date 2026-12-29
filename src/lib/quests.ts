import stopCoordinates from '@/data/stop-coordinates.json'
import routePaths from '@/data/route-paths.json'
import { questContent, type QuestContent } from '@/data/quests'
import type { Leg, LngLat, Quest, Stop } from './types'

const WALKING_METRES_PER_MINUTE = 75 // 4.5 km/h
const MINUTES_PER_STOP = 8

function assemble(content: QuestContent): Quest {
  const coordinates = stopCoordinates[content.id]
  const legs = routePaths[content.id] as unknown as Leg[]
  const stops: Stop[] = content.stops.map((stop) => {
    const at = coordinates.find((c) => c.id === stop.id)
    if (!at) throw new Error(`No coordinates for stop "${stop.id}"`)
    // The route data includes the square approach as well as the tower centre.
    const viewpoint =
      stop.id === 'rathaus' && 'access' in at && at.access
        ? ([at.access.lng, at.access.lat] as LngLat)
        : stop.viewpoint
    return { ...stop, viewpoint, position: [at.lng, at.lat] as LngLat }
  })
  return { ...content, stops, legs }
}

export const quests: Quest[] = questContent.map(assemble)

export const allStops: Stop[] = quests.flatMap((quest) => quest.stops)

export function getQuest(id: string | undefined): Quest | undefined {
  return quests.find((quest) => quest.id === id)
}

export function getStop(quest: Quest | undefined, stopId: string | undefined): Stop | undefined {
  return quest?.stops.find((stop) => stop.id === stopId)
}

export function questOfStop(stopId: string): Quest | undefined {
  return quests.find((quest) => quest.stops.some((stop) => stop.id === stopId))
}

export function routeLength(quest: Quest): number {
  return quest.legs.reduce((sum, leg) => sum + leg.metres, 0)
}

/** Walking time plus time at each stop, rounded to a quarter of an hour. */
export function routeMinutes(quest: Quest): number {
  const raw = routeLength(quest) / WALKING_METRES_PER_MINUTE + quest.stops.length * MINUTES_PER_STOP
  return Math.round(raw / 15) * 15
}

export function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest} min`
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`
}

export const questHref = (questId: string) => `/quests/${questId}`
export const stopHref = (questId: string, stopId: string) => `/quests/${questId}/${stopId}`
