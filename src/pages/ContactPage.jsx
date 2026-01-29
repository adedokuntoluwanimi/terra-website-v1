import { useState } from 'react'
import { Mail, MessageSquare, Building, Loader2, CheckCircle } from 'lucide-react'

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: 'general',
    message: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      // Simulate form submission (in production, this would send to a backend)
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSubmitted(true)
    } catch (err) {
      setError('Failed to send message. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="section">
        <div className="container-content">
          <div className="max-w-xl mx-auto text-center">
            <div className="w-16 h-16 bg-status-live/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-status-live" />
            </div>
            <h1 className="text-3xl font-semibold text-terra-900 mb-4">
              Message Sent
            </h1>
            <p className="text-terra-600 mb-8">
              Thank you for reaching out. We'll respond to your inquiry within 
              1-2 business days.
            </p>
            <button
              onClick={() => {
                setSubmitted(false)
                setFormData({
                  name: '',
                  email: '',
                  company: '',
                  subject: 'general',
                  message: ''
                })
              }}
              className="btn-secondary"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="section bg-white border-b border-terra-200">
        <div className="container-content">
          <div className="max-w-3xl">
            <h1 className="text-terra-900 mb-6">Contact Us</h1>
            <p className="text-xl text-terra-600 leading-relaxed">
              Have questions about GAIA applications, enterprise requirements, or 
              technical capabilities? We're here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section">
        <div className="container-content">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-semibold text-terra-900 mb-6">
                Send a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="label">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="input"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="label">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company" className="label">Company (Optional)</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="input"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="label">Subject</label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="input"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="sales">Sales & Pricing</option>
                      <option value="enterprise">Enterprise Requirements</option>
                      <option value="technical">Technical Question</option>
                      <option value="support">Support</option>
                      <option value="partnership">Partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="input resize-none"
                    required
                  />
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1">
              <div className="space-y-6">
                <div className="card">
                  <div className="w-10 h-10 bg-terra-100 rounded-lg flex items-center justify-center mb-4">
                    <Mail className="w-5 h-5 text-terra-700" />
                  </div>
                  <h3 className="font-semibold text-terra-900 mb-2">Email</h3>
                  <p className="text-terra-600 text-sm mb-2">
                    For general inquiries and support
                  </p>
                  <a 
                    href="mailto:contact@terracode.io"
                    className="text-accent hover:text-accent-dark font-medium"
                  >
                    contact@terracode.io
                  </a>
                </div>

                <div className="card">
                  <div className="w-10 h-10 bg-terra-100 rounded-lg flex items-center justify-center mb-4">
                    <MessageSquare className="w-5 h-5 text-terra-700" />
                  </div>
                  <h3 className="font-semibold text-terra-900 mb-2">Sales</h3>
                  <p className="text-terra-600 text-sm mb-2">
                    Pricing, enterprise, and institutional inquiries
                  </p>
                  <a 
                    href="mailto:sales@terracode.io"
                    className="text-accent hover:text-accent-dark font-medium"
                  >
                    sales@terracode.io
                  </a>
                </div>

                <div className="card">
                  <div className="w-10 h-10 bg-terra-100 rounded-lg flex items-center justify-center mb-4">
                    <Building className="w-5 h-5 text-terra-700" />
                  </div>
                  <h3 className="font-semibold text-terra-900 mb-2">Enterprise</h3>
                  <p className="text-terra-600 text-sm">
                    For institutional deployments, custom limits, dedicated 
                    infrastructure, and compliance requirements.
                  </p>
                </div>

                <div className="bg-terra-50 border border-terra-200 rounded-lg p-6">
                  <h3 className="font-semibold text-terra-900 mb-2">Response Time</h3>
                  <p className="text-terra-600 text-sm">
                    We typically respond to inquiries within 1-2 business days. 
                    For urgent technical support, please indicate this in your 
                    message subject.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
