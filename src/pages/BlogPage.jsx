import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

// Sample blog posts data (in production, this would come from a CMS or API)
const blogPosts = [
  {
    slug: 'understanding-magnetic-data-corrections',
    title: 'Understanding Magnetic Data Corrections',
    excerpt: 'A technical overview of common magnetic data corrections including diurnal variation, IGRF removal, and terrain effects. What they address and when they apply.',
    category: 'Magnetics',
    date: '2024-01-15',
    readTime: '8 min read'
  },
  {
    slug: 'physics-first-approach-geophysical-inference',
    title: 'The Physics-First Approach to Geophysical Inference',
    excerpt: 'Why GAIA prioritizes physics-based models over pure machine learning, and how hybrid inference combines the strengths of both approaches.',
    category: 'Platform Philosophy',
    date: '2024-01-08',
    readTime: '6 min read'
  },
  {
    slug: 'uncertainty-quantification-geophysical-interpretation',
    title: 'Uncertainty Quantification in Geophysical Interpretation',
    excerpt: 'How GAIA handles uncertainty propagation, why confidence bounds matter for professional deliverables, and interpreting probabilistic outputs.',
    category: 'Data Quality',
    date: '2023-12-20',
    readTime: '10 min read'
  },
  {
    slug: 'batch-processing-vs-interactive-analysis',
    title: 'Batch Processing vs. Interactive Analysis',
    excerpt: 'The design rationale behind GAIA\'s batch-first approach, and when batch processing produces more reliable results than interactive workflows.',
    category: 'Platform Philosophy',
    date: '2023-12-12',
    readTime: '5 min read'
  },
  {
    slug: 'magnetic-susceptibility-regional-context',
    title: 'Magnetic Susceptibility and Regional Context',
    excerpt: 'How regional geological context informs magnetic interpretation, and the role of global reference datasets in local survey processing.',
    category: 'Magnetics',
    date: '2023-12-05',
    readTime: '7 min read'
  },
  {
    slug: 'auditability-professional-geophysics',
    title: 'Auditability in Professional Geophysics',
    excerpt: 'Why processing transparency matters for professional practice, regulatory compliance, and long-term data management.',
    category: 'Industry',
    date: '2023-11-28',
    readTime: '6 min read'
  }
]

const categories = [
  'All',
  'Magnetics',
  'Gravity',
  'Platform Philosophy',
  'Data Quality',
  'Industry'
]

function BlogPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section bg-white border-b border-terra-200">
        <div className="container-content">
          <div className="max-w-3xl">
            <h1 className="text-terra-900 mb-6">Technical Blog</h1>
            <p className="text-xl text-terra-600 leading-relaxed">
              Technical articles on geophysical methods, interpretation principles, 
              and platform design. Written for practicing geophysicists and geoscientists.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 border-b border-terra-200">
        <div className="container-content">
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                className={`px-4 py-2 text-sm rounded-full transition-colors ${
                  category === 'All'
                    ? 'bg-terra-900 text-white'
                    : 'bg-terra-100 text-terra-600 hover:bg-terra-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section">
        <div className="container-content">
          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts.map(post => (
              <article key={post.slug} className="card hover:border-terra-300 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded">
                    {post.category}
                  </span>
                  <span className="text-sm text-terra-500">{post.readTime}</span>
                </div>

                <h2 className="text-xl font-semibold text-terra-900 mb-3">
                  <Link 
                    to={`/blog/${post.slug}`}
                    className="hover:text-accent transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="text-terra-600 mb-4">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <time className="text-sm text-terra-500">
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </time>
                  <Link 
                    to={`/blog/${post.slug}`}
                    className="text-accent hover:text-accent-dark font-medium text-sm inline-flex items-center gap-1"
                  >
                    Read More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section bg-white border-t border-terra-200">
        <div className="container-content">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-2xl font-semibold text-terra-900 mb-4">
              Stay Updated
            </h2>
            <p className="text-terra-600 mb-6">
              Subscribe to receive new technical articles and platform updates. 
              No marketing, just substantive content for geophysics professionals.
            </p>
            <form className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="you@example.com"
                className="input flex-1"
                required
              />
              <button type="submit" className="btn-primary shrink-0">
                Subscribe
              </button>
            </form>
            <p className="text-xs text-terra-500 mt-3">
              Unsubscribe at any time. We respect your inbox.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BlogPage
