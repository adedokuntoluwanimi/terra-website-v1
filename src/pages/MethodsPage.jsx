import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { gaiaApps } from '../contexts/CartContext'

function MethodsPage() {
  const methods = Object.values(gaiaApps)

  const getStatusBadge = (status) => {
    switch (status) {
      case 'live':
        return <span className="status-live">Live</span>
      case 'coming-soon':
        return <span className="status-coming">Coming Soon</span>
      case 'planned':
        return <span className="status-planned">Planned</span>
      default:
        return null
    }
  }

  const getMethodCategory = (id) => {
    const categories = {
      'gaia-magnetics': 'MAGNETICS',
      'gaia-gravity': 'GRAVITY',
      'gaia-ip': 'INDUCED POLARIZATION',
      'gaia-em': 'ELECTROMAGNETICS'
    }
    return categories[id] || 'GEOPHYSICS'
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="section bg-white border-b border-terra-200">
        <div className="container-content">
          <div className="max-w-3xl">
            <p className="text-sm font-mono text-terra-500 mb-4">GAIA APPLICATIONS</p>
            <h1 className="text-terra-900 mb-6">Geophysical Methods</h1>
            <p className="text-xl text-terra-600 leading-relaxed">
              Each GAIA application addresses a specific geophysical method with dedicated 
              workflows, constraints, and outputs. Select methods based on your data and 
              interpretation needs. Each application is subscribed to independently.
            </p>
          </div>
        </div>
      </section>

      {/* Status Legend */}
      <section className="py-6 border-b border-terra-200">
        <div className="container-content">
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <span className="text-terra-600">Status indicators:</span>
            <div className="flex items-center gap-2">
              <span className="status-live">Live</span>
              <span className="text-terra-600">Available for purchase</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="status-coming">Coming Soon</span>
              <span className="text-terra-600">In development</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="status-planned">Planned</span>
              <span className="text-terra-600">On roadmap</span>
            </div>
          </div>
        </div>
      </section>

      {/* Methods Grid */}
      <section className="section">
        <div className="container-content">
          <div className="grid md:grid-cols-2 gap-6">
            {methods.map(method => (
              <div 
                key={method.id}
                className={`card ${method.status === 'live' ? 'hover:border-terra-400' : ''} transition-colors`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-sm text-terra-500">
                    {getMethodCategory(method.id)}
                  </span>
                  {getStatusBadge(method.status)}
                </div>

                <h3 className="text-2xl font-semibold text-terra-900 mb-3">
                  {method.name}
                </h3>

                <p className="text-terra-600 mb-4">
                  {method.shortDescription}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-medium text-terra-700 mb-2">Applicable use cases:</h4>
                  <ul className="text-sm text-terra-600 space-y-1">
                    {method.useCases.slice(0, 3).map((useCase, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-terra-400 mt-1">•</span>
                        {useCase}
                      </li>
                    ))}
                  </ul>
                </div>

                {method.status === 'live' ? (
                  <Link 
                    to={`/methods/${method.id}`}
                    className="btn-primary w-full"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                ) : method.status === 'coming-soon' ? (
                  <Link 
                    to={`/methods/${method.id}`}
                    className="btn-secondary w-full"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                ) : (
                  <span className="btn w-full bg-terra-100 text-terra-500 cursor-not-allowed">
                    In Development
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-App Note */}
      <section className="section bg-white border-t border-terra-200">
        <div className="container-content">
          <div className="max-w-3xl">
            <h2 className="text-terra-900 mb-4">Multi-Application Selection</h2>
            <div className="space-y-4 text-terra-600">
              <p>
                You can select and purchase multiple GAIA applications in a single transaction. 
                Each application maintains its own subscription, tier, and access lifecycle. 
                Purchasing one method does not grant access to others.
              </p>
              <p>
                After purchase, you receive a distinct access URL for each application. 
                Applications operate independently—expiration of one subscription does not 
                affect access to others.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default MethodsPage
