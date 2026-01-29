import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'

function NotFoundPage() {
  return (
    <div className="section">
      <div className="container-content">
        <div className="max-w-xl mx-auto text-center">
          <div className="text-8xl font-bold text-terra-200 mb-6">404</div>
          <h1 className="text-3xl font-semibold text-terra-900 mb-4">
            Page Not Found
          </h1>
          <p className="text-terra-600 mb-8">
            The page you're looking for doesn't exist or has been moved. 
            Check the URL or navigate back to explore our platform.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/" className="btn-primary">
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </Link>
            <button 
              onClick={() => window.history.back()} 
              className="btn-secondary"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage
