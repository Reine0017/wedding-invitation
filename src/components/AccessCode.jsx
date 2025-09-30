import { useState } from 'react'
import { signInWithEmail } from '../../lib/supabase'

function AccessCode({ onSuccess }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(false)
    
    try {
      const { data, error: authError } = await signInWithEmail(code)
      
      if (authError) {
        setError(true)
        setAttempts(prev => prev + 1)
        setCode('')
        
        // Reset error after 3 seconds
        setTimeout(() => setError(false), 3000)
      } else {
        // Successfully authenticated
        onSuccess()
      }
    } catch (err) {
      setError(true)
      setAttempts(prev => prev + 1)
      setCode('')
      setTimeout(() => setError(false), 3000)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-wedding-pink/20 via-white to-wedding-sage/20 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10">
          <div className="text-center mb-8">
            <img 
              src="/coupleLogo.png" 
              alt="Ran & Ryan" 
              className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-4 rounded-full shadow-lg"
            />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2" 
                style={{ fontFamily: 'Playfair Display, serif' }}>
              Ran & Ryan
            </h1>
            <p className="text-gray-600">February 7, 2026</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
                Enter Access Code
              </label>
              <input
                id="code"
                type="password"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-wedding-gold focus:border-transparent transition-all
                  ${error ? 'border-red-500 shake' : 'border-gray-300'}`}
                placeholder="Enter your invitation code"
                autoComplete="off"
                autoFocus
                disabled={loading}
              />
            </div>

            {error && (
              <div className="text-red-600 text-sm text-center animate-fade-in">
                Invalid access code. Please try again.
                {attempts >= 3 && (
                  <p className="mt-1 text-xs">
                    Hint: Check your invitation email or message
                  </p>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-wedding-gold text-white font-semibold rounded-lg hover:bg-yellow-600 transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? 'Verifying...' : 'Enter Site'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            The access code was sent with your invitation
          </p>
        </div>
      </div>
    </div>
  )
}

export default AccessCode