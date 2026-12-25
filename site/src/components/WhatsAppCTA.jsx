import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from './Icon'
import { contact, featured, solutions } from '../data/site'
import './WhatsAppCTA.css'

const WA_NUMBER = contact.whatsapp

export default function WhatsAppCTA() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const page = [...featured, ...solutions].find(s => s.path === pathname)
  const WA_MSG = encodeURIComponent(page
    ? `Hi Trackdown, I want to know more about ${page.name}.`
    : 'Hi Trackdown, I want to track my vehicles. Can you help me get started?')
  const demo = page || pathname === '/' ? '#demo' : '/contact'

  if (pathname === '/thank-you') return null

  return (
    <>
    <nav className="bar" aria-label="Quick contact">
      <a href={contact.tel}><Icon name="call" size={18} /> Call</a>
      <a href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> WhatsApp</a>
      <Link to={demo} className="bar__demo">Free Demo</Link>
    </nav>
    <div className={`wa ${open ? 'wa--open' : ''}`} role="complementary" aria-label="Contact us">
      {open && (
        <div className="wa__menu" role="menu">
          <div className="wa__header">
            <div className="wa__avatar">TD</div>
            <div className="wa__info">
              <div className="wa__name">Trackdown Sales</div>
              <div className="wa__status">Hindi and English</div>
            </div>
          </div>

          <div className="wa__bubble">
            <p>Namaste! How can we help?</p>
            <p>Message us on WhatsApp or call. We will arrange a free demo.</p>
          </div>

          <div className="wa__options">
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="wa__option wa__option--wa"
              role="menuitem"
              onClick={() => setOpen(false)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.112.552 4.1 1.512 5.831L0 24l6.336-1.49A11.953 11.953 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.79 9.79 0 0 1-5.014-1.376l-.36-.214-3.728.878.892-3.635-.234-.373A9.796 9.796 0 0 1 2.182 12C2.182 6.59 6.59 2.182 12 2.182S21.818 6.59 21.818 12 17.41 21.818 12 21.818z" />
              </svg>
              Chat on WhatsApp
            </a>

            <a href="tel:+917999020688" className="wa__option wa__option--call" role="menuitem">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.56a16 16 0 0 0 5.516 5.516l.971-.884a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16.92z" />
              </svg>
              +91 79990 20688
            </a>
          </div>
        </div>
      )}

      <button
        className="wa__trigger"
        onClick={() => setOpen(o => !o)}
        aria-label={open ? 'Close contact menu' : 'Chat with us on WhatsApp'}
        aria-expanded={open}
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.112.552 4.1 1.512 5.831L0 24l6.336-1.49A11.953 11.953 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.79 9.79 0 0 1-5.014-1.376l-.36-.214-3.728.878.892-3.635-.234-.373A9.796 9.796 0 0 1 2.182 12C2.182 6.59 6.59 2.182 12 2.182S21.818 6.59 21.818 12 17.41 21.818 12 21.818z" />
          </svg>
        )}
        {!open && <span className="wa__tooltip">Chat with us</span>}
      </button>
    </div>
    </>
  )
}
