'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Star, Navigation, Menu, X, Map } from 'lucide-react'
import { hamburgLocations } from '@/data/locations'
import { QuestLocation } from '@/types/quest'
import LocationPopup from './LocationPopup'

export default function InteractiveMap() {
  const [selectedLocation, setSelectedLocation] = useState<QuestLocation | null>(null)
  const [completedLocations, setCompletedLocations] = useState<Set<string>>(new Set())
  const [showMenu, setShowMenu] = useState(false)
  const [currentQuest, setCurrentQuest] = useState<string>('historical')

  const handleLocationClick = (location: QuestLocation) => {
    setSelectedLocation(location)
  }

  const handleQuestComplete = (locationId: string) => {
    setCompletedLocations(prev => new Set([...prev, locationId]))
    setSelectedLocation(null)
  }

  const filteredLocations = hamburgLocations.filter(loc => 
    currentQuest === 'all' || loc.questType === currentQuest
  )

  return (
    <div className="relative h-screen w-full">
      {/* Map Placeholder */}
      <div className="h-full w-full bg-gradient-to-br from-blue-100 via-blue-50 to-green-50 flex flex-col items-center justify-center relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-blue-300 rounded-full"></div>
          <div className="absolute top-32 right-20 w-24 h-24 bg-green-300 rounded-full"></div>
          <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-blue-200 rounded-full"></div>
          <div className="absolute bottom-32 right-1/3 w-28 h-28 bg-green-200 rounded-full"></div>
        </div>

        {/* Map Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mb-8 relative z-10"
        >
          <div className="w-24 h-24 bg-primary-500 rounded-full flex items-center justify-center shadow-2xl">
            <Map className="w-12 h-12 text-white" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-3xl font-bold text-gray-800 mb-4 relative z-10"
        >
          Hamburg Quest Locations
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-lg text-gray-600 mb-8 text-center max-w-md relative z-10"
        >
          Explore {filteredLocations.length} amazing locations in Hamburg
        </motion.p>

        {/* Location Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl w-full px-4 relative z-10"
        >
          {filteredLocations.slice(0, 8).map((location, index) => (
            <motion.button
              key={location.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleLocationClick(location)}
              className={`p-4 rounded-xl shadow-lg transition-all ${
                completedLocations.has(location.id)
                  ? 'bg-green-500 text-white'
                  : 'bg-white text-gray-800 hover:shadow-xl'
              }`}
            >
              <div className="text-center">
                <MapPin className={`w-6 h-6 mx-auto mb-2 ${
                  completedLocations.has(location.id) ? 'text-white' : 'text-primary-500'
                }`} />
                <h3 className="font-semibold text-sm mb-1">{location.name}</h3>
                <p className={`text-xs ${
                  completedLocations.has(location.id) ? 'text-green-100' : 'text-gray-500'
                }`}>
                  {location.questType}
                </p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Top UI Bar */}
      <div className="absolute top-0 left-0 right-0 z-[1000] p-4">
        <div className="flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowMenu(!showMenu)}
            className="bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-lg"
          >
            {showMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
          
          <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="font-semibold">{completedLocations.size}</span>
              <span className="text-sm text-gray-600">/ {filteredLocations.length}</span>
            </div>
          </div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-lg"
          >
            <Navigation className="w-6 h-6 text-gray-400" />
          </motion.div>
        </div>
      </div>

      {/* Side Menu */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute top-0 left-0 bottom-0 w-80 bg-white/95 backdrop-blur-sm z-[1000] shadow-xl"
          >
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-6">Quest Categories</h2>
              
              <div className="space-y-3">
                {[
                  { id: 'all', name: 'All Quests', icon: MapPin },
                  { id: 'historical', name: 'Historical', icon: Star },
                  { id: 'cultural', name: 'Cultural', icon: Star },
                  { id: 'maritime', name: 'Maritime', icon: Star },
                  { id: 'culinary', name: 'Culinary', icon: Star }
                ].map(({ id, name, icon: Icon }) => (
                  <motion.button
                    key={id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setCurrentQuest(id)
                      setShowMenu(false)
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors ${
                      currentQuest === id 
                        ? 'bg-primary-500 text-white' 
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{name}</span>
                  </motion.button>
                ))}
              </div>

              {/* Map Status */}
              <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <Map className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-semibold text-blue-800">Interactive Map</span>
                </div>
                <p className="text-xs text-blue-700">
                  Map view temporarily disabled. Click location cards above to explore Hamburg's stories!
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Location Details Panel */}
      <AnimatePresence>
        {selectedLocation && (
          <LocationPopup
            location={selectedLocation}
            onClose={() => setSelectedLocation(null)}
            onComplete={() => handleQuestComplete(selectedLocation.id)}
            isCompleted={completedLocations.has(selectedLocation.id)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}