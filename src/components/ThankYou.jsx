import { useState, useEffect } from 'react'
import Leaderboard from './LeaderBoard'

function ThankYou({ guestData, gameScore, onPlayAgain, onHome }) {
  const [showFullLeaderboard, setShowFullLeaderboard] = useState(false)

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-xl shadow-xl p-8 text-center mb-6">
          <div className="text-6xl mb-4">
            {guestData?.attending ? '🎊' : '💝'}
          </div>
          
          <h1 className="text-4xl font-bold text-gray-800 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Thank You{guestData?.name ? `, ${guestData.name}` : ''}!
          </h1>
          
          {guestData?.attending ? (
            <div className="space-y-3 text-gray-700">
              <p className="text-lg">
                We're so excited to celebrate with you! Please try to come on time :)
              </p>
              <div className="bg-wedding-pink/20 rounded-lg p-4 mt-4">
                <p className="font-semibold">Your RSVP Summary:</p>
                <div className="mt-2 text-left inline-block">
                  <p>✅ Attending the wedding</p>
                  {guestData.attending_solemnisation && <p>✅ Attending the solemnisation</p>}
                  <p>🍽️ Main course: {guestData.main_choice === 'beef' ? 'Beef' : 'Pork'}</p>
                  {guestData.plus_one && (
                    <p>👥 Plus one: {guestData.plus_one_main_choice === 'beef' ? 'Beef' : 'Pork'}</p>
                  )}
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Save the date: 7th February 2026 at 1-Alfaro, Singapore
              </p>
            </div>
          ) : (
            <div className="space-y-3 text-gray-700">
              <p className="text-lg">
                We'll miss you at our celebration, but we appreciate you letting us know!
              </p>
              <p className="text-gray-600">
                We hope to celebrate with you in spirit 💕
              </p>
            </div>
          )}
        </div>

        {gameScore > 0 && (
          <div className="bg-white rounded-xl shadow-xl p-6 text-center mb-6">
            <h2 className="text-2xl font-bold mb-2 font-pixel text-sm">
              🎮 Your Game Score
            </h2>
            <p className="text-4xl font-bold text-wedding-gold">{gameScore}</p>
            <button
              onClick={onPlayAgain}
              className="mt-4 px-6 py-2 bg-wedding-gold text-white rounded-full hover:bg-yellow-600 transition-all transform hover:scale-105"
            >
              Play Again
            </button>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-xl p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800 font-pixel text-sm">
              🏆 Leaderboard
            </h2>
            <button
              onClick={() => setShowFullLeaderboard(!showFullLeaderboard)}
              className="text-sm text-gray-600 hover:text-gray-800 underline"
            >
              {showFullLeaderboard ? 'Show Top 3' : 'Show Full Leaderboard'}
            </button>
          </div>
          <Leaderboard limit={showFullLeaderboard ? 10 : 3} />
          
          {!gameScore && guestData?.attending && (
            <div className="mt-4 text-center">
              <button
                onClick={onPlayAgain}
                className="px-6 py-2 bg-wedding-gold text-white rounded-full hover:bg-yellow-600 transition-all"
              >
                Play the Game! 🎮
              </button>
            </div>
          )}
        </div>

        <div className="text-center">
          <button
            onClick={onHome}
            className="px-8 py-3 bg-gray-600 text-white rounded-full hover:bg-gray-700 transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  )
}

export default ThankYou