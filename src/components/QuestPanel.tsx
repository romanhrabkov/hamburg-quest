'use client'

import { motion } from 'framer-motion'
import { Star, MapPin, Clock, Trophy, Target } from 'lucide-react'
import { QuestLocation } from '@/types/quest'

interface QuestPanelProps {
  completedLocations: Set<string>
  totalLocations: number
  currentQuest: string
  onQuestChange: (quest: string) => void
}

const questTypes = [
  { id: 'all', name: 'All Quests', icon: MapPin, color: 'text-gray-600' },
  { id: 'historical', name: 'Historical', icon: Star, color: 'text-amber-600' },
  { id: 'cultural', name: 'Cultural', icon: Trophy, color: 'text-purple-600' },
  { id: 'maritime', name: 'Maritime', icon: Target, color: 'text-blue-600' },
  { id: 'culinary', name: 'Culinary', icon: Star, color: 'text-emerald-600' }
]

export default function QuestPanel({ 
  completedLocations, 
  totalLocations, 
  currentQuest, 
  onQuestChange 
}: QuestPanelProps) {
  const completionPercentage = (completedLocations.size / totalLocations) * 100

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-6 max-w-sm">
      {/* Progress Overview */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900">Progress</h3>
          <div className="flex items-center gap-1 text-sm">
            <Star className="w-4 h-4 text-yellow-500" />
            <span className="font-semibold">{completedLocations.size}</span>
            <span className="text-gray-500">/ {totalLocations}</span>
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${completionPercentage}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full"
          />
        </div>
        
        <p className="text-sm text-gray-600">
          {Math.round(completionPercentage)}% of Hamburg explored
        </p>
      </div>

      {/* Quest Categories */}
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Quest Categories</h4>
        
        {questTypes.map(({ id, name, icon: Icon, color }) => (
          <motion.button
            key={id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onQuestChange(id)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
              currentQuest === id
                ? 'bg-primary-500 text-white shadow-md'
                : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
            }`}
          >
            <Icon className={`w-5 h-5 ${currentQuest === id ? 'text-white' : color}`} />
            <span className="font-medium">{name}</span>
            
            {/* Show completion count for each category */}
            <div className="ml-auto flex items-center gap-1 text-sm">
              <div className={`w-2 h-2 rounded-full ${
                currentQuest === id ? 'bg-white' : 'bg-gray-400'
              }`} />
            </div>
          </motion.button>
        ))}
      </div>

      {/* Achievement Hints */}
      <div className="mt-6 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl border border-amber-200">
        <div className="flex items-center gap-2 mb-2">
          <Trophy className="w-4 h-4 text-amber-600" />
          <span className="text-sm font-semibold text-amber-800">Next Achievement</span>
        </div>
        
        <p className="text-xs text-amber-700">
          {completedLocations.size < 3 
            ? `Complete ${3 - completedLocations.size} more location${3 - completedLocations.size > 1 ? 's' : ''} to unlock "Explorer" badge`
            : completedLocations.size < 5
            ? `Complete ${5 - completedLocations.size} more location${5 - completedLocations.size > 1 ? 's' : ''} to unlock "Hamburg Expert" badge`
            : "You've unlocked all major achievements! 🎉"
          }
        </p>
      </div>
    </div>
  )
}
