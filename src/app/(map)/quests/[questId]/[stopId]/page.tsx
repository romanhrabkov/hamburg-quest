import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { StopPanel } from '@/components/stop-panel'
import { getQuest, getStop, quests } from '@/lib/quests'

type Props = { params: Promise<{ questId: string; stopId: string }> }

export const dynamicParams = false

export const generateStaticParams = () =>
  quests.flatMap((quest) => quest.stops.map((stop) => ({ questId: quest.id, stopId: stop.id })))

async function find(params: Props['params']) {
  const { questId, stopId } = await params
  const quest = getQuest(questId)
  return { quest, stop: getStop(quest, stopId) }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stop } = await find(params)
  return { title: stop?.name, description: stop?.tagline }
}

export default async function StopPage({ params }: Props) {
  const { quest, stop } = await find(params)
  if (!quest || !stop) notFound()
  return <StopPanel key={stop.id} questId={quest.id} stopId={stop.id} />
}
