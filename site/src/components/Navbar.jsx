import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'
import Icon from './Icon'
import { contact, featured, solutions } from '../data/site'
import './Navbar.css'

const menus = {
  Solutions: [...featured.map(f => ({ label: f.name, to: f.path, icon: f.icon, note: f.tag, theme: f.theme })), { label: 'All Solutions', to: '/solutions' }, ...solutions.map(s => ({ label: s.name, to: s.path }))],
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Contact', to: '/contact' },
    { label: 'FAQ', to: '/#faq' },
  ],
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(null)
  const { pathname, hash } = useLocation()

  useEffect(() => { setOpen(false); setDrop(null) }, [pathname, hash])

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
        {name} <Icon name="down" size={14} />
      </button>
      {drop === name && (
        <div className="nav__menu">
          {menus[name].map(i => (
            <Link key={i.to} to={i.to} className={`nav__item${i.icon ? ` nav__item--top nav__item--${i.theme}` : ''}`} onClick={() => { setDrop(null); setOpen(false) }}>
              {i.icon && <Icon name={i.icon} size={20} />}
              <span>{i.label}{i.note && <small>{i.note}</small>}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <header className="nav">
      <div className="container nav__inner">
        <Logo />

        <nav className={`nav__links${open ? ' nav__links--open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          {dropdown('Solutions')}
          <NavLink to="/industries" className={linkClass}>Industries</NavLink>
          <Link to="/#pricing" className="nav__link">Pricing</Link>
          <NavLink to="/blog" className={linkClass}>Blog</NavLink>
          {dropdown('Company')}
          <a href={contact.tel} className="nav__phone"><Icon name="call" size={15} /> {contact.phone}</a>
          <Link to="/contact" className="btn btn-primary nav__cta">Book Free Demo</Link>
        </nav>

        <button type="button" className={`nav__burger${open ? ' nav__burger--open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(o => !o)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
