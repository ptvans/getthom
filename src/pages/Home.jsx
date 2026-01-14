import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Ready to Leave Tech and Build Something of Your Own?
            </h1>
            <p className="hero-subtitle">
              Expert coaching to help you launch, grow, and fund your next venture
            </p>
            <div className="hero-buttons">
              <a href="https://calendar.app.google/eKw5VvbdXUPmLa5Q8" className="btn btn-primary btn-large" target="_blank" rel="noopener noreferrer">
                Book a Free Consultation
              </a>
              <Link to="/new-client" className="btn btn-secondary btn-large">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="page-section">
        <div className="container">
          <h2 className="section-title">Your Partner in Building What's Next</h2>
          <p className="section-subtitle">
            You've built a successful tech career. Now you're ready for something more—your
            own business, your own terms, your own future. I help professionals like you
            navigate the transition from employee to entrepreneur.
          </p>

          <div className="grid grid-3">
            <div className="card">
              <div className="card-icon">🎯</div>
              <h3>Strategic Planning</h3>
              <p>
                Turn your business idea into a concrete plan with clear milestones,
                realistic timelines, and actionable steps.
              </p>
            </div>

            <div className="card">
              <div className="card-icon">💰</div>
              <h3>Financial Clarity</h3>
              <p>
                Understand your numbers—from startup costs to personal runway
                to long-term wealth building strategies.
              </p>
            </div>

            <div className="card">
              <div className="card-icon">🚀</div>
              <h3>Confident Launch</h3>
              <p>
                Get the guidance and accountability you need to actually
                make the leap and build momentum.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="page-section services-section">
        <div className="container">
          <h2 className="section-title">How I Can Help</h2>

          <div className="grid grid-2">
            <div className="card">
              <h3>Business Formation</h3>
              <p>
                From choosing the right entity structure to registration and
                compliance—get your business set up correctly from day one.
              </p>
            </div>

            <div className="card">
              <h3>Business Financial Planning</h3>
              <p>
                Build financial models, understand your cash flow needs, and
                create budgets that set your business up for sustainable growth.
              </p>
            </div>

            <div className="card">
              <h3>Marketing Strategy</h3>
              <p>
                Define your target market, craft your message, and build a
                go-to-market strategy that attracts your ideal customers.
              </p>
            </div>

            <div className="card">
              <h3>Operations & Technology</h3>
              <p>
                Leverage your tech background to build efficient systems,
                choose the right tools, and scale your operations smartly.
              </p>
            </div>

            <div className="card">
              <h3>Personal Financial Planning</h3>
              <p>
                Plan your transition financially—build your runway, manage risk,
                and create a personal investment strategy for long-term wealth.
              </p>
            </div>

            <div className="card">
              <h3>1-on-1 Coaching</h3>
              <p>
                Regular coaching sessions to keep you accountable, work through
                challenges, and maintain momentum on your entrepreneurial journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="page-section cta-section">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Make the Leap?</h2>
            <p>
              The best time to start planning your exit was yesterday.
              The second best time is now. Let's talk about your vision.
            </p>
            <div className="cta-buttons">
              <a href="https://calendar.app.google/eKw5VvbdXUPmLa5Q8" className="btn btn-primary btn-large" target="_blank" rel="noopener noreferrer">
                Schedule a Free 30-Min Consultation
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

