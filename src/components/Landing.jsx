import { useState, useEffect } from 'react'
import Leaderboard from './LeaderBoard'

function Landing({ onNavigate }) {
  const [showLeaderboard, setShowLeaderboard] = useState(false)

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="mb-8">
          <img 
            src="/coupleLogo.png" 
            alt="Ran & Ryan" 
            className="w-32 h-32 mx-auto mb-4 rounded-full shadow-lg"
          />
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-800" 
              style={{ fontFamily: 'Playfair Display, serif' }}>
            Ran & Ryan
          </h1>
          <p className="text-xl md:text-2xl text-gray-600">
            are getting married!
          </p>
          <div className="flex items-center justify-center space-x-4 text-gray-700">
            <span className="text-lg">📅 7th February 2026</span>
            <span className="text-lg">📍 1-Alfaro, Singapore</span>
          </div>
        </div>

        <div className="space-y-4 mt-12">
          <button
            onClick={() => onNavigate('rsvp')}
            className="w-full md:w-auto px-12 py-4 bg-wedding-gold text-white font-semibold text-lg rounded-full hover:bg-yellow-600 transition-all transform hover:scale-105 shadow-lg"
          >
            RSVP Now
          </button>
          
          <div>
            <button
              onClick={() => setShowLeaderboard(!showLeaderboard)}
              className="text-gray-600 hover:text-gray-800 underline transition-colors"
            >
              {showLeaderboard ? 'Hide' : 'View'} Game Leaderboard 🎮
            </button>
          </div>
        </div>

        {showLeaderboard && (
          <div className="mt-8 bg-white/80 backdrop-blur rounded-xl shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 font-pixel text-sm">
              🏆 Top Players
            </h2>
            <Leaderboard limit={3} />
            <p className="mt-4 text-sm text-gray-600">
              RSVP to play and compete for the top spot!
            </p>
          </div>
        )}

        <div className="mt-16 text-4xl animate-bounce">
          💍❤️💍
        </div>
      </div>
    </div>
  )
}

export default Landing