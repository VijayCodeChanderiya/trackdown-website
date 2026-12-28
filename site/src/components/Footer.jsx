import { Link } from 'react-router-dom'
import Logo from './Logo'
import { contact, featured, solutions } from '../data/site'
import './Footer.css'

const columns = [
  { heading: 'Solutions', links: [...featured, ...solutions].map(s => [s.name, s.path]) },
  { heading: 'Company', links: [['About us', '/about'], ['Industries', '/industries'], ['Pricing', '/#pricing'], ['Blog', '/blog'], ['Contact', '/contact'], ['Privacy policy', '/privacy']] },
]

export default function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="container">
        <p className="footer__line title" lang="hi">गाड़ी कहाँ है? पता है।</p>
        <div className="footer__inner">
          <div className="footer__brand">
            <Logo />
            <p className="footer__velox">A Velox Enterprises company</p>
            <p>We fit the device, run the software and pick up the phone when something looks wrong.</p>
          </div>
          {columns.map(col => (
            <div key={col.heading}>
              <h2 className="footer__head">{col.heading}</h2>
              <ul className="footer__links">
                {col.links.map(([label, to]) => <li key={label}><Link to={to}>{label}</Link></li>)}
              </ul>
            </div>
          ))}
          <address>
            <h2 className="footer__head">Talk to us</h2>
            <dl>
              <dt>Sales</dt><dd><a href={contact.sales.tel}>{contact.sales.phone}</a></dd>
              <dt>Support</dt><dd><a href={contact.support.tel}>{contact.support.phone}</a></dd>
              <dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
              <dt>Office</dt><dd>{contact.address}</dd>
            </dl>
          </address>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Trackdown</span>
          <span>Photos and video are illustrative.</span>
        </div>
      </div>
    </footer>
  )
}
