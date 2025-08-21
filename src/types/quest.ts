export interface QuestLocation {
  id: string
  name: string
  description: string
  coordinates: [number, number] // [latitude, longitude]
  questType: 'historical' | 'cultural' | 'maritime' | 'culinary'
  story: {
    title: string
    content: string
    imageUrl?: string
    audioUrl?: string
  }
  quiz: {
    question: string
    options: string[]
    correctAnswer: number
    explanation: string
  }
  rewards: {
    points: number
    badge?: string
    unlocks?: string[] // IDs of locations this unlocks
  }
  difficulty: 'easy' | 'medium' | 'hard'
  estimatedTime: number // in minutes
  tags: string[]
}

export interface UserProgress {
  completedLocations: string[]
  totalPoints: number
  badges: string[]
  currentStreak: number
  visitedAt: Record<string, Date>
}

export interface QuestState {
  currentLocation: QuestLocation | null
  userLocation: [number, number] | null
  progress: UserProgress
  activeQuest: string
}
