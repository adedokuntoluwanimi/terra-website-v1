import { useLocation, Link, Navigate } from 'react-router-dom'
import { CheckCircle, ExternalLink, ArrowRight } from 'lucide-react'

function ConfirmationPage() {
  const location = useLocation()
  const { items, total, timestamp } = location.state || {}

  // Redirect if accessed directly without state
  if (!items || !total) {
    return <Navigate to="/methods" replace />
  }

  const orderDate = new Date(timestamp).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  // Generate mock access URLs (in production, these would come from the backend)
  const getAccessUrl = (appId) => {
    const baseUrls = {
      'gaia-magnetics': 'https://magnetics.gaia.terracode.io',
      'gaia-gravity': 'https://gravity.gaia.terracode.io',
      'gaia-ip': 'https://ip.gaia.terracode.io',
      'gaia-em': 'https://em.gaia.terracode.io'
    }
    return baseUrls[appId] || '#'
  }

  return (
    <div className="section">
      <div className="container-content">
        <div className="max-w-2xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-status-live/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-status-live" />
            </div>
            <h1 className="text-3xl font-semibold text-terra-900 mb-4">
              Purchase Successful
            </h1>
            <p className="text-terra-600">
              Your GAIA application subscriptions are now active. 
              Access details have been sent to your email.
            </p>
          </div>

          {/* Order Details */}
          <div className="card mb-8">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-terra-200">
              <div>
                <p className="text-sm text-terra-500">Order Date</p>
                <p className="font-medium text-terra-900">{orderDate}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-terra-500">Monthly Total</p>
                <p className="text-xl font-bold text-terra-900">${total}</p>
              </div>
            </div>

            <h2 className="text-lg font-semibold text-terra-900 mb-4">
              Your Applications
            </h2>

            <div className="space-y-4">
              {items.map(item => (
                <div 
                  key={item.appId}
                  className="bg-terra-50 rounded-lg p-4"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="font-semibold text-terra-900">
                        {item.app.name}
                      </h3>
                      <p className="text-sm text-terra-600">
                        {item.tier.name} Tier — ${item.price}/month
                      </p>
                    </div>
                    <span className="status-live">Active</span>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-terra-200">
                    <div>
                      <p className="text-xs text-terra-500 mb-1">Access URL</p>
                      <code className="text-sm text-terra-700 font-mono">
                        {getAccessUrl(item.appId)}
                      </code>
                    </div>
                    <a
                      href={getAccessUrl(item.appId)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-sm py-2"
                    >
                      Open App
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Important Information */}
          <div className="card bg-terra-50 mb-8">
            <h2 className="text-lg font-semibold text-terra-900 mb-4">
              Important Information
            </h2>
            <ul className="space-y-3 text-sm text-terra-600">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-terra-400 mt-2 shrink-0" />
                Each application has its own access URL. Bookmark them for easy access.
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-terra-400 mt-2 shrink-0" />
                Your subscriptions are active immediately and will renew monthly.
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-terra-400 mt-2 shrink-0" />
                Login to applications using the same credentials you used for this purchase.
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-terra-400 mt-2 shrink-0" />
                Each application subscription is independent—manage them separately.
              </li>
            </ul>
          </div>

          {/* Next Steps */}
          <div className="text-center">
            <h2 className="text-lg font-semibold text-terra-900 mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-terra-600 mb-6">
              Access your applications using the links above, or explore more GAIA methods.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/methods" className="btn-secondary">
                Browse More Methods
              </Link>
              <Link to="/" className="btn-secondary">
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConfirmationPage
