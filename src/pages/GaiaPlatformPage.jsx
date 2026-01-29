import { Link } from 'react-router-dom'
import { ArrowRight, Cpu, GitBranch, BarChart3, Globe, Lock, FileCheck } from 'lucide-react'

function GaiaPlatformPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section bg-white border-b border-terra-200">
        <div className="container-content">
          <div className="max-w-3xl">
            <p className="text-sm font-mono text-terra-500 mb-4">THE PLATFORM</p>
            <h1 className="text-terra-900 mb-6">GAIA Inference Engine</h1>
            <p className="text-xl text-terra-600 leading-relaxed">
              GAIA is the shared geophysical inference platform that powers all Terracode 
              applications. It provides core processing logic, physics-based defaults, 
              machine learning integration, and uncertainty quantification across every 
              supported method.
            </p>
          </div>
        </div>
      </section>

      {/* Architecture Overview */}
      <section className="section">
        <div className="container-content">
          <div className="section-header max-w-2xl">
            <h2 className="text-terra-900 mb-4">Platform Architecture</h2>
            <p className="text-lg text-terra-600">
              GAIA operates as infrastructure beneath method-specific applications. Users 
              interact with GAIA through dedicated apps like GAIA-Magnetics or GAIA-Gravity, 
              each tailored to a specific geophysical method while sharing common inference 
              principles.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="card text-center">
              <div className="w-12 h-12 bg-terra-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Cpu className="w-6 h-6 text-terra-700" />
              </div>
              <h4 className="font-semibold text-terra-900 mb-2">Inference Core</h4>
              <p className="text-terra-600 text-sm">
                Shared processing logic for forward modeling, inversion, and interpolation 
                across all geophysical methods.
              </p>
            </div>

            <div className="card text-center">
              <div className="w-12 h-12 bg-terra-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <GitBranch className="w-6 h-6 text-terra-700" />
              </div>
              <h4 className="font-semibold text-terra-900 mb-2">Method Applications</h4>
              <p className="text-terra-600 text-sm">
                Independent applications for each geophysical method, with method-specific 
                workflows, constraints, and outputs.
              </p>
            </div>

            <div className="card text-center">
              <div className="w-12 h-12 bg-terra-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Globe className="w-6 h-6 text-terra-700" />
              </div>
              <h4 className="font-semibold text-terra-900 mb-2">Reference Data</h4>
              <p className="text-terra-600 text-sm">
                Integration with global geophysical reference datasets for corrections, 
                regional models, and contextual enhancement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Design Principles */}
      <section className="section bg-white border-y border-terra-200">
        <div className="container-content">
          <div className="section-header max-w-2xl">
            <h2 className="text-terra-900 mb-4">Design Principles</h2>
            <p className="text-lg text-terra-600">
              Every component of GAIA is built around core principles that prioritize 
              scientific rigor, transparency, and professional utility over convenience 
              or automation.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-terra-900 mb-3">Physics-Based Foundation</h3>
                <p className="text-terra-600">
                  All inference begins with physics-based forward models appropriate to the 
                  geophysical method. These models encode the fundamental relationships between 
                  subsurface properties and measured responses. Machine learning components 
                  operate within physical constraints—they can refine and enhance, but never 
                  contradict, the underlying physics.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-terra-900 mb-3">Hybrid Inference</h3>
                <p className="text-terra-600">
                  GAIA combines deterministic physics with data-driven enhancement. For example, 
                  correction algorithms may use physics to compute theoretical values while ML 
                  components learn systematic residuals from high-quality reference data. The 
                  result is inference that is both principled and adaptive.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-terra-900 mb-3">Batch Processing</h3>
                <p className="text-terra-600">
                  GAIA processes complete datasets as batch operations, not interactive queries. 
                  This ensures that results are consistent, reproducible, and suitable for 
                  professional deliverables. Processing time varies with data volume, but 
                  outcomes do not depend on session state or interactive choices.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-terra-900 mb-3">Default Configuration</h3>
                <p className="text-terra-600">
                  Every GAIA application provides a default inference configuration that 
                  represents recommended practice for typical use cases. These defaults are 
                  conservative, prioritizing robustness over speed. They are fully documented 
                  and adjustable—users can see exactly what choices have been made and modify 
                  them where their data or context warrants.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-terra-900 mb-3">Uncertainty Propagation</h3>
                <p className="text-terra-600">
                  Uncertainty is a first-class output, not an afterthought. GAIA tracks and 
                  propagates uncertainty through every processing step. Results include 
                  confidence bounds or distributions that reflect both measurement uncertainty 
                  and model limitations. Outputs are estimates, not decisions.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-terra-900 mb-3">Audit Logging</h3>
                <p className="text-terra-600">
                  Every processing job is logged with complete configuration, input checksums, 
                  and version information. Results can be reproduced and verified. This logging 
                  supports regulatory compliance, quality assurance, and long-term data 
                  management requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Section */}
      <section className="section">
        <div className="container-content">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-terra-900 mb-6">Transparency by Design</h2>
              <div className="space-y-4 text-terra-600">
                <p>
                  GAIA is built on the principle that geophysical professionals need to 
                  understand and trust their processing tools. We do not hide algorithms 
                  behind vague descriptions or present results without context.
                </p>
                <p>
                  Configuration options are explicit. Users can see which inference components 
                  are enabled, what parameters govern their behavior, and how defaults were 
                  chosen. Where components can be disabled or adjusted, the effects of those 
                  changes are documented.
                </p>
                <p>
                  Outputs include not just results but the information needed to evaluate 
                  them: uncertainty estimates, quality metrics, and processing provenance. 
                  This transparency supports professional interpretation and enables 
                  meaningful review.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="card">
                <Lock className="w-6 h-6 text-terra-700 mb-3" />
                <h4 className="font-semibold text-terra-900 mb-1">Documented Defaults</h4>
                <p className="text-terra-600 text-sm">
                  All default settings are documented with rationale.
                </p>
              </div>
              <div className="card">
                <BarChart3 className="w-6 h-6 text-terra-700 mb-3" />
                <h4 className="font-semibold text-terra-900 mb-1">Uncertainty Context</h4>
                <p className="text-terra-600 text-sm">
                  Every result includes confidence information.
                </p>
              </div>
              <div className="card">
                <FileCheck className="w-6 h-6 text-terra-700 mb-3" />
                <h4 className="font-semibold text-terra-900 mb-1">Processing Logs</h4>
                <p className="text-terra-600 text-sm">
                  Complete audit trail for every job.
                </p>
              </div>
              <div className="card">
                <GitBranch className="w-6 h-6 text-terra-700 mb-3" />
                <h4 className="font-semibold text-terra-900 mb-1">Version Control</h4>
                <p className="text-terra-600 text-sm">
                  Algorithm versions tracked for reproducibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Relationship to Apps */}
      <section className="section bg-white border-y border-terra-200">
        <div className="container-content">
          <div className="max-w-3xl">
            <h2 className="text-terra-900 mb-6">GAIA and Method Applications</h2>
            <div className="space-y-4 text-terra-600">
              <p>
                GAIA is not accessed directly. Users interact with method-specific applications 
                like GAIA-Magnetics or GAIA-Gravity. Each application is a complete, independent 
                product with its own workflow, data requirements, tier structure, and subscription.
              </p>
              <p>
                The relationship between GAIA and method applications is analogous to a database 
                engine and the applications built on it. GAIA provides the inference machinery; 
                method applications provide the domain-specific interface and constraints.
              </p>
              <p>
                This architecture allows each method to be developed and improved independently 
                while benefiting from shared infrastructure improvements. It also ensures that 
                purchasing one method does not imply access to others—each application stands alone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container-content text-center">
          <h2 className="text-terra-900 mb-4">Explore GAIA Applications</h2>
          <p className="text-terra-600 mb-8 max-w-2xl mx-auto">
            Browse the geophysical methods supported by GAIA and learn about each 
            application's capabilities, inputs, and outputs.
          </p>
          <Link to="/methods" className="btn-primary">
            View Methods
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default GaiaPlatformPage
