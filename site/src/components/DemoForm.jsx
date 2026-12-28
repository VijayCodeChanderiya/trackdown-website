import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { contact, featured, solutions } from '../data/site'
import { getSource, track } from '../lib/track'
import './DemoForm.css'

const LABELS = { name: 'Name', company: 'Company', phone: 'Phone', city: 'City', service: 'Solution', vehicles: 'Vehicles', message: 'Message' }

export default function DemoForm({
  service = '', message = '', title = 'Get a demo',
  sub = 'Tell us how many vehicles you have and what is going wrong. We will call you and show you the live screen. It is free.',
  orgLabel = 'Company', vehiclesLabel = 'How many vehicles?',
}) {
  const [form, setForm] = useState({ name: '', company: '', phone: '', city: '', service, vehicles: '', message, website: '' })
  const [state, setState] = useState('idle')
  const opened = useRef(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const change = e => {
    opened.current ??= Date.now()
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const body = ['New demo enquiry from trackdown.in',
    ...Object.keys(LABELS).filter(k => form[k].trim()).map(k => `${LABELS[k]}: ${form[k].trim()}`)].join('\n')
  const whatsapp = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(body)}`
  const email = `mailto:${contact.email}?subject=${encodeURIComponent('Demo enquiry')}&body=${encodeURIComponent(body)}`

  // Saved on our own server first (public/api/lead.php). If that fails, the visitor can still send it by WhatsApp or email.
  async function submit(e) {
    e.preventDefault()
    if (state === 'sending') return
    setState('sending')
    try {
      const res = await fetch('/api/lead.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, page: pathname, seconds: Math.round((Date.now() - (opened.current ?? Date.now())) / 1000), source: getSource() }),
        signal: AbortSignal.timeout(15000),
      })
      const data = await res.json()
      if (!res.ok || !data.ok) throw new Error(data.error || 'failed')
      track('generate_lead', { solution: form.service, page: pathname })
      navigate('/thank-you', { state: { whatsapp } })
    } catch {
      setState('failed')
    }
  }

  const field = (name, label, { optional, ...props } = {}) => (
    <label className="demo__field">
      <span>{label}{optional && <small> (optional)</small>}</span>
      <input name={name} value={form[name]} onChange={change} maxLength={120} {...props} />
    </label>
  )

  return (
    <section className="section section--alt demo" id="demo">
      <div className="container demo__inner">
        <div>
          <h2 className="title">{title}</h2>
          <p className="section-sub">{sub}</p>
          <dl className="demo__info">
            <dt>Sales</dt><dd><a href={contact.sales.tel}>{contact.sales.phone}</a></dd>
            <dt>Support</dt><dd><a href={contact.support.tel}>{contact.support.phone}</a></dd>
            <dt>WhatsApp</dt><dd><a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer">Send a message</a></dd>
            <dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
            <dt>Office</dt><dd>{contact.address}</dd>
          </dl>
        </div>

        <div className="demo__card">
          {state === 'failed' ? (
            <div className="demo__success" role="alert">
              <h3>Your details did not reach us</h3>
              <p>Send them on WhatsApp or by email. Everything you typed is already filled in.</p>
              <a className="btn btn-dark" href={whatsapp} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
              <a className="btn btn-outline" href={email}>Send by email</a>
              <button type="button" className="link" onClick={() => setState('idle')}>Go back to the form</button>
            </div>
          ) : (
            <form className="demo__form" onSubmit={submit}>
              <div className="demo__row">
                {field('name', 'Your name', { required: true, autoComplete: 'name' })}
                {field('phone', 'Mobile number', { required: true, type: 'tel', inputMode: 'tel', autoComplete: 'tel', pattern: '[0-9+\\(\\)\\s\\-]{10,18}', title: 'Enter a 10-digit mobile number' })}
              </div>
              <div className="demo__row">
                {field('company', orgLabel, { autoComplete: 'organization', optional: true })}
                {field('city', 'City', { autoComplete: 'address-level2', optional: true })}
              </div>
              <div className="demo__row">
                <label className="demo__field">
                  <span>What do you need?</span>
                  <select name="service" value={form.service} onChange={change}>
                    <option value="">Not sure yet</option>
                    {[...featured, ...solutions].map(s => <option key={s.key}>{s.name}</option>)}
                  </select>
                </label>
                {field('vehicles', vehiclesLabel, { optional: true, type: 'number', inputMode: 'numeric', min: 1, max: 99999 })}
              </div>
              <label className="demo__field">
                <span>What is going wrong?<small> (optional)</small></span>
                <textarea name="message" rows={form.message.includes('\n') ? 6 : 3} maxLength={1500} value={form.message} onChange={change} />
              </label>
              <label className="demo__trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={change} /></label>
              <button type="submit" className="btn btn-primary" disabled={state === 'sending'}>
                {state === 'sending' ? 'Sending…' : 'Get a demo'}
              </button>
              <p className="demo__consent">We use this only to talk to you about your enquiry. <Link to="/privacy">Privacy policy</Link></p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
