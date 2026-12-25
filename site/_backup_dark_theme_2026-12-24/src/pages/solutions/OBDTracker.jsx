import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import DemoForm from '../../components/DemoForm'
import './SolutionPage.css'

const SCHEMAS = [
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Trackdown OBD GPS Tracker India',
    description: 'Plug into the OBD-II port in 60 seconds. GPS tracking + engine diagnostics + driver behavior scoring. No wiring, no installation appointment. From ₹799/month.',
    brand: { '@type': 'Brand', name: 'Trackdown' },
    offers: { '@type': 'Offer', priceCurrency: 'INR', price: '799', unitText: 'per vehicle per month', availability: 'https://schema.org/InStock' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', reviewCount: '241', bestRating: '5' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question', name: 'What vehicles are compatible with an OBD GPS tracker?', acceptedAnswer: { '@type': 'Answer', text: 'OBD GPS trackers work on any vehicle with an OBD-II port — virtually all petrol and diesel passenger cars, SUVs, and light commercial vehicles manufactured after 2008 in India.' } },
      { '@type': 'Question', name: 'What data does an OBD tracker provide beyond GPS?', acceptedAnswer: { '@type': 'Answer', text: 'Beyond GPS location, an OBD tracker provides engine RPM, coolant temperature, battery voltage, fuel consumption data, odometer reading, and fault codes (DTC) — data not available from a standard hardwired GPS tracker.' } },
      { '@type': 'Question', name: 'Is an OBD tracker easy to remove and move between vehicles?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, the OBD tracker can be unplugged and moved to another compatible vehicle in seconds. However, the system sends a "device removed" alert immediately, so any unauthorized removal is logged.' } },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://trackdown.in/' },
      { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://trackdown.in/solutions' },
      { '@type': 'ListItem', position: 3, name: 'OBD Tracker', item: 'https://trackdown.in/solutions/obd-tracker' },
    ],
  },
]

const features = [
  { icon: '🔌', title: 'Plug & Play Setup', desc: 'No wiring, no technician, no downtime. Plug the device into the OBD-II port under your dashboard and start tracking in under 60 seconds.' },
  { icon: '🔧', title: 'Engine Diagnostics', desc: 'Read live engine data: RPM, coolant temperature, battery voltage, and fault codes (DTCs). Know about mechanical issues before they cause breakdowns.' },
  { icon: '🏁', title: 'Driver Behavior Score', desc: 'Score every driver on harsh braking, rapid acceleration, overspeeding, and cornering. Rank your fleet and coach poor performers with objective data.' },
  { icon: '⛽', title: 'Fuel Efficiency Tracking', desc: 'Real fuel consumption data direct from the OBD — not estimates. Know actual km/litre per driver and route to identify fuel-wasting behaviour.' },
  { icon: '📍', title: 'Full GPS Tracking', desc: 'All standard GPS features included: live map, geofence alerts, route history, speed monitoring, and idle time reports.' },
  { icon: '🗒️', title: 'Auto Trip Reports', desc: 'Automatic trip detection — start, end, distance, duration, driver score, and fuel used for every trip, no manual logging required.' },
]

const steps = [
  { title: 'Find the OBD-II Port', desc: 'Located under the dashboard on the driver\'s side in all OBD-II compatible vehicles (virtually all cars/LCVs after 2008). No tools required.' },
  { title: 'Plug In & Power On', desc: 'Insert the Trackdown OBD device into the port. It powers on immediately from the vehicle\'s electrical system and connects to the network within seconds.' },
  { title: 'Track & Diagnose', desc: 'Log in to the app — your vehicle is live on the map with GPS location, engine data, and automatic driver scoring from the very first trip.' },
]

const useCases = [
  { icon: '🚗', title: 'Company Cars', desc: 'Track executive and sales team vehicles with plug-and-play convenience.' },
  { icon: '🛻', title: 'Small LCV Fleets', desc: 'Quick deployment for small delivery and service van fleets.' },
  { icon: '🚕', title: 'Taxi & Cab', desc: 'Driver scoring and trip data for cab aggregators and taxi operators.' },
  { icon: '🏢', title: 'Corporate Fleet', desc: 'Monitor employee vehicle usage without complex installation.' },
  { icon: '🛡️', title: 'Insurance Telematics', desc: 'Build driver behaviour records for PAYD insurance applications.' },
  { icon: '🔁', title: 'Rental Fleets', desc: 'Move trackers between vehicles as your rental fleet changes composition.' },
]

const specs = [
  ['Connection', 'OBD-II port (SAE J1979 / ISO 15765)'],
  ['Compatible Vehicles', 'Petrol/diesel passenger cars & LCVs after 2008'],
  ['GPS Accuracy', '3–5 metres'],
  ['Engine Data', 'RPM, coolant temp, battery, DTCs, fuel trim'],
  ['Driver Scoring', 'Braking, acceleration, speed, cornering'],
  ['Installation', 'Self-install in 60 seconds — no technician'],
  ['Tamper Alert', 'Instant SMS on device removal'],
  ['Platform', 'Web + iOS + Android'],
]

const faqs = [
  { q: 'Which vehicles are compatible?', a: 'Any petrol or diesel car, SUV, or light commercial vehicle with an OBD-II port — virtually all vehicles sold in India after 2008. This covers Maruti Suzuki, Hyundai, Tata, Mahindra, Honda, Toyota, and all major brands.' },
  { q: 'What data does it give beyond GPS?', a: 'Real engine data: RPM, coolant temperature, battery voltage, fuel consumption, odometer, and fault codes (DTC). This is data a standard hardwired GPS device cannot access without additional wiring.' },
  { q: 'Can a driver unplug it?', a: 'Yes, since it plugs into an accessible port. However, the system sends a tamper alert within 30 seconds of the device being removed. All removal events are logged with time and location.' },
  { q: 'Is OBD or hardwired better for large fleets?', a: 'For large fleets where driver accountability is critical, hardwired trackers are recommended (harder to tamper with). OBD trackers suit company cars, small fleets, and vehicles where convenience and engine diagnostics are priorities. Many customers use both.' },
  { q: 'Does it work while the vehicle is parked?', a: 'Yes. The device stays connected even when the vehicle is parked. It monitors battery voltage and reports ignition events, so you know the moment a vehicle starts moving.' },
]

export default function OBDTracker() {
  const [openFaq, setOpenFaq] = useState(null)
  return (
    <>
      <SEO
        title="OBD GPS Tracker India — Plug & Play Vehicle Tracker | Trackdown"
        description="Plug into any car's OBD-II port in 60 seconds. GPS tracking + engine diagnostics + driver scoring. No installation needed. For cars & LCVs after 2008. From ₹799/month."
        path="/solutions/obd-tracker"
        schemas={SCHEMAS}
      />
      <main className="solution-page">
        <section className="sol-hero">
          <div className="container">
            <div className="sol-hero__badge">OBD Tracker Solution</div>
            <h1>OBD GPS Tracker — Plug In & Track in 60 Seconds</h1>
            <p className="sol-hero__sub">
              No wiring. No technician. Plug into any car's OBD-II port and get live GPS tracking, engine diagnostics, and driver behaviour scoring instantly — from ₹799/month.
            </p>
            <div className="sol-hero__actions">
              <a href="#demo" className="btn btn-primary btn-lg">Book Free Demo</a>
              <a href="#features" className="btn btn-ghost">See Features ↓</a>
            </div>
            <div className="sol-hero__stats">
              <div><div className="sol-hero__stat-num">60s</div><div className="sol-hero__stat-label">Setup Time</div></div>
              <div><div className="sol-hero__stat-num">Zero</div><div className="sol-hero__stat-label">Installation Cost</div></div>
              <div><div className="sol-hero__stat-num">OBD-II</div><div className="sol-hero__stat-label">All 2008+ Cars</div></div>
              <div><div className="sol-hero__stat-num">Engine</div><div className="sol-hero__stat-label">Live Diagnostics</div></div>
            </div>
          </div>
        </section>

        <section id="features" className="sol-features">
          <div className="container">
            <div className="section-label">Core Features</div>
            <h2>GPS Tracking + Engine Diagnostics in One Device</h2>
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
            <h2>Up in 60 Seconds — Literally</h2>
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
            <h2>Perfect For</h2>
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
            <h2>OBD Tracker FAQs</h2>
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
            <h2>Start Tracking in 60 Seconds</h2>
            <p>No installation appointment needed. Book a demo and we'll ship the device the same day.</p>
            <div className="btn-row">
              <a href="#demo" className="btn btn-primary btn-lg">Book Free Demo</a>
              <Link to="/solutions/basic-gps-tracking" className="btn btn-ghost">See Hardwired Tracking →</Link>
            </div>
          </div>
        </section>

        <div id="demo"><DemoForm /></div>
      </main>
    </>
  )
}
