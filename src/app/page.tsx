'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { MapPin, Compass, Star, Users } from 'lucide-react'
import LoadingSpinner from '@/components/LoadingSpinner'
import LocationPermissionPrompt from '@/components/LocationPermissionPrompt'
import { requestLocationPermission } from '@/lib/utils'

// Dynamically import the map component to avoid SSR issues
const InteractiveMap = dynamic(() => import('@/components/InteractiveMap'), {
  ssr: false,
  loading: () => <LoadingSpinner />
})

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [showWelcome, setShowWelcome] = useState(true)
  const [showLocationPrompt, setShowLocationPrompt] = useState(false)
  const [locationPermissionGranted, setLocationPermissionGranted] = useState(false)

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  const handleStartQuest = () => {
    setShowWelcome(false)
    setShowLocationPrompt(true)
  }

  const handleLocationAllow = async () => {
    try {
      await requestLocationPermission()
      setLocationPermissionGranted(true)
      setShowLocationPrompt(false)
    } catch (error) {
      console.warn('Location permission denied:', error)
      // Continue without location
      setShowLocationPrompt(false)
    }
  }

  const handleLocationDeny = () => {
    setShowLocationPrompt(false)
  }

  if (isLoading) {
    return <LoadingSpinner />
  }

  if (showWelcome) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-md w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mb-8"
          >
            <div className="w-24 h-24 mx-auto bg-primary-500 rounded-full flex items-center justify-center mb-4">
              <MapPin className="w-12 h-12 text-white" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Hamburg Quest
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-lg text-gray-600 mb-8 leading-relaxed"
          >
            Discover Hamburg's hidden stories through interactive quests and location-based adventures.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-3 gap-4 mb-8"
          >
            <div className="text-center">
              <Compass className="w-6 h-6 mx-auto text-primary-500 mb-2" />
              <p className="text-sm text-gray-600">Explore</p>
            </div>
            <div className="text-center">
              <Star className="w-6 h-6 mx-auto text-primary-500 mb-2" />
              <p className="text-sm text-gray-600">Learn</p>
            </div>
            <div className="text-center">
              <Users className="w-6 h-6 mx-auto text-primary-500 mb-2" />
              <p className="text-sm text-gray-600">Share</p>
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStartQuest}
            className="w-full bg-primary-500 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:bg-primary-600 transition-all duration-200"
          >
            Start Your Quest
          </motion.button>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-sm text-gray-500 mt-4"
          >
            Location access required for the best experience
          </motion.p>
        </motion.div>
      </div>
    )
  }

  return (
    <main className="relative">
      <InteractiveMap />
      <LocationPermissionPrompt
        isVisible={showLocationPrompt}
        onAllow={handleLocationAllow}
        onDeny={handleLocationDeny}
      />
    </main>
  )
}
