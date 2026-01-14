import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Coaching with Thom</h4>
            <p>Helping tech professionals launch successful businesses and build lasting wealth.</p>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: hello@GetThom.com</p>
            <p>Phone: (555) 123-4567</p>
          </div>

          <div className="footer-section">
            <h4>Availability</h4>
            <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
            <p>Evening sessions available by appointment</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Coaching with Thom. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

