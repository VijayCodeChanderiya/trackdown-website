import { useState } from 'react'
import useInView from '../hooks/useInView'
import './DemoForm.css'

const perks = [
  'Free 30-minute product walkthrough',
  'Live Q&A with a fleet specialist',
  'Custom pricing for your fleet size',
  'Free GPS device trial for 7 days',
]

export default function DemoForm() {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', vehicles: '', message: '' })
  const [sent, setSent] = useState(false)
  const [headRef, headVisible] = useInView()
  const [formRef, formVisible] = useInView()

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = e => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="demo section" id="demo">
      <div className="container">
        <div ref={headRef} className={`demo__head reveal${headVisible ? ' visible' : ''}`}>
          <span className="label">Book a Demo</span>
          <h2 className="section-title">See Trackdown in Action</h2>
          <p className="section-sub">
            Our fleet specialists will walk you through a live demo tailored to your business.
          </p>
        </div>

        <div ref={formRef} className={`demo__inner reveal reveal-delay-1${formVisible ? ' visible' : ''}`}>
          <div className="demo__left">
            <h3 className="demo__left-title">What you get</h3>
            <ul className="demo__perks">
              {perks.map(p => (
                <li key={p} className="demo__perk">
                  <span className="demo__perk-check">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="demo__badge">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              No credit card required. 100% free demo.
            </div>
          </div>

          <div className="demo__right">
            {sent ? (
              <div className="demo__success">
                <div className="demo__success-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <h3>Demo Booked!</h3>
                <p>We'll reach out within 2 business hours to confirm your slot. Check your email for a confirmation.</p>
              </div>
            ) : (
              <form className="demo__form" onSubmit={submit} noValidate>
                <div className="demo__row">
                  <div className="demo__field">
                    <label htmlFor="name">Full Name *</label>
                    <input id="name" name="name" type="text" placeholder="Ramesh Patel" required value={form.name} onChange={handle} />
                  </div>
                  <div className="demo__field">
                    <label htmlFor="company">Company Name *</label>
                    <input id="company" name="company" type="text" placeholder="Patel Logistics" required value={form.company} onChange={handle} />
                  </div>
                </div>
                <div className="demo__row">
                  <div className="demo__field">
                    <label htmlFor="email">Email Address *</label>
                    <input id="email" name="email" type="email" placeholder="ramesh@example.com" required value={form.email} onChange={handle} />
                  </div>
                  <div className="demo__field">
                    <label htmlFor="phone">Phone Number *</label>
                    <input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" required value={form.phone} onChange={handle} />
                  </div>
                </div>
                <div className="demo__field">
                  <label htmlFor="vehicles">Number of Vehicles</label>
                  <select id="vehicles" name="vehicles" value={form.vehicles} onChange={handle}>
                    <option value="">Select fleet size</option>
                    <option value="1-5">1–5 vehicles</option>
                    <option value="6-20">6–20 vehicles</option>
                    <option value="21-50">21–50 vehicles</option>
                    <option value="51+">51+ vehicles</option>
                  </select>
                </div>
                <div className="demo__field">
                  <label htmlFor="message">Tell us about your fleet (optional)</label>
                  <textarea id="message" name="message" rows="3" placeholder="Type of vehicles, current challenges, cities of operation..." value={form.message} onChange={handle} />
                </div>
                <button type="submit" className="btn btn-primary demo__submit">
                  Book My Free Demo
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
                <p className="demo__privacy">By submitting this form, you agree to our Privacy Policy. We never share your data.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
