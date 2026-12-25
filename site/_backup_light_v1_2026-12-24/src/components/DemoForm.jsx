import { useState } from 'react'
import Icon from './Icon'
import { contact, solutions } from '../data/site'
import './DemoForm.css'

const EMPTY = { name: '', company: '', phone: '', email: '', service: '', vehicles: '', message: '' }

const LABELS = {
  name: 'Name', company: 'Company', phone: 'Phone', email: 'Email',
  service: 'Solution', vehicles: 'Vehicles', message: 'Message',
}

export default function DemoForm() {
  const [form, setForm] = useState(EMPTY)
  const [sent, setSent] = useState(null)

  const change = e => setForm({ ...form, [e.target.name]: e.target.value })

  // The site is static, so the enquiry is handed to WhatsApp (or email) for the visitor to send.
  function submit(e) {
    e.preventDefault()
    const body = ['New demo enquiry from trackdown.in',
      ...Object.entries(form).filter(([, v]) => v.trim()).map(([k, v]) => `${LABELS[k]}: ${v.trim()}`)].join('\n')
    const links = {
      whatsapp: `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(body)}`,
      email: `mailto:${contact.email}?subject=${encodeURIComponent('Demo enquiry')}&body=${encodeURIComponent(body)}`,
    }
    window.open(links.whatsapp, '_blank', 'noopener')
    setSent(links)
  }

  const field = (name, label, props = {}) => (
    <label className="demo__field">
      <span>{label}</span>
      <input name={name} value={form[name]} onChange={change} {...props} />
    </label>
  )

  return (
    <section className="section section--alt demo">
      <div className="container demo__inner">
        <div>
          <span className="label">Direct Consultation</span>
          <h2 className="section-title">Tell Us About Your Fleet</h2>
          <p className="section-sub">Share your vehicle count and what you want to control. We will arrange a free demo.</p>
          <ul className="demo__info">
            <li><Icon name="pin" /> <span>{contact.address}</span></li>
            <li><Icon name="call" /> <a href={contact.tel}>{contact.phone}</a></li>
            <li><Icon name="mail" /> <a href={`mailto:${contact.email}`}>{contact.email}</a></li>
          </ul>
        </div>

        <div className="demo__card">
          {sent ? (
            <div className="demo__success">
              <h3>One more step</h3>
              <p>Your details are filled into a WhatsApp message. Press send there so we receive it.</p>
              <a className="btn btn-blue" href={sent.whatsapp} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
              <a className="btn btn-outline" href={sent.email}>Send by email instead</a>
              <button type="button" className="demo__again" onClick={() => setSent(null)}>Edit my details</button>
            </div>
          ) : (
            <form className="demo__form" onSubmit={submit}>
              <h3>Request a Free Demo</h3>
              <div className="demo__row">
                {field('name', 'Name *', { required: true, autoComplete: 'name' })}
                {field('company', 'Company', { autoComplete: 'organization' })}
              </div>
              <div className="demo__row">
                {field('phone', 'Phone *', { required: true, type: 'tel', autoComplete: 'tel', pattern: '[0-9+\\(\\)\\s\\-]{8,}', title: 'Enter a valid phone number' })}
                {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
              </div>
              <div className="demo__row">
                <label className="demo__field">
                  <span>Solution</span>
                  <select name="service" value={form.service} onChange={change}>
                    <option value="">Select a solution</option>
                    {solutions.map(s => <option key={s.key}>{s.name}</option>)}
                    <option>Not sure yet</option>
                  </select>
                </label>
                {field('vehicles', 'Number of vehicles', { type: 'number', min: 1 })}
              </div>
              <label className="demo__field">
                <span>Message</span>
                <textarea name="message" rows="3" value={form.message} onChange={change} />
              </label>
              <button type="submit" className="btn btn-primary">Send via WhatsApp <Icon name="arrow" size={16} /></button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
