import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock, Calendar } from 'lucide-react'

// Sample blog post content (in production, this would come from a CMS)
const blogPostsContent = {
  'understanding-magnetic-data-corrections': {
    title: 'Understanding Magnetic Data Corrections',
    category: 'Magnetics',
    date: '2024-01-15',
    readTime: '8 min read',
    content: `
      <p>Magnetic survey data rarely represents the subsurface signal in isolation. Raw measurements contain contributions from multiple sources that must be understood and, where appropriate, removed before interpretation.</p>

      <h2>Diurnal Variation</h2>
      <p>The Earth's magnetic field varies throughout the day due to ionospheric currents driven by solar radiation. These variations can range from a few nanoteslas on quiet days to hundreds of nanoteslas during magnetic storms. Diurnal correction typically involves establishing a base station to record temporal variations, then subtracting these from survey measurements.</p>
      <p>The quality of diurnal correction depends on base station placement, recording interval, and the spatial coherence of the diurnal field across the survey area. For large surveys, multiple base stations or interpolated corrections may be necessary.</p>

      <h2>IGRF Removal</h2>
      <p>The International Geomagnetic Reference Field (IGRF) provides a mathematical model of the Earth's main field. Subtracting the IGRF value leaves the crustal anomaly—the signal of interest for most exploration and geological mapping applications.</p>
      <p>IGRF removal is straightforward in principle but requires attention to model epoch and survey datum. The IGRF is updated every five years, and using an inappropriate model version can introduce systematic errors.</p>

      <h2>Terrain and Cultural Effects</h2>
      <p>Topographic relief creates magnetic effects when survey altitude varies relative to magnetic sources. Terrain corrections account for the magnetic effect of the topography itself, assuming some magnetic susceptibility for near-surface materials.</p>
      <p>Cultural noise—power lines, buildings, vehicles—can dominate magnetic signals in developed areas. Identifying and handling cultural contamination requires careful data review and often manual intervention.</p>

      <h2>Correction Sequence and Dependencies</h2>
      <p>The order of corrections matters. Diurnal correction typically comes first, followed by IGRF removal, then any leveling or micro-leveling to address residual line-to-line inconsistencies. Each step introduces its own uncertainty, which should propagate through to final products.</p>
      <p>GAIA-Magnetics handles these corrections with explicit configuration and uncertainty tracking. Users can see which corrections are applied, adjust parameters where appropriate, and understand how uncertainty accumulates through the processing chain.</p>
    `
  },
  'physics-first-approach-geophysical-inference': {
    title: 'The Physics-First Approach to Geophysical Inference',
    category: 'Platform Philosophy',
    date: '2024-01-08',
    readTime: '6 min read',
    content: `
      <p>Machine learning has transformed many fields, and geophysics is no exception. But the relationship between data-driven methods and physics-based approaches requires careful consideration in professional practice.</p>

      <h2>Why Physics First?</h2>
      <p>Geophysical measurements are governed by well-understood physical laws. Gravity follows the inverse-square relationship. Magnetic fields satisfy Maxwell's equations. Seismic waves propagate according to elastodynamic principles. These relationships aren't suggestions—they're constraints that any valid interpretation must satisfy.</p>
      <p>Pure machine learning approaches can produce results that violate physical constraints. A neural network trained on examples might generate an earth model that fits the data but implies impossible density contrasts or geometries. Without physics as a constraint, there's no guarantee of physical plausibility.</p>

      <h2>The Role of Machine Learning</h2>
      <p>This doesn't mean machine learning has no place in geophysical inference. Data-driven methods excel at pattern recognition, noise characterization, and learning systematic relationships from high-quality training data. The key is using ML to enhance physics-based inference, not replace it.</p>
      <p>In GAIA, machine learning components operate within physical bounds. They can refine estimates, improve noise handling, and adapt to regional characteristics—but they cannot produce results that contradict the underlying physics. This hybrid approach captures the benefits of both paradigms.</p>

      <h2>Transparency and Trust</h2>
      <p>A physics-first approach also supports transparency. Physical models can be explained and audited. The relationship between inputs and outputs follows from documented principles. When ML components are constrained by physics, their behavior becomes more predictable and their limits more understandable.</p>
      <p>For professional practice, this transparency is essential. Results must be defensible to clients, regulators, and peers. Physics-based inference provides that defensibility.</p>
    `
  }
}

function BlogPostPage() {
  const { slug } = useParams()
  const post = blogPostsContent[slug]

  if (!post) {
    return (
      <div className="section">
        <div className="container-content text-center">
          <h1 className="text-2xl font-semibold text-terra-900 mb-4">Post Not Found</h1>
          <p className="text-terra-600 mb-8">
            The requested blog post does not exist or has been removed.
          </p>
          <Link to="/blog" className="btn-primary">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-white border-b border-terra-200">
        <div className="container-content py-4">
          <Link 
            to="/blog" 
            className="inline-flex items-center text-sm text-terra-600 hover:text-terra-900"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
        </div>
      </div>

      {/* Article */}
      <article className="section">
        <div className="container-content">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <header className="mb-12">
              <span className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                {post.category}
              </span>
              
              <h1 className="text-4xl font-semibold text-terra-900 mt-6 mb-6">
                {post.title}
              </h1>

              <div className="flex items-center gap-6 text-sm text-terra-500">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </div>
              </div>
            </header>

            {/* Content */}
            <div 
              className="prose prose-terra max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Footer */}
            <footer className="mt-12 pt-8 border-t border-terra-200">
              <div className="flex items-center justify-between">
                <Link 
                  to="/blog"
                  className="text-accent hover:text-accent-dark font-medium inline-flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Blog
                </Link>
                <Link 
                  to="/methods"
                  className="text-terra-600 hover:text-terra-900 font-medium"
                >
                  Explore GAIA Methods →
                </Link>
              </div>
            </footer>
          </div>
        </div>
      </article>
    </div>
  )
}

export default BlogPostPage
