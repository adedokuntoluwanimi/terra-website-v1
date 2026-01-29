import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { gaiaApps } from '../contexts/CartContext'

function PricingPage() {
  const liveApps = Object.values(gaiaApps).filter(app => app.status === 'live')

  return (
    <div>
      {/* Hero Section */}
      <section className="section bg-white border-b border-terra-200">
        <div className="container-content">
          <div className="max-w-3xl">
            <h1 className="text-terra-900 mb-6">Pricing</h1>
            <p className="text-xl text-terra-600 leading-relaxed">
              Each GAIA application is priced independently with clear tier structures. 
              Subscriptions are time-bound and app-specific. No hidden fees, no usage-based 
              surprises.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Philosophy */}
      <section className="section border-b border-terra-200">
        <div className="container-content">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="card">
              <h3 className="text-lg font-semibold text-terra-900 mb-2">App-Scoped Pricing</h3>
              <p className="text-terra-600 text-sm">
                Each GAIA application has its own pricing. There is no global GAIA subscription. 
                You pay only for the methods you need.
              </p>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold text-terra-900 mb-2">Independent Subscriptions</h3>
              <p className="text-terra-600 text-sm">
                Each application subscription runs independently. Renewing or canceling one 
                app does not affect others.
              </p>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold text-terra-900 mb-2">Tiers = Scope, Not Quality</h3>
              <p className="text-terra-600 text-sm">
                Higher tiers grant more control and broader input constraints. All tiers 
                produce results with equivalent scientific validity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tables by App */}
      {liveApps.map(app => (
        <section key={app.id} className="section border-b border-terra-200">
          <div className="container-content">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-semibold text-terra-900">{app.name}</h2>
                <span className="status-live">Live</span>
              </div>
              <p className="text-terra-600">{app.shortDescription}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {Object.entries(app.tiers).map(([tierId, tier]) => (
                <div 
                  key={tierId} 
                  className={`card ${tierId === 'pro' ? 'border-accent' : ''}`}
                >
                  {tierId === 'pro' && (
                    <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded mb-4">
                      Most Selected
                    </span>
                  )}
                  
                  <h3 className="text-xl font-semibold text-terra-900 mb-2">
                    {tier.name}
                  </h3>
                  
                  <div className="mb-4">
                    {tier.price ? (
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-terra-900">
                          ${tier.price}
                        </span>
                        <span className="text-terra-500">/{tier.period}</span>
                      </div>
                    ) : (
                      <span className="text-2xl font-semibold text-terra-900">
                        Contact Us
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-terra-600 mb-6">
                    {tier.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    {tier.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-status-live shrink-0 mt-0.5" />
                        <span className="text-terra-600">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-terra-100 pt-4 mb-6">
                    <p className="text-xs text-terra-500 font-medium mb-2">Limits:</p>
                    <ul className="space-y-1">
                      {tier.limits.map((limit, i) => (
                        <li key={i} className="text-xs text-terra-500">{limit}</li>
                      ))}
                    </ul>
                  </div>

                  {tier.price ? (
                    <Link 
                      to={`/methods/${app.id}`}
                      className={`btn w-full ${tierId === 'pro' ? 'btn-primary' : 'btn-secondary'}`}
                    >
                      Select {tier.name}
                    </Link>
                  ) : (
                    <Link 
                      to="/contact"
                      className="btn-secondary w-full"
                    >
                      Contact Sales
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Multi-App Purchase */}
      <section className="section bg-white">
        <div className="container-content">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-semibold text-terra-900 mb-4">
              Multi-Application Purchase
            </h2>
            <div className="space-y-4 text-terra-600">
              <p>
                You can select and purchase multiple GAIA applications in a single checkout. 
                Each application is processed as a distinct subscription with its own tier, 
                billing cycle, and access URL.
              </p>
              <p>
                Combined checkout does not create a bundle—applications remain independent. 
                If one subscription expires, others continue unaffected. Renewal and 
                cancellation are handled per application.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Access & Renewal */}
      <section className="section border-t border-terra-200">
        <div className="container-content">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-semibold text-terra-900 mb-4">
                Access Delivery
              </h2>
              <div className="space-y-4 text-terra-600">
                <p>
                  After successful payment, you receive a distinct access URL for each 
                  purchased application. Access is time-bound to your subscription period.
                </p>
                <p>
                  Login authenticates your identity. Subscription validity determines 
                  whether you can access each application. Authentication alone does not 
                  grant access—a valid subscription is required.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-terra-900 mb-4">
                Renewal & Expiry
              </h2>
              <div className="space-y-4 text-terra-600">
                <p>
                  Subscriptions expire if not renewed. Expired applications block access 
                  but do not delete your data or configuration. Renewal restores full 
                  access immediately.
                </p>
                <p>
                  You can renew individual applications independently. There is no 
                  requirement to maintain all subscriptions simultaneously.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise CTA */}
      <section className="section bg-terra-900 text-white">
        <div className="container-content text-center">
          <h2 className="text-white mb-4">Enterprise Requirements?</h2>
          <p className="text-terra-300 mb-8 max-w-2xl mx-auto">
            For institutional deployments, custom limits, dedicated infrastructure, 
            or compliance requirements, contact us to discuss enterprise options.
          </p>
          <Link to="/contact" className="btn bg-white text-terra-900 hover:bg-terra-100">
            Contact Sales
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default PricingPage
