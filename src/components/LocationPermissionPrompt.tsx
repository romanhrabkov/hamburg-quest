'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Navigation, Shield, X } from 'lucide-react'

interface LocationPermissionPromptProps {
  onAllow: () => void
  onDeny: () => void
  isVisible: boolean
}

export default function LocationPermissionPrompt({ 
  onAllow, 
  onDeny, 
  isVisible 
}: LocationPermissionPromptProps) {
  if (!isVisible) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[3000] flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6"
      >
        <div className="text-center">
          <div className="w-16 h-16 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-4">
            <Navigation className="w-8 h-8 text-primary-600" />
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Enable Location Access
          </h3>
          
          <p className="text-gray-600 mb-6 leading-relaxed">
            Hamburg Quest uses your location to unlock nearby stories and quests. 
            Your location data stays on your device and is never shared.
          </p>
          
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-3 text-left">
              <MapPin className="w-5 h-5 text-primary-500 flex-shrink-0" />
              <span className="text-sm text-gray-700">
                Discover nearby Hamburg landmarks and stories
              </span>
            </div>
            <div className="flex items-center gap-3 text-left">
              <Navigation className="w-5 h-5 text-primary-500 flex-shrink-0" />
              <span className="text-sm text-gray-700">
                Get real-time distance to quest locations
              </span>
            </div>
            <div className="flex items-center gap-3 text-left">
              <Shield className="w-5 h-5 text-primary-500 flex-shrink-0" />
              <span className="text-sm text-gray-700">
                Your privacy is protected - data never leaves your device
              </span>
            </div>
          </div>
          
          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onAllow}
              className="w-full bg-primary-500 text-white font-semibold py-3 px-4 rounded-xl hover:bg-primary-600 transition-colors"
            >
              Allow Location Access
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onDeny}
              className="w-full bg-gray-100 text-gray-700 font-medium py-3 px-4 rounded-xl hover:bg-gray-200 transition-colors"
            >
              Continue Without Location
            </motion.button>
          </div>
          
          <p className="text-xs text-gray-500 mt-4">
            You can change this setting anytime in your browser preferences
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}
