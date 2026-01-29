import { useState } from 'react'
import { X, Mail, Loader2 } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

function AuthModal() {
  const { 
    authMode, 
    setAuthMode, 
    closeAuthModal, 
    signInWithGoogle, 
    signInWithApple,
    signInWithEmail,
    signUpWithEmail,
    resetPassword
  } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [resetSent, setResetSent] = useState(false)
  const [showResetForm, setShowResetForm] = useState(false)

  const isSignUp = authMode === 'signup'

  const handleEmailAuth = async (e) => {
    e.preventDefault()
    setError('')

    if (isSignUp && password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    const result = isSignUp 
      ? await signUpWithEmail(email, password)
      : await signInWithEmail(email, password)
    
    if (!result.success) {
      setError(result.error)
    }
    setLoading(false)
  }

  const handleGoogleAuth = async () => {
    setError('')
    setLoading(true)
    const result = await signInWithGoogle()
    if (!result.success) {
      setError(result.error)
    }
    setLoading(false)
  }

  const handleAppleAuth = async () => {
    setError('')
    setLoading(true)
    const result = await signInWithApple()
    if (!result.success) {
      setError(result.error)
    }
    setLoading(false)
  }

  const handlePasswordReset = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const result = await resetPassword(email)
    if (result.success) {
      setResetSent(true)
    } else {
      setError(result.error)
    }
    setLoading(false)
  }

  const switchMode = () => {
    setAuthMode(isSignUp ? 'signin' : 'signup')
    setError('')
    setShowResetForm(false)
    setResetSent(false)
  }

  return (
    <div className="modal-overlay" onClick={closeAuthModal}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-terra-200">
          <h2 className="text-xl font-semibold text-terra-900">
            {showResetForm ? 'Reset Password' : isSignUp ? 'Create Account' : 'Sign In'}
          </h2>
          <button
            onClick={closeAuthModal}
            className="p-2 text-terra-500 hover:text-terra-700 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {showResetForm ? (
            // Password Reset Form
            <div>
              {resetSent ? (
                <div className="text-center py-4">
                  <div className="w-12 h-12 bg-status-live/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-6 h-6 text-status-live" />
                  </div>
                  <p className="text-terra-700 mb-4">
                    Password reset email sent to <strong>{email}</strong>
                  </p>
                  <button
                    onClick={() => {
                      setShowResetForm(false)
                      setResetSent(false)
                    }}
                    className="text-accent hover:text-accent-dark font-medium"
                  >
                    Return to sign in
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePasswordReset}>
                  <p className="text-sm text-terra-600 mb-4">
                    Enter your email address and we'll send you a link to reset your password.
                  </p>
                  <div className="mb-4">
                    <label htmlFor="reset-email" className="label">Email</label>
                    <input
                      id="reset-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="input"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  {error && (
                    <p className="text-sm text-red-600 mb-4">{error}</p>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full mb-4"
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send Reset Link'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowResetForm(false)}
                    className="text-sm text-terra-600 hover:text-terra-900 w-full text-center"
                  >
                    Back to sign in
                  </button>
                </form>
              )}
            </div>
          ) : (
            // Sign In / Sign Up Form
            <div>
              {/* Social Auth Buttons */}
              <div className="space-y-3 mb-6">
                <button
                  onClick={handleGoogleAuth}
                  disabled={loading}
                  className="btn-secondary w-full flex items-center justify-center gap-3"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Continue with Google
                </button>

                <button
                  onClick={handleAppleAuth}
                  disabled={loading}
                  className="btn-secondary w-full flex items-center justify-center gap-3"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                  Continue with Apple
                </button>
              </div>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-terra-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-terra-500">or</span>
                </div>
              </div>

              {/* Email Form */}
              <form onSubmit={handleEmailAuth}>
                <div className="mb-4">
                  <label htmlFor="email" className="label">Email</label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="password" className="label">Password</label>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input"
                    placeholder="••••••••"
                    required
                    minLength={6}
                  />
                </div>

                {isSignUp && (
                  <div className="mb-4">
                    <label htmlFor="confirm-password" className="label">Confirm Password</label>
                    <input
                      id="confirm-password"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="input"
                      placeholder="••••••••"
                      required
                      minLength={6}
                    />
                  </div>
                )}

                {error && (
                  <p className="text-sm text-red-600 mb-4">{error}</p>
                )}

                {!isSignUp && (
                  <button
                    type="button"
                    onClick={() => setShowResetForm(true)}
                    className="text-sm text-accent hover:text-accent-dark mb-4 block"
                  >
                    Forgot password?
                  </button>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    isSignUp ? 'Create Account' : 'Sign In'
                  )}
                </button>
              </form>

              {/* Switch mode */}
              <p className="text-sm text-center text-terra-600 mt-6">
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button
                  onClick={switchMode}
                  className="text-accent hover:text-accent-dark font-medium"
                >
                  {isSignUp ? 'Sign in' : 'Create one'}
                </button>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AuthModal
