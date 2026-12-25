import { Link } from 'react-router-dom'
import './Footer.css'

const nav = [
  {
    heading: 'Solutions',
    links: [
      { label: 'Basic GPS Tracking', to: '/solutions/basic-gps-tracking' },
      { label: 'Temperature Monitoring', to: '/solutions/temperature-monitoring' },
      { label: 'AC & Reefer Tracking', to: '/solutions/ac-reefer-tracking' },
      { label: 'OBD Tracker', to: '/solutions/obd-tracker' },
      { label: 'Fuel Monitoring', to: '/solutions/fuel-monitoring' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Blog', to: '/blog' },
      { label: 'Pricing', hash: '#pricing' },
      { label: 'How It Works', hash: '#how-it-works' },
      { label: 'FAQ', hash: '#faq' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', hash: '#' },
      { label: 'Terms of Service', hash: '#' },
      { label: 'Refund Policy', hash: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Link to="/" className="footer__logo" aria-label="Trackdown home">
            <div className="footer__logo-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill="currentColor"/>
              </svg>
            </div>
            <span>Trackdown</span>
          </Link>
          <p className="footer__tagline">
            India's most trusted GPS vehicle tracking platform. Helping fleets move smarter since 2019.
          </p>
          <div className="footer__contact">
            <a href="mailto:trackdown.in@gmail.com" className="footer__contact-link">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
              trackdown.in@gmail.com
            </a>
            <a href="tel:+917999020688" className="footer__contact-link">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l1.45-1.45a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
              </svg>
              +91 79990 20688
            </a>
            <div className="footer__contact-link">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              304 B/S-1, Scheme No 78, Vijay Nagar, Indore
            </div>
          </div>
        </div>

        {nav.map(col => (
          <div key={col.heading} className="footer__col">
            <h4 className="footer__col-head">{col.heading}</h4>
            <ul className="footer__col-links">
              {col.links.map(l => (
                <li key={l.label}>
                  {l.to
                    ? <Link to={l.to} className="footer__link">{l.label}</Link>
                    : <a href={l.hash} className="footer__link">{l.label}</a>
                  }
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {new Date().getFullYear()} Trackdown. All rights reserved.</span>
          <span>Made with ❤️ in Indore, India</span>
        </div>
      </div>
    </footer>
  )
}
