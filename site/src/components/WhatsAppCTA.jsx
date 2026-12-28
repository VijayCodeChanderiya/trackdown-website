import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from './Icon'
import { contact, featured, solutions } from '../data/site'
import './WhatsAppCTA.css'

export default function WhatsAppCTA() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const page = [...featured, ...solutions].find(s => s.path === pathname)
  const text = encodeURIComponent(page
    ? `Hi Trackdown, I want to know more about ${page.name}.`
    : 'Hi Trackdown, I want to track my vehicles.')
  const whatsapp = `https://wa.me/${contact.whatsapp}?text=${text}`
  const demo = page || pathname === '/' ? '#demo' : '/contact'

  if (pathname === '/thank-you') return null

  return (
    <>
      <nav className="bar" aria-label="Quick contact">
        <a href={contact.sales.tel}><Icon name="call" size={19} /> Call</a>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={19} /> WhatsApp</a>
        <Link to={demo} className="bar__demo">Get a demo</Link>
      </nav>

      <div className="wa" role="complementary" aria-label="Contact us">
        {open && (
          <div className="wa__menu">
            <p><strong>Namaste. How can we help?</strong> We answer in Hindi and English.</p>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}><Icon name="chat" /> Message on WhatsApp</a>
            <a href={contact.sales.tel}><Icon name="call" /> Sales {contact.sales.short}</a>
            <a href={contact.support.tel}><Icon name="call" /> Support {contact.support.short}</a>
          </div>
        )}
        <button type="button" className="wa__trigger" onClick={() => setOpen(o => !o)} aria-expanded={open}>
          {open ? 'Close' : <><Icon name="chat" /> Talk to us</>}
        </button>
      </div>
    </>
  )
}
