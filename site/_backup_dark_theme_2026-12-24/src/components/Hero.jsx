import './Hero.css'
import HeroDashboard from './HeroDashboard'

const stats = [
  { value: '500+', label: 'Businesses trust us' },
  { value: '10K+', label: 'Vehicles tracked' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '24/7', label: 'Expert support' },
]

export default function Hero() {

  return (
    <section className="hero" id="home" aria-label="Hero">
      <div className="hero__orb hero__orb--1" aria-hidden="true" />
      <div className="hero__orb hero__orb--2" aria-hidden="true" />
      <div className="hero__orb hero__orb--3" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__badge label">
            <span className="hero__badge-dot" />
            Live GPS Tracking · 500+ Businesses
          </div>

          <h1 className="hero__title">
            India's #1 GPS<br />
            <span className="gradient-text">Fleet Tracking</span><br />
            Platform
          </h1>

          <p className="hero__sub">
            Monitor every vehicle in real-time, reduce fuel costs by 30%, prevent theft,
            and improve driver safety — all from one powerful dashboard.
          </p>

          <div className="hero__actions">
            <a href="#demo" className="btn btn-primary hero__cta-main">
              Book a Free Demo
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="#features" className="btn btn-outline">
              See Features
            </a>
          </div>

          <div className="hero__trust">
            <div className="hero__avatars">
              {['RK','SN','PM','AV','DM'].map(i => (
                <div key={i} className="hero__avatar">{i}</div>
              ))}
            </div>
            <span className="hero__trust-text">
              Trusted by <strong>500+ fleet managers</strong> across India
            </span>
          </div>
        </div>

        <div className="hero__visual">
          <HeroDashboard />
        </div>
      </div>

      {/* Stats bar */}
      <div className="hero__stats">
        <div className="container hero__stats-inner">
          {stats.map(s => (
            <div key={s.label} className="hero__stat">
              <span className="hero__stat-value gradient-text">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
