import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import DemoForm from '../../components/DemoForm'
import { faqSchema } from '../../lib/schema'
import { solutions } from '../../data/site'
import Photo from '../../components/Photo'
import SolutionLab from '../../components/SolutionLab'
import './SolutionPage.css'

const SCHEMAS = [
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Trackdown Vehicle Temperature Monitoring System',
    description: 'Real-time temperature monitoring for refrigerated vehicles. Instant alerts on deviation. Trip reports. Up to 4 sensors per vehicle.',
    brand: { '@type': 'Brand', name: 'Trackdown' },
    offers: { '@type': 'Offer', priceCurrency: 'INR', price: '1499', unitText: 'per vehicle per month', availability: 'https://schema.org/InStock' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://trackdown.in/' },
      { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://trackdown.in/solutions' },
      { '@type': 'ListItem', position: 3, name: 'Temperature Monitoring', item: 'https://trackdown.in/solutions/temperature-monitoring' },
    ],
  },
]

const features = [
  { icon: '🌡️', title: 'Real-Time Temperature', desc: 'Live temperature readings every 30 seconds from each sensor, displayed on a dashboard alongside the vehicle\'s live GPS location.' },
  { icon: '📡', title: 'Multi-Zone Monitoring', desc: 'Up to 4 independent temperature sensors per vehicle — ideal for multi-compartment reefer trucks with different temperature zones.' },
  { icon: '🚨', title: 'Instant Deviation Alerts', desc: 'Receive SMS + app alert within 60 seconds of temperature exceeding your set threshold, before damage to cargo occurs.' },
  { icon: '📄', title: 'Trip Reports', desc: 'Get a temperature report for every trip to support your FSSAI and GDP records, with no manual data entry.' },
  { icon: '📈', title: 'Temperature Data Logger', desc: '90-day temperature history with detailed graphs. Identify trends, recurring excursion zones, and AC unit performance issues.' },
  { icon: '🚪', title: 'Cargo Door Log', desc: 'Sensor detects every time the cargo area is opened. Log unauthorised door openings and correlate with temperature spikes.' },
]

const steps = [
  { title: 'Sensor Installation', desc: 'Certified technicians install temperature sensors inside the cargo area and wire them to the GPS device in under 2 hours — no vehicle downtime.' },
  { title: 'Set Temperature Bands', desc: 'Configure min/max thresholds for each sensor zone in the dashboard. Set different rules per product type (vaccines: 2–8°C, frozen: −18°C).' },
  { title: 'Monitor & Certify', desc: 'View live temperatures alongside GPS location. Download compliance certificates with one click after every trip.' },
]

const useCases = [
  { icon: '💊', title: 'Pharma Logistics', desc: 'Temperature records for vaccines, biologics, and temperature-sensitive drugs.' },
  { icon: '🥛', title: 'Dairy & Beverages', desc: 'Keep milk, yoghurt, and juices within FSSAI mandated cold chain temperatures.' },
  { icon: '🐟', title: 'Seafood & Meat', desc: 'Monitor frozen and chilled seafood from port to distributor.' },
  { icon: '🍦', title: 'Ice Cream & Frozen', desc: 'Multi-zone monitoring for mixed frozen and deep-frozen cargo.' },
  { icon: '🥗', title: 'Fresh Produce', desc: 'Maintain optimal humidity and temperature for fruits and vegetables.' },
  { icon: '🧪', title: 'Chemical Logistics', desc: 'Monitor temperature-sensitive chemicals and laboratory reagents.' },
]

const specs = [
  ['Temperature Range', '−40°C to +85°C'],
  ['Measurement Accuracy', '±0.5°C'],
  ['Sensors per Vehicle', 'Up to 4 (independent zones)'],
  ['Reading Interval', 'Every 30 seconds'],
  ['Alert Latency', '< 60 seconds from excursion'],
  ['Data History', '90 days with graphing'],
  ['Report Formats', 'PDF, Excel (auto-generated)'],
  ['Compliance', 'FSSAI, WHO GDP, Schedule M'],
]

const faqs = [
  { q: 'What temperature range do the sensors support?', a: 'Trackdown sensors cover −40°C to +85°C, handling everything from deep-frozen ice cream at −22°C to ambient pharma products at 25°C. All on the same platform.' },
  { q: 'Does it help with FSSAI and GDP records?', a: 'Yes. Reports include the temperature log per trip, number and duration of excursions, GPS location at excursion time, and chain-of-custody records.' },
  { q: 'How many sensors per vehicle?', a: 'Up to 4 independent temperature sensors, allowing multi-zone monitoring in a single vehicle. Each zone has its own threshold and alert settings.' },
  { q: 'How quickly will I get alerted on a temperature breach?', a: 'Within 60 seconds of the threshold being crossed, an SMS and push notification fires to the fleet manager, the driver, and any additional contacts configured — such as a quality manager or consignee.' },
  { q: 'Can I monitor humidity as well?', a: 'Yes. Trackdown\'s sensors include an optional combined temperature + humidity version, useful for fresh produce and pharmaceutical warehousing vehicles that must maintain specific RH% levels.' },
]

export default function TemperatureTracking() {
  const [openFaq, setOpenFaq] = useState(null)
  return (
    <>
      <SEO
        title="Vehicle Temperature Monitoring for Cold Chain | Trackdown"
        description="Live temperature monitoring for refrigerated vehicles. Alerts on deviation, trip reports and up to 4 sensors per vehicle. From ₹1,499 per month."
        path="/solutions/temperature-monitoring"
        schemas={[...SCHEMAS, faqSchema(faqs)]}
      />
      <main className="solution-page">
        <section className="sol-hero">
          <Photo name="coldchain" eager className="sol-hero__photo" />
          <div className="container">
            <div className="sol-hero__badge">Temperature Monitoring Solution</div>
            <h1>Real-Time Cold Chain Temperature Monitoring for Vehicles</h1>
            <p className="sol-hero__sub">
              Protect temperature-sensitive cargo worth crores. Live temperature data every 30 seconds, instant deviation alerts, and auto-generated FSSAI compliance reports — from ₹1,499/month.
            </p>
            <div className="sol-hero__actions">
              <a href="#demo" className="btn btn-primary btn-lg">Book Free Demo</a>
              <a href="#features" className="btn btn-ghost">See Features ↓</a>
            </div>
            <div className="sol-hero__stats">
              <div><div className="sol-hero__stat-num">±0.5°C</div><div className="sol-hero__stat-label">Sensor Accuracy</div></div>
              <div><div className="sol-hero__stat-num">4</div><div className="sol-hero__stat-label">Zones per Vehicle</div></div>
              <div><div className="sol-hero__stat-num">&lt;60s</div><div className="sol-hero__stat-label">Alert Latency</div></div>
              <div><div className="sol-hero__stat-num">Trip</div><div className="sol-hero__stat-label">Temperature Reports</div></div>
            </div>
          </div>
        </section>

        <SolutionLab only="temperature-monitoring" />

        <section id="features" className="sol-features">
          <div className="container">
            <div className="section-label">Core Features</div>
            <h2>Complete Cold Chain Visibility</h2>
            <div className="sol-feat-grid">
              {features.map(f => (
                <div key={f.title} className="sol-feat-card">
                  <div className="sol-feat-card__icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sol-how">
          <div className="container">
            <h2>From Installation to Compliance in 48 Hours</h2>
            <div className="sol-steps">
              {steps.map((s, i) => (
                <div key={s.title} className="sol-step">
                  <div className="sol-step__num">{i + 1}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sol-usecases">
          <div className="container">
            <h2>Industries We Serve</h2>
            <div className="sol-uc-grid">
              {useCases.map(u => (
                <div key={u.title} className="sol-uc-card">
                  <div className="sol-uc-card__icon">{u.icon}</div>
                  <h3>{u.title}</h3>
                  <p>{u.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sol-specs">
          <div className="container">
            <h2>Technical Specifications</h2>
            <table className="sol-spec-table">
              <tbody>{specs.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <section className="sol-faq">
          <div className="container">
            <div className="section-label">FAQ</div>
            <h2>Temperature Monitoring FAQs</h2>
            <div className="sol-faq-list">
              {faqs.map((item, i) => (
                <div key={i} className={`sol-faq-item${openFaq === i ? ' sol-faq-item--open' : ''}`}>
                  <button className="sol-faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    {item.q}
                    <span className="sol-faq-icon"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg></span>
                  </button>
                  <div className="sol-faq-a"><p>{item.a}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sol-cta-band">
          <div className="container">
            <h2>Protect Your Cold Chain Today</h2>
            <p>One temperature deviation can cost more than a year of monitoring. Book a free demo.</p>
            <div className="btn-row">
              <a href="#demo" className="btn btn-primary btn-lg">Book Free Demo</a>
              <Link to="/solutions/ac-reefer-tracking" className="btn btn-ghost">See AC Tracking →</Link>
            </div>
          </div>
        </section>

        <div id="demo"><DemoForm service={solutions.find(s => s.key === 'temperature-monitoring').name} /></div>
      </main>
    </>
  )
}
