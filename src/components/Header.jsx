import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <Link to="/" className="logo">
            <span className="logo-icon">🚀</span>
            <span className="logo-text">Coaching with Thom</span>
          </Link>
          
          <ul className="nav-links">
            <li>
              <Link to="/" className="nav-link">Home</Link>
            </li>
            <li>
              <a href="https://calendar.app.google/eKw5VvbdXUPmLa5Q8" className="nav-link" target="_blank" rel="noopener noreferrer">Book a Call</a>
            </li>
            <li>
              <Link to="/new-client" className="nav-link btn btn-primary">Get Started</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header

