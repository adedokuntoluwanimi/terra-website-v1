import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ShoppingCart, User, LogOut } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, openAuthModal, logout } = useAuth()
  const { itemCount } = useCart()

  const navLinks = [
    { to: '/company', label: 'Company' },
    { to: '/platform', label: 'GAIA Platform' },
    { to: '/methods', label: 'Methods' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/blog', label: 'Blog' },
    { to: '/contact', label: 'Contact' },
  ]

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive 
        ? 'text-terra-900' 
        : 'text-terra-600 hover:text-terra-900'
    }`

  return (
    <header className="sticky top-0 z-40 bg-terra-50/95 backdrop-blur border-b border-terra-200">
      <div className="container-content">
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="TerraCode Analytics" 
              className="h-10 w-auto"
            />
            <span className="font-display font-semibold text-terra-900 hidden sm:block">
              TerraCode Analytics
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <NavLink key={link.to} to={link.to} className={navLinkClass}>
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-4">
            {/* Cart indicator */}
            {itemCount > 0 && (
              <Link 
                to="/checkout" 
                className="relative p-2 text-terra-600 hover:text-terra-900 transition-colors"
                aria-label={`Cart with ${itemCount} items`}
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-xs font-medium rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              </Link>
            )}

            {/* Auth button */}
            {user ? (
              <div className="hidden md:flex items-center gap-3">
                <span className="text-sm text-terra-600">
                  {user.email?.split('@')[0]}
                </span>
                <button
                  onClick={logout}
                  className="p-2 text-terra-600 hover:text-terra-900 transition-colors"
                  aria-label="Sign out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => openAuthModal('signin')}
                className="hidden md:flex btn-secondary text-sm py-2"
              >
                Sign In
              </button>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-terra-600 hover:text-terra-900"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-terra-200 py-4">
            <div className="flex flex-col gap-2">
              {navLinks.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `px-4 py-3 text-sm font-medium rounded transition-colors ${
                      isActive 
                        ? 'bg-terra-100 text-terra-900' 
                        : 'text-terra-600 hover:bg-terra-100 hover:text-terra-900'
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
              
              <div className="border-t border-terra-200 mt-2 pt-4 px-4">
                {user ? (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-terra-600">{user.email}</span>
                    <button
                      onClick={() => {
                        logout()
                        setMobileMenuOpen(false)
                      }}
                      className="text-sm text-terra-600 hover:text-terra-900"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      openAuthModal('signin')
                      setMobileMenuOpen(false)
                    }}
                    className="btn-secondary w-full text-sm py-2"
                  >
                    Sign In
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
