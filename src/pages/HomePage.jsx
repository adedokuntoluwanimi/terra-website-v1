import { Link } from 'react-router-dom'
import { ArrowRight, Layers, Shield, Activity, Database } from 'lucide-react'

function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section bg-white border-b border-terra-200">
        <div className="container-content">
          <div className="max-w-3xl">
            <h1 className="text-terra-900 mb-6">
              Physics-driven geophysical intelligence
            </h1>
            <p className="text-xl text-terra-600 mb-8 leading-relaxed">
              TerraCode Analytics develops GAIA, a geophysical inference platform that combines 
              physics-based models with data-driven enhancement. Professional tools for 
              subsurface interpretation, built for auditability and scientific rigor.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/methods" className="btn-primary">
                Explore Methods
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link to="/platform" className="btn-secondary">
                Learn About GAIA
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What is GAIA Section */}
      <section className="section">
        <div className="container-content">
          <div className="section-header max-w-2xl">
            <h2 className="text-terra-900 mb-4">The GAIA Platform</h2>
            <p className="text-lg text-terra-600">
              GAIA is the shared inference engine that powers all Terracode geophysical applications. 
              Each method-specific application operates independently, connected by common principles 
              of transparency, uncertainty quantification, and physics-first design.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card">
              <div className="w-10 h-10 bg-terra-100 rounded-lg flex items-center justify-center mb-4">
                <Layers className="w-5 h-5 text-terra-700" />
              </div>
              <h4 className="text-lg font-semibold text-terra-900 mb-2">Hybrid Inference</h4>
              <p className="text-terra-600 text-sm">
                Physics-based models enhanced by machine learning. Defaults prioritize robustness 
                and interpretability over speed.
              </p>
            </div>

            <div className="card">
              <div className="w-10 h-10 bg-terra-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-5 h-5 text-terra-700" />
              </div>
              <h4 className="text-lg font-semibold text-terra-900 mb-2">Full Auditability</h4>
              <p className="text-terra-600 text-sm">
                Every processing step is logged and traceable. Configuration choices are 
                explicit and recorded for reproducibility.
              </p>
            </div>

            <div className="card">
              <div className="w-10 h-10 bg-terra-100 rounded-lg flex items-center justify-center mb-4">
                <Activity className="w-5 h-5 text-terra-700" />
              </div>
              <h4 className="text-lg font-semibold text-terra-900 mb-2">Uncertainty Quantification</h4>
              <p className="text-terra-600 text-sm">
                All outputs include uncertainty context. Results are estimates with confidence 
                bounds, not automated decisions.
              </p>
            </div>

            <div className="card">
              <div className="w-10 h-10 bg-terra-100 rounded-lg flex items-center justify-center mb-4">
                <Database className="w-5 h-5 text-terra-700" />
              </div>
              <h4 className="text-lg font-semibold text-terra-900 mb-2">Global Reference Data</h4>
              <p className="text-terra-600 text-sm">
                Integration with authoritative geophysical reference datasets for corrections 
                and regional context.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Methods Preview Section */}
      <section className="section bg-white border-y border-terra-200">
        <div className="container-content">
          <div className="section-header">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <h2 className="text-terra-900 mb-4">GAIA-Powered Methods</h2>
                <p className="text-lg text-terra-600 max-w-2xl">
                  Each geophysical method is implemented as an independent application with its own 
                  workflow, constraints, and subscription. Select the methods that match your work.
                </p>
              </div>
              <Link to="/methods" className="btn-secondary shrink-0">
                View All Methods
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* GAIA-Magnetics */}
            <div className="card hover:border-terra-300 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-sm text-terra-500">MAGNETICS</span>
                <span className="status-live">Live</span>
              </div>
              <h3 className="text-xl font-semibold text-terra-900 mb-2">GAIA-Magnetics</h3>
              <p className="text-terra-600 mb-4">
                Physics-driven magnetic data interpretation and processing with hybrid inference, 
                corrections, and uncertainty quantification.
              </p>
              <Link 
                to="/methods/gaia-magnetics" 
                className="text-accent hover:text-accent-dark font-medium inline-flex items-center gap-1"
              >
                View Details <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* GAIA-Gravity */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-sm text-terra-500">GRAVITY</span>
                <span className="status-coming">Coming Soon</span>
              </div>
              <h3 className="text-xl font-semibold text-terra-900 mb-2">GAIA-Gravity</h3>
              <p className="text-terra-600 mb-4">
                Gravity data processing and interpretation with terrain corrections, Bouguer anomaly 
                computation, and regional-residual separation.
              </p>
              <Link 
                to="/methods/gaia-gravity" 
                className="text-terra-500 font-medium inline-flex items-center gap-1"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* GAIA-IP */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-sm text-terra-500">INDUCED POLARIZATION</span>
                <span className="status-planned">Planned</span>
              </div>
              <h3 className="text-xl font-semibold text-terra-900 mb-2">GAIA-IP</h3>
              <p className="text-terra-600 mb-4">
                Advanced induced polarization data processing and inversion for mineral exploration 
                and environmental applications.
              </p>
              <span className="text-terra-400 font-medium">In Development</span>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="section">
        <div className="container-content">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-terra-900 mb-6">Built for Professional Use</h2>
            <p className="text-lg text-terra-600 mb-8">
              GAIA applications are designed for practicing geophysicists and geoscientists who 
              require transparent, auditable processing. Every output includes uncertainty context. 
              Every configuration choice is explicit. Results support professional interpretation—they 
              do not replace it.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/company" className="btn-secondary">
                About Terracode
              </Link>
              <Link to="/pricing" className="btn-secondary">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
