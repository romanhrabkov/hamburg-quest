'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Star, Clock, MapPin, CheckCircle, Book, HelpCircle } from 'lucide-react'
import { QuestLocation } from '@/types/quest'

interface LocationPopupProps {
  location: QuestLocation
  onClose: () => void
  onComplete: () => void
  isCompleted: boolean
}

type ViewMode = 'story' | 'quiz' | 'completed'

export default function LocationPopup({ location, onClose, onComplete, isCompleted }: LocationPopupProps) {
  const [currentView, setCurrentView] = useState<ViewMode>(isCompleted ? 'completed' : 'story')
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return
    setSelectedAnswer(answerIndex)
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return
    setShowResult(true)
    
    if (selectedAnswer === location.quiz.correctAnswer) {
      setTimeout(() => {
        setQuizCompleted(true)
        onComplete()
        setCurrentView('completed')
      }, 2000)
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'hard': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getQuestTypeColor = (type: string) => {
    switch (type) {
      case 'historical': return 'text-amber-600 bg-amber-100'
      case 'cultural': return 'text-purple-600 bg-purple-100'
      case 'maritime': return 'text-blue-600 bg-blue-100'
      case 'culinary': return 'text-emerald-600 bg-emerald-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[2000] flex items-end sm:items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-lg max-h-[90vh] overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="relative p-6 pb-4">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="pr-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{location.name}</h2>
            <p className="text-gray-600 mb-4">{location.description}</p>
            
            <div className="flex flex-wrap gap-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getQuestTypeColor(location.questType)}`}>
                {location.questType}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(location.difficulty)}`}>
                {location.difficulty}
              </span>
              <span className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium text-gray-600 bg-gray-100">
                <Clock className="w-4 h-4" />
                {location.estimatedTime}min
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setCurrentView('story')}
              className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors ${
                currentView === 'story'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Book className="w-4 h-4" />
              Story
            </button>
            <button
              onClick={() => setCurrentView('quiz')}
              disabled={isCompleted}
              className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors ${
                currentView === 'quiz'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              } ${isCompleted ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <HelpCircle className="w-4 h-4" />
              Quiz
            </button>
            {(isCompleted || quizCompleted) && (
              <button
                onClick={() => setCurrentView('completed')}
                className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors ${
                  currentView === 'completed'
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <CheckCircle className="w-4 h-4" />
                Complete
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-96">
          {currentView === 'story' && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-semibold text-gray-900">{location.story.title}</h3>
              <div className="prose prose-sm text-gray-700">
                <p>{location.story.content}</p>
              </div>
              
              {!isCompleted && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentView('quiz')}
                  className="w-full bg-primary-500 text-white font-semibold py-3 px-4 rounded-xl hover:bg-primary-600 transition-colors"
                >
                  Take Quiz to Complete
                </motion.button>
              )}
            </motion.div>
          )}

          {currentView === 'quiz' && !isCompleted && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-semibold text-gray-900">Knowledge Check</h3>
              <p className="text-gray-700 font-medium">{location.quiz.question}</p>
              
              <div className="space-y-3">
                {location.quiz.options.map((option, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: showResult ? 1 : 1.02 }}
                    whileTap={{ scale: showResult ? 1 : 0.98 }}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showResult}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                      selectedAnswer === index
                        ? showResult
                          ? index === location.quiz.correctAnswer
                            ? 'border-green-500 bg-green-50 text-green-800'
                            : 'border-red-500 bg-red-50 text-red-800'
                          : 'border-primary-500 bg-primary-50 text-primary-800'
                        : showResult && index === location.quiz.correctAnswer
                        ? 'border-green-500 bg-green-50 text-green-800'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-bold ${
                        selectedAnswer === index
                          ? showResult
                            ? index === location.quiz.correctAnswer
                              ? 'border-green-500 bg-green-500 text-white'
                              : 'border-red-500 bg-red-500 text-white'
                            : 'border-primary-500 bg-primary-500 text-white'
                          : showResult && index === location.quiz.correctAnswer
                          ? 'border-green-500 bg-green-500 text-white'
                          : 'border-gray-300'
                      }`}>
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span>{option}</span>
                    </div>
                  </motion.button>
                ))}
              </div>

              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-xl ${
                    selectedAnswer === location.quiz.correctAnswer
                      ? 'bg-green-50 border border-green-200'
                      : 'bg-red-50 border border-red-200'
                  }`}
                >
                  <p className={`font-semibold mb-2 ${
                    selectedAnswer === location.quiz.correctAnswer
                      ? 'text-green-800'
                      : 'text-red-800'
                  }`}>
                    {selectedAnswer === location.quiz.correctAnswer ? 'Correct!' : 'Incorrect'}
                  </p>
                  <p className="text-sm text-gray-700">{location.quiz.explanation}</p>
                </motion.div>
              )}

              {!showResult && selectedAnswer !== null && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmitAnswer}
                  className="w-full bg-primary-500 text-white font-semibold py-3 px-4 rounded-xl hover:bg-primary-600 transition-colors"
                >
                  Submit Answer
                </motion.button>
              )}
            </motion.div>
          )}

          {currentView === 'completed' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-4"
            >
              <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900">Quest Completed!</h3>
              <p className="text-gray-600">You've successfully explored {location.name}</p>
              
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">Points Earned</span>
                  <span className="text-lg font-bold text-primary-600">+{location.rewards.points}</span>
                </div>
                
                {location.rewards.badge && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600">Badge Unlocked</span>
                    <span className="text-sm font-semibold text-amber-600">{location.rewards.badge}</span>
                  </div>
                )}
              </div>
              
              {location.rewards.unlocks && location.rewards.unlocks.length > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <p className="text-sm font-medium text-blue-800 mb-1">New Locations Unlocked!</p>
                  <p className="text-xs text-blue-600">
                    {location.rewards.unlocks.length} new quest location{location.rewards.unlocks.length > 1 ? 's' : ''} available
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
