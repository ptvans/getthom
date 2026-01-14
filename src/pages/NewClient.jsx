import { useState } from 'react'
import { submitNewClientRequest } from '../services/api'
import './NewClient.css'

function NewClient() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    currentRole: '',
    yearsInTech: '',
    businessStage: '',
    businessIdea: '',
    servicesInterested: [],
    timeline: '',
    howDidYouHear: '',
    additionalInfo: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target
    setFormData(prev => ({
      ...prev,
      servicesInterested: checked
        ? [...prev.servicesInterested, value]
        : prev.servicesInterested.filter(item => item !== value)
    }))
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required'
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    }

    if (!formData.businessIdea.trim()) {
      newErrors.businessIdea = 'Please tell us about your business idea or goals'
    }

    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const response = await submitNewClientRequest(formData)

      setSubmitStatus({
        type: 'success',
        message: "Thanks for reaching out! I'll review your information and get back to you within 24-48 hours to discuss how I can help."
      })

      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        currentRole: '',
        yearsInTech: '',
        businessStage: '',
        businessIdea: '',
        servicesInterested: [],
        timeline: '',
        howDidYouHear: '',
        additionalInfo: ''
      })

    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'There was an error submitting your request. Please try again or email hello@GetThom.com directly.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const services = [
    { value: 'business-formation', label: 'Business Formation' },
    { value: 'business-financial', label: 'Business Financial Planning' },
    { value: 'marketing', label: 'Marketing Strategy' },
    { value: 'operations', label: 'Operations & Technology' },
    { value: 'personal-financial', label: 'Personal Financial Planning' },
    { value: 'coaching', label: '1-on-1 Coaching' }
  ]

  return (
    <div className="new-client">
      <div className="container">
        <div className="page-header">
          <h1>Get Started</h1>
          <p>
            Ready to explore what's next? Tell me a bit about yourself and your goals,
            and I'll reach out to discuss how I can help.
          </p>
        </div>

        <div className="new-client-content">
          <div className="client-info">
            <div className="info-card">
              <h3>Who This Is For</h3>
              <p>
                Tech professionals who are ready to leave their careers and build
                something of their own—whether you have a clear idea or are still exploring.
              </p>
            </div>

            <div className="info-card">
              <h3>What Happens Next?</h3>
              <ol>
                <li>I'll review your information within 24-48 hours</li>
                <li>We'll schedule a free 30-minute consultation</li>
                <li>We'll discuss your goals and create a plan</li>
                <li>You decide if coaching is right for you</li>
              </ol>
            </div>

            <div className="info-card">
              <h3>No Pressure</h3>
              <p>
                The initial consultation is free with no obligation. It's a chance
                for us to see if we're a good fit for working together.
              </p>
            </div>
          </div>

          <div className="client-form-container">
            <form onSubmit={handleSubmit} className="client-form">
              {submitStatus && (
                <div className={`form-message ${submitStatus.type}`}>
                  {submitStatus.message}
                </div>
              )}

              <h3 className="form-section-title">Contact Information</h3>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName" className="form-label">
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="form-input"
                    disabled={isSubmitting}
                  />
                  {errors.firstName && (
                    <span className="form-error">{errors.firstName}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="lastName" className="form-label">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="form-input"
                    disabled={isSubmitting}
                  />
                  {errors.lastName && (
                    <span className="form-error">{errors.lastName}</span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    disabled={isSubmitting}
                  />
                  {errors.email && (
                    <span className="form-error">{errors.email}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="(555) 123-4567"
                    disabled={isSubmitting}
                  />
                  {errors.phone && (
                    <span className="form-error">{errors.phone}</span>
                  )}
                </div>
              </div>

              <h3 className="form-section-title">Your Background</h3>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="currentRole" className="form-label">
                    Current Role (Optional)
                  </label>
                  <input
                    type="text"
                    id="currentRole"
                    name="currentRole"
                    value={formData.currentRole}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="e.g., Senior Software Engineer at Google"
                    disabled={isSubmitting}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="yearsInTech" className="form-label">
                    Years in Tech (Optional)
                  </label>
                  <select
                    id="yearsInTech"
                    name="yearsInTech"
                    value={formData.yearsInTech}
                    onChange={handleChange}
                    className="form-select"
                    disabled={isSubmitting}
                  >
                    <option value="">Select</option>
                    <option value="0-2">0-2 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="6-10">6-10 years</option>
                    <option value="10+">10+ years</option>
                  </select>
                </div>
              </div>

              <h3 className="form-section-title">Your Goals</h3>

              <div className="form-group">
                <label htmlFor="businessStage" className="form-label">
                  Where are you in your journey?
                </label>
                <select
                  id="businessStage"
                  name="businessStage"
                  value={formData.businessStage}
                  onChange={handleChange}
                  className="form-select"
                  disabled={isSubmitting}
                >
                  <option value="">Select</option>
                  <option value="exploring">Just exploring the idea of leaving tech</option>
                  <option value="idea">Have a business idea, haven't started yet</option>
                  <option value="side-project">Working on it as a side project</option>
                  <option value="ready-to-leave">Ready to leave my job and go full-time</option>
                  <option value="already-left">Already left and building my business</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="businessIdea" className="form-label">
                  Tell me about your business idea or goals *
                </label>
                <textarea
                  id="businessIdea"
                  name="businessIdea"
                  value={formData.businessIdea}
                  onChange={handleChange}
                  className="form-textarea"
                  placeholder="What kind of business are you thinking about? What problems do you want to solve? What excites you about entrepreneurship?"
                  disabled={isSubmitting}
                />
                {errors.businessIdea && (
                  <span className="form-error">{errors.businessIdea}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  What services are you interested in? (Select all that apply)
                </label>
                <div className="checkbox-group">
                  {services.map(service => (
                    <label key={service.value} className="checkbox-label">
                      <input
                        type="checkbox"
                        value={service.value}
                        checked={formData.servicesInterested.includes(service.value)}
                        onChange={handleCheckboxChange}
                        disabled={isSubmitting}
                      />
                      {service.label}
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="timeline" className="form-label">
                  What's your timeline? (Optional)
                </label>
                <select
                  id="timeline"
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleChange}
                  className="form-select"
                  disabled={isSubmitting}
                >
                  <option value="">Select</option>
                  <option value="asap">Ready to start now</option>
                  <option value="1-3-months">1-3 months</option>
                  <option value="3-6-months">3-6 months</option>
                  <option value="6-12-months">6-12 months</option>
                  <option value="exploring">Just exploring, no timeline yet</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="howDidYouHear" className="form-label">
                  How did you hear about me? (Optional)
                </label>
                <select
                  id="howDidYouHear"
                  name="howDidYouHear"
                  value={formData.howDidYouHear}
                  onChange={handleChange}
                  className="form-select"
                  disabled={isSubmitting}
                >
                  <option value="">Select an option</option>
                  <option value="search">Internet Search</option>
                  <option value="referral">Referral from friend/colleague</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="twitter">Twitter/X</option>
                  <option value="podcast">Podcast</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="additionalInfo" className="form-label">
                  Anything else you'd like to share? (Optional)
                </label>
                <textarea
                  id="additionalInfo"
                  name="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={handleChange}
                  className="form-textarea"
                  placeholder="Questions, concerns, or anything else on your mind..."
                  disabled={isSubmitting}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-large"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NewClient
