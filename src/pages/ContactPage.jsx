import { useState } from 'react'
import { apiService } from '../services/apiService'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const result = await apiService.sendContactMessage(formData)
      
      if (result.success || result.offline) {
        setSubmitStatus({
          type: 'success',
          message: result.offline 
            ? 'Message saved locally. We\'ll contact you soon!' 
            : 'Thank you! Your message has been sent successfully.'
        })
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setSubmitStatus({
          type: 'error',
          message: result.message || 'Failed to send message. Please try again.'
        })
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'An error occurred. Please try again later.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <div style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div className="section-header" style={{ marginBottom: '64px' }}>
              <span className="section-eyebrow">Get in Touch</span>
              <h1 style={{ marginBottom: '16px' }}>Contact Us</h1>
              <p style={{ fontSize: '17px' }}>
                Have a question or feedback? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', marginBottom: '60px' }}>
              {/* Contact Form */}
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid var(--border)',
                      borderRadius: '8px',
                      fontSize: '16px',
                      fontFamily: 'var(--font-body)'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid var(--border)',
                      borderRadius: '8px',
                      fontSize: '16px',
                      fontFamily: 'var(--font-body)'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid var(--border)',
                      borderRadius: '8px',
                      fontSize: '16px',
                      fontFamily: 'var(--font-body)'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid var(--border)',
                      borderRadius: '8px',
                      fontSize: '16px',
                      fontFamily: 'var(--font-body)',
                      resize: 'vertical'
                    }}
                  />
                </div>

                {submitStatus && (
                  <div style={{
                    padding: '16px',
                    borderRadius: '8px',
                    marginBottom: '24px',
                    background: submitStatus.type === 'success' ? 'var(--green-light)' : 'var(--red-light)',
                    color: submitStatus.type === 'success' ? 'var(--green)' : 'var(--red)',
                    borderLeft: `4px solid ${submitStatus.type === 'success' ? 'var(--green)' : 'var(--red)'}`
                  }}>
                    {submitStatus.message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary"
                  style={{
                    width: '100%',
                    opacity: isSubmitting ? 0.6 : 1,
                    cursor: isSubmitting ? 'not-allowed' : 'pointer'
                  }}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>

              {/* Contact Information */}
              <div>
                <div style={{ marginBottom: '48px' }}>
                  <h3 style={{ marginBottom: '16px' }}>Our Contact Information</h3>
                  <div style={{ marginBottom: '24px' }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      background: 'var(--accent-light)',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent)',
                      marginBottom: '12px'
                    }}>
                      <i className="fa-solid fa-envelope"></i>
                    </div>
                    <p style={{ fontWeight: '600', marginBottom: '4px' }}>Email</p>
                    <p style={{ color: 'var(--text-muted)' }}>hello@mindease.com</p>
                  </div>

                  <div style={{ marginBottom: '24px' }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      background: 'var(--accent-light)',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent)',
                      marginBottom: '12px'
                    }}>
                      <i className="fa-solid fa-phone"></i>
                    </div>
                    <p style={{ fontWeight: '600', marginBottom: '4px' }}>Phone</p>
                    <p style={{ color: 'var(--text-muted)' }}>(555) 123-4567</p>
                  </div>

                  <div>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      background: 'var(--accent-light)',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent)',
                      marginBottom: '12px'
                    }}>
                      <i className="fa-solid fa-map-pin"></i>
                    </div>
                    <p style={{ fontWeight: '600', marginBottom: '4px' }}>Address</p>
                    <p style={{ color: 'var(--text-muted)' }}>123 Wellness Ave<br />San Francisco, CA 94102</p>
                  </div>
                </div>

                <div style={{
                  background: 'var(--bg-soft)',
                  padding: '32px',
                  borderRadius: 'var(--radius)'
                }}>
                  <h3 style={{ marginBottom: '16px' }}>Business Hours</h3>
                  <p style={{ marginBottom: '8px' }}><strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM</p>
                  <p style={{ marginBottom: '8px' }}><strong>Saturday:</strong> 10:00 AM - 4:00 PM</p>
                  <p><strong>Sunday:</strong> Closed</p>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div style={{ marginTop: '80px', borderTop: '2px solid var(--border)', paddingTop: '80px' }}>
              <h2 style={{ marginBottom: '48px', textAlign: 'center' }}>Frequently Asked Questions</h2>
              <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <details style={{ marginBottom: '16px', padding: '16px', background: 'var(--bg-soft)', borderRadius: '8px' }}>
                  <summary style={{ cursor: 'pointer', fontWeight: '600' }}>
                    How long does it take to receive a response?
                  </summary>
                  <p style={{ marginTop: '12px', color: 'var(--text-muted)' }}>
                    We typically respond to all inquiries within 24-48 business hours.
                  </p>
                </details>

                <details style={{ marginBottom: '16px', padding: '16px', background: 'var(--bg-soft)', borderRadius: '8px' }}>
                  <summary style={{ cursor: 'pointer', fontWeight: '600' }}>
                    Can I book a consultation?
                  </summary>
                  <p style={{ marginTop: '12px', color: 'var(--text-muted)' }}>
                    Yes! Please mention your interest in your message and we'll provide you with scheduling information.
                  </p>
                </details>

                <details style={{ marginBottom: '16px', padding: '16px', background: 'var(--bg-soft)', borderRadius: '8px' }}>
                  <summary style={{ cursor: 'pointer', fontWeight: '600' }}>
                    Is there a cost for using MindEase?
                  </summary>
                  <p style={{ marginTop: '12px', color: 'var(--text-muted)' }}>
                    MindEase is completely free to use. We believe mental health support should be accessible to everyone.
                  </p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
