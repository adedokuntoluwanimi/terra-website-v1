import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Check, Plus, Minus } from 'lucide-react'
import { gaiaApps, useCart } from '../contexts/CartContext'
import { useState } from 'react'

function MethodDetailPage() {
  const { methodId } = useParams()
  const navigate = useNavigate()
  const { addItem, removeItem, isInCart, getItemTier, updateTier } = useCart()
  
  const method = gaiaApps[methodId]
  const [selectedTier, setSelectedTier] = useState(getItemTier(methodId) || 'pro')

  if (!method) {
    return (
      <div className="section">
        <div className="container-content text-center">
          <h1 className="text-terra-900 mb-4">Method Not Found</h1>
          <p className="text-terra-600 mb-8">
            The requested method does not exist or has been removed.
          </p>
          <Link to="/methods" className="btn-primary">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Methods
          </Link>
        </div>
      </div>
    )
  }

  const isLive = method.status === 'live'
  const inCart = isInCart(methodId)

  const handleAddToCart = () => {
    if (isLive) {
      addItem(methodId, selectedTier)
    }
  }

  const handleRemoveFromCart = () => {
    removeItem(methodId)
  }

  const handleTierChange = (tierId) => {
    setSelectedTier(tierId)
    if (inCart) {
      updateTier(methodId, tierId)
    }
  }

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

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-white border-b border-terra-200">
        <div className="container-content py-4">
          <Link 
            to="/methods" 
            className="inline-flex items-center text-sm text-terra-600 hover:text-terra-900"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Methods
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="section bg-white border-b border-terra-200">
        <div className="container-content">
          <div className="flex items-center gap-4 mb-4">
            {getStatusBadge(method.status)}
            <span className="text-sm text-terra-500">Powered by GAIA</span>
          </div>
          <h1 className="text-terra-900 mb-6">{method.name}</h1>
          <p className="text-xl text-terra-600 leading-relaxed max-w-3xl">
            {method.description}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section">
        <div className="container-content">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left Column - Details */}
            <div className="lg:col-span-2 space-y-12">
              {/* Use Cases */}
              <div>
                <h2 className="text-2xl font-semibold text-terra-900 mb-4">
                  Applicable Use Cases
                </h2>
                <ul className="space-y-3">
                  {method.useCases.map((useCase, i) => (
                    <li key={i} className="flex items-start gap-3 text-terra-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-terra-400 mt-2 shrink-0" />
                      {useCase}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Input Requirements */}
              <div>
                <h2 className="text-2xl font-semibold text-terra-900 mb-4">
                  Input Requirements
                </h2>
                <p className="text-terra-600 mb-4">
                  {method.name} accepts the following input data:
                </p>
                <ul className="space-y-3">
                  {method.inputs.map((input, i) => (
                    <li key={i} className="flex items-start gap-3 text-terra-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-terra-400 mt-2 shrink-0" />
                      {input}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Output Products */}
              <div>
                <h2 className="text-2xl font-semibold text-terra-900 mb-4">
                  Output Products
                </h2>
                <p className="text-terra-600 mb-4">
                  Processing produces the following deliverables:
                </p>
                <ul className="space-y-3">
                  {method.outputs.map((output, i) => (
                    <li key={i} className="flex items-start gap-3 text-terra-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-status-live mt-2 shrink-0" />
                      {output}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Inference Approach */}
              <div>
                <h2 className="text-2xl font-semibold text-terra-900 mb-4">
                  Inference Approach
                </h2>
                <div className="space-y-4 text-terra-600">
                  <p>
                    {method.name} uses GAIA's hybrid inference engine, combining physics-based 
                    forward models with data-driven enhancement. The default configuration 
                    prioritizes robustness and interpretability over processing speed.
                  </p>
                  <p>
                    All inference components operate within physical constraints. Machine learning 
                    elements refine and enhance results but cannot override physics-based bounds. 
                    Users can view and adjust which inference components are active, with all 
                    configuration choices logged for auditability.
                  </p>
                  <p>
                    Outputs include uncertainty estimates that reflect both measurement uncertainty 
                    and model limitations. Results are presented as estimates with confidence 
                    context, not as automated decisions.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Tiers & Selection */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                {isLive && method.tiers ? (
                  <div className="card">
                    <h3 className="text-xl font-semibold text-terra-900 mb-6">
                      Select Subscription Tier
                    </h3>

                    {/* Tier Options */}
                    <div className="space-y-4 mb-6">
                      {Object.entries(method.tiers).map(([tierId, tier]) => (
                        <label 
                          key={tierId}
                          className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
                            selectedTier === tierId 
                              ? 'border-accent bg-accent/5' 
                              : 'border-terra-200 hover:border-terra-300'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <input
                              type="radio"
                              name="tier"
                              value={tierId}
                              checked={selectedTier === tierId}
                              onChange={() => handleTierChange(tierId)}
                              className="mt-1"
                            />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-semibold text-terra-900">
                                  {tier.name}
                                </span>
                                <span className="font-semibold text-terra-900">
                                  {tier.price ? `$${tier.price}` : 'Contact'}
                                  {tier.price && (
                                    <span className="text-sm text-terra-500 font-normal">
                                      /{tier.period}
                                    </span>
                                  )}
                                </span>
                              </div>
                              <p className="text-sm text-terra-600 mb-2">
                                {tier.description}
                              </p>
                              <ul className="text-xs text-terra-500 space-y-1">
                                {tier.features.slice(0, 3).map((feature, i) => (
                                  <li key={i} className="flex items-center gap-1">
                                    <Check className="w-3 h-3 text-status-live" />
                                    {feature}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>

                    {/* Add/Remove Button */}
                    {inCart ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-center gap-2 py-3 bg-status-live/10 text-status-live rounded-lg">
                          <Check className="w-5 h-5" />
                          <span className="font-medium">Added to Selection</span>
                        </div>
                        <button
                          onClick={handleRemoveFromCart}
                          className="btn-secondary w-full"
                        >
                          <Minus className="w-4 h-4 mr-2" />
                          Remove from Selection
                        </button>
                        <Link to="/checkout" className="btn-primary w-full">
                          Proceed to Checkout
                        </Link>
                      </div>
                    ) : (
                      <button
                        onClick={handleAddToCart}
                        className="btn-primary w-full"
                        disabled={selectedTier === 'enterprise'}
                      >
                        {selectedTier === 'enterprise' ? (
                          'Contact for Enterprise'
                        ) : (
                          <>
                            <Plus className="w-4 h-4 mr-2" />
                            Add {method.name}
                          </>
                        )}
                      </button>
                    )}

                    <p className="text-xs text-terra-500 text-center mt-4">
                      Subscription grants access to {method.name} only. 
                      Other GAIA applications require separate subscriptions.
                    </p>
                  </div>
                ) : (
                  <div className="card text-center">
                    {method.status === 'coming-soon' ? (
                      <>
                        <span className="status-coming mb-4 inline-block">Coming Soon</span>
                        <h3 className="text-xl font-semibold text-terra-900 mb-2">
                          {method.name}
                        </h3>
                        <p className="text-terra-600 mb-6">
                          This application is currently in development. Pricing and 
                          tier information will be available at launch.
                        </p>
                        <Link to="/contact" className="btn-secondary w-full">
                          Request Information
                        </Link>
                      </>
                    ) : (
                      <>
                        <span className="status-planned mb-4 inline-block">Planned</span>
                        <h3 className="text-xl font-semibold text-terra-900 mb-2">
                          {method.name}
                        </h3>
                        <p className="text-terra-600">
                          This application is on the development roadmap. 
                          No timeline is available at this time.
                        </p>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tier Details (Live methods only) */}
      {isLive && method.tiers && (
        <section className="section bg-white border-t border-terra-200">
          <div className="container-content">
            <h2 className="text-2xl font-semibold text-terra-900 mb-8">
              Tier Comparison
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-terra-200">
                    <th className="py-4 pr-4 font-semibold text-terra-900">Feature</th>
                    {Object.entries(method.tiers).map(([tierId, tier]) => (
                      <th key={tierId} className="py-4 px-4 font-semibold text-terra-900 text-center">
                        {tier.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-terra-100">
                    <td className="py-4 pr-4 text-terra-600">Monthly Price</td>
                    {Object.entries(method.tiers).map(([tierId, tier]) => (
                      <td key={tierId} className="py-4 px-4 text-center text-terra-900 font-medium">
                        {tier.price ? `$${tier.price}` : 'Contact'}
                      </td>
                    ))}
                  </tr>
                  {/* Features */}
                  {method.tiers.lite.features.map((_, index) => (
                    <tr key={index} className="border-b border-terra-100">
                      <td className="py-4 pr-4 text-terra-600">
                        {method.tiers.lite.features[index] || '—'}
                      </td>
                      {Object.entries(method.tiers).map(([tierId, tier]) => (
                        <td key={tierId} className="py-4 px-4 text-center">
                          {tier.features[index] ? (
                            <Check className="w-5 h-5 text-status-live mx-auto" />
                          ) : (
                            <span className="text-terra-300">—</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-sm text-terra-500 mt-6">
              Tiers represent scope and permission levels, not result quality. All tiers 
              use the same inference engine and produce outputs with equivalent scientific 
              validity within their defined constraints.
            </p>
          </div>
        </section>
      )}
    </div>
  )
}

export default MethodDetailPage
