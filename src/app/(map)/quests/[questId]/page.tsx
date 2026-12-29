import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { QuestPanel } from '@/components/quest-panel'
import { getQuest, quests } from '@/lib/quests'

type Props = { params: Promise<{ questId: string }> }

export const dynamicParams = false

export const generateStaticParams = () => quests.map((quest) => ({ questId: quest.id }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const quest = getQuest((await params).questId)
  return { title: quest?.title, description: quest?.summary }
}

export default async function QuestPage({ params }: Props) {
  const quest = getQuest((await params).questId)
  if (!quest) notFound()
  return <QuestPanel questId={quest.id} />
}
