import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import './Navbar.css'

const solutions = [
  { label: 'Basic GPS Tracking', href: '/solutions/basic-gps-tracking', icon: '📍' },
  { label: 'Temperature Monitoring', href: '/solutions/temperature-monitoring', icon: '🌡️' },
  { label: 'AC & Reefer Tracking', href: '/solutions/ac-reefer-tracking', icon: '❄️' },
  { label: 'OBD Tracker', href: '/solutions/obd-tracker', icon: '🔌' },
  { label: 'Fuel Monitoring', href: '/solutions/fuel-monitoring', icon: '⛽' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const dropRef = useRef(null)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    const fn = e => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false)
    }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])

  useEffect(() => { setOpen(false); setDropOpen(false) }, [pathname])

  function handleHashLink(hash) {
    setOpen(false)
    if (isHome) {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/' + hash)
    }
  }

  return (
    <header className={`nav${scrolled ? ' nav--solid' : ''}${open ? ' nav--open' : ''}`} role="banner">
      <div className="container nav__inner">
        <Link to="/" className="nav__logo" aria-label="Trackdown home">
          <div className="nav__logo-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill="currentColor"/>
            </svg>
          </div>
          <span className="nav__logo-text">Trackdown</span>
        </Link>

        <nav className={`nav__links${open ? ' nav__links--open' : ''}`} aria-label="Main navigation">
          {/* Solutions dropdown */}
          <div className="nav__dropdown" ref={dropRef}>
            <button
              className={`nav__link nav__drop-btn${dropOpen ? ' nav__drop-btn--open' : ''}`}
              onClick={() => setDropOpen(o => !o)}
              aria-haspopup="true"
              aria-expanded={dropOpen}
            >
              Solutions
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="nav__drop-arrow">
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {dropOpen && (
              <div className="nav__drop-menu" role="menu">
                {solutions.map(s => (
                  <Link
                    key={s.href}
                    to={s.href}
                    className="nav__drop-item"
                    role="menuitem"
                    onClick={() => setDropOpen(false)}
                  >
                    <span className="nav__drop-icon">{s.icon}</span>
                    {s.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <button className="nav__link" onClick={() => handleHashLink('#how-it-works')}>How It Works</button>
          <button className="nav__link" onClick={() => handleHashLink('#pricing')}>Pricing</button>
          <NavLink to="/blog" className={({ isActive }) => `nav__link${isActive ? ' nav__link--active' : ''}`}>Blog</NavLink>
          <button className="nav__link" onClick={() => handleHashLink('#faq')}>FAQ</button>

          <button
            className="btn btn-primary nav__cta"
            onClick={() => handleHashLink('#demo')}
          >
            Book Free Demo
          </button>
        </nav>

        <button
          className={`nav__burger${open ? ' nav__burger--open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
