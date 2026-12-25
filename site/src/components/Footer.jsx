import { Link } from 'react-router-dom'
import Logo from './Logo'
import Icon from './Icon'
import { contact, featured, solutions, industries } from '../data/site'
import './Footer.css'

const columns = [
  {
    heading: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Blog', to: '/blog' },
      { label: 'Contact', to: '/contact' },
      { label: 'Pricing', to: '/#pricing' },
      { label: 'FAQ', to: '/#faq' },
      { label: 'Privacy Policy', to: '/privacy' },
    ],
  },
  { heading: 'Solutions', links: [...featured, ...solutions].map(s => ({ label: s.name, to: s.path })) },
  { heading: 'Industries', links: industries.slice(0, 7).map(i => ({ label: i.name, to: i.to || '/industries' })) },
]

export default function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo className="footer__logo" />
          <p>GPS vehicle tracking, smart waste management and school bus tracking for India, from Indore.</p>
        </div>
        {columns.map(col => (
          <div key={col.heading}>
            <h4 className="footer__head">{col.heading}</h4>
            <ul className="footer__links">
              {col.links.map(l => <li key={l.label}><Link to={l.to}>{l.label}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="container footer__hq">
        <h4 className="footer__head">Contact &amp; Office</h4>
        <div className="footer__cards">
          <div className="footer__card">
            <span><Icon name="pin" /></span>
            <div><strong>Trackdown</strong><p>{contact.address}</p></div>
          </div>
          <a className="footer__card" href={contact.tel}>
            <span><Icon name="call" /></span>
            <div><strong>Phone</strong><p>{contact.phone}</p></div>
          </a>
          <a className="footer__card" href={`mailto:${contact.email}`}>
            <span><Icon name="mail" /></span>
            <div><strong>Email</strong><p>{contact.email}</p></div>
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Trackdown. All rights reserved.</span>
        <span>Photos and video are illustrative.</span>
      </div>
    </footer>
  )
}
