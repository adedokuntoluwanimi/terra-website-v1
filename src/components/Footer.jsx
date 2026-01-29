import { Link } from 'react-router-dom'

function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Platform',
      links: [
        { label: 'GAIA Overview', to: '/platform' },
        { label: 'Methods', to: '/methods' },
        { label: 'Pricing', to: '/pricing' },
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', to: '/company' },
        { label: 'Blog', to: '/blog' },
        { label: 'Contact', to: '/contact' },
      ]
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', to: '/privacy' },
        { label: 'Terms of Service', to: '/terms' },
        { label: 'Data Processing', to: '/data-processing' },
      ]
    }
  ]

  return (
    <footer className="bg-terra-900 text-terra-300">
      <div className="container-content py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img 
                src="/logo.png" 
                alt="TerraCode Analytics" 
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-sm leading-relaxed">
              Physics-driven geophysical intelligence for professional subsurface interpretation.
            </p>
          </div>

          {/* Link columns */}
          {footerSections.map(section => (
            <div key={section.title}>
              <h4 className="text-white font-medium text-sm mb-4">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map(link => (
                  <li key={link.to}>
                    <Link 
                      to={link.to}
                      className="text-sm hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-terra-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            © {currentYear} Terracode Analytics. All rights reserved.
          </p>
          <p className="text-sm text-terra-400">
            Geophysical intelligence powered by GAIA
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
