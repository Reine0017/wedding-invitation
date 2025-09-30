import { useState } from 'react'
import { saveGuestRSVP } from '../../lib/supabase'

function RSVPForm({ onNavigate }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    attending: null,
    attending_solemnisation: null,
    main_choice: '',
    plus_one: null,
    plus_one_main_choice: '',
    dietary_restrictions: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (playGame = true) => {
    setError('')
    
    // Validation
    if (!formData.name) {
      setError('Please enter your name')
      return
    }
    if (formData.attending === null) {
      setError('Please indicate if you are attending')
      return
    }
    if (formData.attending && !formData.main_choice) {
      setError('Please select your main course')
      return
    }
    if (formData.plus_one && !formData.plus_one_main_choice) {
      setError('Please select main course for your plus one')
      return
    }

    setLoading(true)
    try {
      const savedGuest = await saveGuestRSVP(formData)
      if (playGame) {
        onNavigate('game', savedGuest)
      } else {
        onNavigate('thankyou', savedGuest)
      }
    } catch (err) {
      setError('Failed to save RSVP. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
            Wedding RSVP
          </h1>
          <p className="text-gray-600">Ran & Ryan • 7th February 2026</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Wedding Programme</h2>
          <div className="space-y-2 text-gray-700">
            <div className="flex items-start">
              <span className="font-semibold w-24">5:30 PM</span>
              <span>Yummy appetisers and light treats</span>
            </div>
            <div className="flex items-start">
              <span className="font-semibold w-24">6:00 PM</span>
              <span>Solemnisation, wedding vows, hopefully Ryan cries, exchange rings, nice pics</span>
            </div>
            <div className="flex items-start">
              <span className="font-semibold w-24">7:00 PM</span>
              <span>Dinner at restaurant with drinks, maybe cake</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t">
            <p className="text-gray-700">📍 Venue: 1-Alfaro, Singapore</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">Your Details</h2>
          
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wedding-gold focus:border-transparent"
                placeholder="Enter your full name"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wedding-gold focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone (Optional)
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wedding-gold focus:border-transparent"
                  placeholder="+65 1234 5678"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Will you be attending the wedding? *
              </label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => handleChange('attending', true)}
                  className={`px-6 py-2 rounded-lg border-2 transition-all ${
                    formData.attending === true 
                      ? 'border-wedding-gold bg-wedding-gold text-white' 
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  Yes, I'll be there! 🎉
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('attending', false)}
                  className={`px-6 py-2 rounded-lg border-2 transition-all ${
                    formData.attending === false 
                      ? 'border-gray-600 bg-gray-600 text-white' 
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  No, can't make it 😢
                </button>
              </div>
            </div>

            {/* Conditional questions if attending */}
            {formData.attending && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Choice of main course * (other dishes are pre-selected)
                  </label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => handleChange('main_choice', 'beef')}
                      className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                        formData.main_choice === 'beef' 
                          ? 'border-wedding-gold bg-wedding-gold/10' 
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      🥩 Roasted Angus Beef Tenderloin
                    </button>
                    <button
                      type="button"
                      onClick={() => handleChange('main_choice', 'pork')}
                      className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                        formData.main_choice === 'pork' 
                          ? 'border-wedding-gold bg-wedding-gold/10' 
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      🍖 Wood-Fire Grilled Iberico Black Hog
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Will you be bringing a plus one?
                  </label>
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => handleChange('plus_one', true)}
                      className={`px-6 py-2 rounded-lg border-2 transition-all ${
                        formData.plus_one === true 
                          ? 'border-wedding-gold bg-wedding-gold text-white' 
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => handleChange('plus_one', false)}
                      className={`px-6 py-2 rounded-lg border-2 transition-all ${
                        formData.plus_one === false 
                          ? 'border-gray-600 bg-gray-600 text-white' 
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>

                {formData.plus_one && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Plus one's choice of main course *
                    </label>
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => handleChange('plus_one_main_choice', 'beef')}
                        className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                          formData.plus_one_main_choice === 'beef' 
                            ? 'border-wedding-gold bg-wedding-gold/10' 
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        🥩 Beef
                      </button>
                      <button
                        type="button"
                        onClick={() => handleChange('plus_one_main_choice', 'pork')}
                        className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                          formData.plus_one_main_choice === 'pork' 
                            ? 'border-wedding-gold bg-wedding-gold/10' 
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        🍖 Pork
                      </button>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Any dietary restrictions?
                  </label>
                  <textarea
                    value={formData.dietary_restrictions}
                    onChange={(e) => handleChange('dietary_restrictions', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wedding-gold focus:border-transparent"
                    rows="3"
                    placeholder="Please let us know about any allergies or dietary requirements..."
                  />
                </div>
              </>
            )}

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => handleSubmit(true)}
                disabled={loading}
                className="flex-1 px-6 py-3 bg-wedding-gold text-white font-semibold rounded-lg hover:bg-yellow-600 transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Saving...' : 'Submit & Play Game 🎮'}
              </button>
              <button
                onClick={() => handleSubmit(false)}
                disabled={loading}
                className="flex-1 px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Saving...' : 'Just Submit'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RSVPForm