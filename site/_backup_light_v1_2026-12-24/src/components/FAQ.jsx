import { useState } from 'react'
import useInView from '../hooks/useInView'
import './FAQ.css'

const faqs = [
  {
    q: 'What is GPS vehicle tracking and how does it work?',
    a: 'GPS vehicle tracking uses a small device installed in your vehicle that communicates with satellites to pinpoint its exact location. The location data is sent to Trackdown\'s cloud servers in real-time, where you can view it on a live map from any browser or mobile app.',
  },
  {
    q: 'How much does Trackdown GPS tracking cost in India?',
    a: 'Trackdown offers plans starting from ₹999/vehicle/month for the Starter plan (up to 5 vehicles) and ₹799/vehicle/month for the Business plan (up to 50 vehicles). Enterprise plans with custom pricing are also available. All plans include free device installation.',
  },
  {
    q: 'How long does GPS tracker installation take?',
    a: 'Our certified technicians install a GPS tracking device in under 30 minutes per vehicle, with zero downtime. We offer doorstep installation across major cities in India and cover over 500 locations.',
  },
  {
    q: 'Does Trackdown GPS work in remote or rural areas of India?',
    a: 'Yes. Trackdown uses a multi-network SIM that connects to all major Indian telecom networks (Jio, Airtel, Vi). In areas with limited connectivity, the device stores location data locally and syncs automatically when connectivity is restored.',
  },
  {
    q: 'What is geofencing and how can it help my business?',
    a: 'Geofencing lets you draw virtual boundaries on a map. Whenever a tracked vehicle enters or exits a defined zone, you get an instant SMS and app alert. Businesses use geofencing to monitor delivery zones, prevent unauthorised vehicle use, and ensure drivers follow approved routes.',
  },
  {
    q: 'Is there a contract or lock-in period?',
    a: 'No. Trackdown subscriptions are month-to-month with no long-term contracts required. You can upgrade, downgrade, or cancel anytime. We also offer annual plans with an additional discount.',
  },
]

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false)
  const [ref, visible] = useInView()
  return (
    <div
      ref={ref}
      className={`faq-item${open ? ' faq-item--open' : ''} reveal reveal-delay-${(index % 4) + 1}${visible ? ' visible' : ''}`}
    >
      <button
        className="faq-item__q"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
      >
        <span>{faq.q}</span>
        <span className="faq-item__icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M6 9l6 6 6-6"/>
          </svg>
        </span>
      </button>
      <div className="faq-item__a">
        <p>{faq.a}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [headRef, headVisible] = useInView()
  return (
    <section className="faq section" id="faq">
      <div className="container">
        <div ref={headRef} className={`faq__head reveal${headVisible ? ' visible' : ''}`}>
          <span className="label">FAQ</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-sub">
            Everything you need to know about Trackdown GPS tracking.
          </p>
        </div>
        <div className="faq__list">
          {faqs.map((f, i) => (
            <FAQItem key={f.q} faq={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
