import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'
import Icon from './Icon'
import { contact, featured, solutions } from '../data/site'
import './Navbar.css'

const menus = {
  Solutions: [...featured, ...solutions].map(s => ({ label: s.name, to: s.path, icon: s.icon, note: s.tag })).concat({ label: 'See all solutions', to: '/solutions' }),
  Company: [
    { label: 'About us', to: '/about' },
    { label: 'Blog', to: '/blog' },
    { label: 'Contact', to: '/contact' },
  ],
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => { setOpen(false); setDrop(null) }, [pathname, hash])

  // Clear over the dark hero, white once the page moves.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const close = e => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest('.nav__drop')) setDrop(null)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', close)
    }
  }, [])

  const linkClass = ({ isActive }) => `nav__link${isActive ? ' nav__link--active' : ''}`

  const dropdown = name => (
    <div className="nav__drop">
      <button type="button" className="nav__link" aria-expanded={drop === name}
        onClick={() => setDrop(d => (d === name ? null : name))}>
        {name} <Icon name="down" size={16} />
      </button>
      {drop === name && (
        <div className={`nav__menu${name === 'Solutions' ? ' nav__menu--wide' : ''}`}>
          {menus[name].map(i => (
            <Link key={i.to} to={i.to} className={`nav__item${i.note ? ' nav__item--top' : ''}`} onClick={() => { setDrop(null); setOpen(false) }}>
              {i.icon && <Icon name={i.icon} size={24} />}
              <span>{i.label}{i.note && <small>{i.note}</small>}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <header className={`nav${scrolled || open ? ' nav--solid' : ''}`}>
      <div className="container nav__inner">
        <Logo />

        <nav className={`nav__links${open ? ' nav__links--open' : ''}`} aria-label="Main navigation">
          {dropdown('Solutions')}
          <NavLink to="/industries" className={linkClass}>Industries</NavLink>
          <Link to="/#pricing" className="nav__link">Pricing</Link>
          {dropdown('Company')}
          <a href={contact.support.tel} className="nav__link">Support</a>
          <Link to="/contact" className="nav__cta">Get a demo</Link>
        </nav>

        <button type="button" className={`nav__burger${open ? ' nav__burger--open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(o => !o)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
