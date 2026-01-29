import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

function CompanyPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section bg-white border-b border-terra-200">
        <div className="container-content">
          <div className="max-w-3xl">
            <h1 className="text-terra-900 mb-6">About Terracode Analytics</h1>
            <p className="text-xl text-terra-600 leading-relaxed">
              We build geophysical intelligence software grounded in physics, designed for 
              transparency, and built to support—not replace—professional interpretation.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section">
        <div className="container-content">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <h2 className="text-terra-900 mb-6">Our Approach</h2>
              <div className="space-y-4 text-terra-600">
                <p>
                  Terracode Analytics was founded on a simple observation: geophysical processing 
                  software often obscures more than it reveals. Black-box algorithms, hidden 
                  parameters, and opaque uncertainty handling make it difficult for professionals 
                  to trust or audit their results.
                </p>
                <p>
                  We built GAIA to address this directly. Every processing step is logged. Every 
                  default is documented and adjustable. Every output includes uncertainty context. 
                  The goal is not automation—it is augmentation of professional judgment with 
                  tools that can be understood and verified.
                </p>
                <p>
                  Our platform combines physics-based forward models with data-driven enhancement, 
                  but always with the physics taking precedence. Machine learning components are 
                  constrained to operate within physically plausible bounds. The result is inference 
                  that is both robust and interpretable.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-terra-900 mb-6">Technical Philosophy</h2>
              <div className="space-y-6">
                <div className="card">
                  <h4 className="font-semibold text-terra-900 mb-2">Physics First</h4>
                  <p className="text-terra-600 text-sm">
                    All inference begins with physics-based models. Data-driven components enhance 
                    and refine, but never override, the physical constraints of the problem.
                  </p>
                </div>

                <div className="card">
                  <h4 className="font-semibold text-terra-900 mb-2">Explicit Configuration</h4>
                  <p className="text-terra-600 text-sm">
                    Users see and control their processing parameters. Defaults exist for convenience, 
                    but they are documented and overridable. Nothing is hidden.
                  </p>
                </div>

                <div className="card">
                  <h4 className="font-semibold text-terra-900 mb-2">Uncertainty as Standard</h4>
                  <p className="text-terra-600 text-sm">
                    Every output carries uncertainty estimates. Results are presented as distributions 
                    or bounds, not point estimates without context.
                  </p>
                </div>

                <div className="card">
                  <h4 className="font-semibold text-terra-900 mb-2">Batch Processing by Design</h4>
                  <p className="text-terra-600 text-sm">
                    GAIA processes complete datasets, not interactive queries. This ensures consistent, 
                    reproducible results suitable for professional deliverables.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Professionals Section */}
      <section className="section bg-white border-y border-terra-200">
        <div className="container-content">
          <div className="max-w-3xl">
            <h2 className="text-terra-900 mb-6">Built for Professionals</h2>
            <div className="space-y-4 text-terra-600">
              <p>
                Our primary users are applied geophysicists, geoscientists, and consultants who 
                need processing tools they can trust and defend. They work in exploration, 
                engineering, environmental assessment, and research contexts where results 
                must withstand scrutiny.
              </p>
              <p>
                We do not simplify geophysics for non-technical audiences. We do not promise 
                automated interpretation or "AI-powered insights" that bypass professional 
                judgment. Our tools assume baseline familiarity with geophysical principles 
                and provide the control and transparency that experienced practitioners expect.
              </p>
              <p>
                Every GAIA application is designed to support, not replace, the interpretive 
                work that defines professional geophysical practice. Results are starting points 
                for analysis, not endpoints.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Readiness */}
      <section className="section">
        <div className="container-content">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-terra-900 mb-6">Institutional Readiness</h2>
              <div className="space-y-4 text-terra-600">
                <p>
                  Terracode Analytics is structured for long-term professional relationships. 
                  We maintain stable APIs, documented data formats, and predictable subscription 
                  models that institutional users can plan around.
                </p>
                <p>
                  Our pricing is transparent and app-scoped. There are no hidden fees, no 
                  usage-based surprises, and no bundling that obscures what you're paying for. 
                  Each GAIA application is an independent product with its own subscription, 
                  limits, and lifecycle.
                </p>
                <p>
                  For enterprise deployments, we offer dedicated infrastructure, custom limits, 
                  and audit logging that meets institutional compliance requirements.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="card">
                <h4 className="font-semibold text-terra-900 mb-2">Stable Interfaces</h4>
                <p className="text-terra-600 text-sm">
                  APIs and data formats are versioned and maintained. Breaking changes are 
                  announced with migration paths.
                </p>
              </div>
              <div className="card">
                <h4 className="font-semibold text-terra-900 mb-2">Transparent Pricing</h4>
                <p className="text-terra-600 text-sm">
                  Per-app subscriptions with clear tier definitions. No usage-based billing 
                  surprises or hidden compute charges.
                </p>
              </div>
              <div className="card">
                <h4 className="font-semibold text-terra-900 mb-2">Compliance Support</h4>
                <p className="text-terra-600 text-sm">
                  Audit logging, data residency options, and enterprise security features 
                  available for institutional deployments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-terra-900 text-white">
        <div className="container-content text-center">
          <h2 className="text-white mb-4">Ready to explore GAIA?</h2>
          <p className="text-terra-300 mb-8 max-w-2xl mx-auto">
            Learn more about the platform architecture, browse available methods, or 
            get in touch to discuss institutional requirements.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/platform" className="btn bg-white text-terra-900 hover:bg-terra-100">
              GAIA Platform
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <Link to="/contact" className="btn border border-terra-600 text-white hover:bg-terra-800">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CompanyPage
