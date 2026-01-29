import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Trash2, Loader2 } from 'lucide-react'
import { useCart, gaiaApps } from '../contexts/CartContext'
import { useAuth } from '../contexts/AuthContext'

function CheckoutPage() {
  const navigate = useNavigate()
  const { items, removeItem, updateTier, getTotal, clearCart, getCartDetails } = useCart()
  const { user, openAuthModal } = useAuth()
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')

  const cartDetails = getCartDetails()
  const total = getTotal()

  const handleCheckout = async () => {
    if (!user) {
      openAuthModal('signin')
      return
    }

    setProcessing(true)
    setError('')

    try {
      // Simulate payment processing
      // In production, this would integrate with Stripe or another payment provider
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // On success, clear cart and navigate to confirmation
      clearCart()
      navigate('/confirmation', { 
        state: { 
          items: cartDetails,
          total: total,
          timestamp: new Date().toISOString()
        }
      })
    } catch (err) {
      setError('Payment processing failed. Please try again.')
      setProcessing(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="section">
        <div className="container-content text-center">
          <h1 className="text-2xl font-semibold text-terra-900 mb-4">Your Selection is Empty</h1>
          <p className="text-terra-600 mb-8">
            You haven't selected any GAIA applications yet. Browse our methods to get started.
          </p>
          <Link to="/methods" className="btn-primary">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Browse Methods
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="bg-white border-b border-terra-200">
        <div className="container-content py-4">
          <Link 
            to="/methods" 
            className="inline-flex items-center text-sm text-terra-600 hover:text-terra-900"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Continue Browsing
          </Link>
        </div>
      </div>

      <section className="section">
        <div className="container-content">
          <h1 className="text-3xl font-semibold text-terra-900 mb-8">Checkout</h1>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-xl font-semibold text-terra-900">Selected Applications</h2>
              
              {cartDetails.map(item => (
                <div key={item.appId} className="card">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-terra-900 mb-1">
                        {item.app.name}
                      </h3>
                      <p className="text-sm text-terra-600 mb-4">
                        {item.app.shortDescription}
                      </p>

                      {/* Tier Selector */}
                      <div>
                        <label className="text-sm font-medium text-terra-700 mb-2 block">
                          Subscription Tier
                        </label>
                        <select
                          value={item.tierId}
                          onChange={(e) => updateTier(item.appId, e.target.value)}
                          className="input max-w-xs"
                        >
                          {Object.entries(item.app.tiers).map(([tierId, tier]) => (
                            <option key={tierId} value={tierId} disabled={!tier.price}>
                              {tier.name} - {tier.price ? `$${tier.price}/mo` : 'Contact'}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xl font-semibold text-terra-900 mb-2">
                        ${item.price}
                        <span className="text-sm text-terra-500 font-normal">/mo</span>
                      </div>
                      <button
                        onClick={() => removeItem(item.appId)}
                        className="text-sm text-red-600 hover:text-red-700 inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Important Notes */}
              <div className="bg-terra-50 border border-terra-200 rounded-lg p-6">
                <h3 className="font-semibold text-terra-900 mb-3">Important Information</h3>
                <ul className="space-y-2 text-sm text-terra-600">
                  <li className="flex items-start gap-2">
                    <span className="text-terra-400">•</span>
                    Each application subscription is independent with its own billing cycle.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-terra-400">•</span>
                    After payment, you will receive a distinct access URL for each application.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-terra-400">•</span>
                    Subscriptions are billed monthly and can be canceled at any time.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-terra-400">•</span>
                    Access is time-bound to your active subscription period.
                  </li>
                </ul>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="card sticky top-24">
                <h2 className="text-xl font-semibold text-terra-900 mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  {cartDetails.map(item => (
                    <div key={item.appId} className="flex justify-between text-sm">
                      <span className="text-terra-600">
                        {item.app.name} ({item.tier.name})
                      </span>
                      <span className="text-terra-900">${item.price}/mo</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-terra-200 pt-4 mb-6">
                  <div className="flex justify-between">
                    <span className="font-semibold text-terra-900">Total (monthly)</span>
                    <span className="text-xl font-bold text-terra-900">${total}</span>
                  </div>
                </div>

                {/* Auth Status */}
                {!user && (
                  <div className="bg-terra-50 border border-terra-200 rounded-lg p-4 mb-6">
                    <p className="text-sm text-terra-600 mb-3">
                      Sign in or create an account to complete your purchase.
                    </p>
                    <button
                      onClick={() => openAuthModal('signin')}
                      className="btn-secondary w-full text-sm"
                    >
                      Sign In to Continue
                    </button>
                  </div>
                )}

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                )}

                <button
                  onClick={handleCheckout}
                  disabled={processing || !user}
                  className="btn-primary w-full"
                >
                  {processing ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Processing...
                    </>
                  ) : (
                    `Complete Purchase - $${total}/mo`
                  )}
                </button>

                <p className="text-xs text-terra-500 text-center mt-4">
                  By completing this purchase, you agree to our Terms of Service 
                  and Privacy Policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CheckoutPage
