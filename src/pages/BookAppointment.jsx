import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './BookAppointment.css'

function BookAppointment() {
  const calendarUrl = 'https://calendar.app.google/eKw5VvbdXUPmLa5Q8'

  useEffect(() => {
    // Auto-redirect after a brief moment
    const timer = setTimeout(() => {
      window.location.href = calendarUrl
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="book-appointment">
      <div className="container">
        <div className="page-header">
          <h1>Book a Consultation</h1>
          <p>You're being redirected to my calendar to schedule a free 30-minute consultation.</p>
        </div>

        <div className="appointment-content">
          <div className="redirect-card">
            <p>If you're not automatically redirected, click the button below:</p>
            <a
              href={calendarUrl}
              className="btn btn-primary btn-large"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Calendar
            </a>
            <p className="back-link">
              <Link to="/">← Back to Home</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookAppointment
