import type { Metadata } from 'next'
import { ExplorePanel } from '@/components/explore-panel'

export const metadata: Metadata = {
  title: 'Explore',
  description: 'All three Hamburg walking quests and their 18 stops on one map.',
}

export default function ExplorePage() {
  return <ExplorePanel />
}
