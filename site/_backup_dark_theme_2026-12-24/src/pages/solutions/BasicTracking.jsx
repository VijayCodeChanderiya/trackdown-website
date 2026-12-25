import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import DemoForm from '../../components/DemoForm'
import './SolutionPage.css'

const SCHEMAS = [
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Trackdown Basic GPS Vehicle Tracking System',
    description: 'Real-time GPS vehicle tracking for Indian fleets. Live map, geofence alerts, speed monitoring, route history, idle reports. From ₹999/vehicle/month.',
    brand: { '@type': 'Brand', name: 'Trackdown' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: '999',
      unitText: 'per vehicle per month',
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '312', bestRating: '5' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question', name: 'What is real-time GPS vehicle tracking?', acceptedAnswer: { '@type': 'Answer', text: 'Real-time GPS vehicle tracking uses a device installed in your vehicle that communicates with satellites to pinpoint its exact location. Location data is sent to Trackdown\'s cloud every 10 seconds and displayed on a live map accessible from any browser or mobile app.' } },
      { '@type': 'Question', name: 'How accurate is Trackdown GPS tracking?', acceptedAnswer: { '@type': 'Answer', text: 'Trackdown GPS devices achieve accuracy within 3–5 metres under open-sky conditions. Location updates are sent every 10 seconds while moving, giving near-real-time visibility into your fleet at all times.' } },
      { '@type': 'Question', name: 'Does GPS tracking work in rural India?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Trackdown uses a multi-network SIM connecting to Jio, Airtel, and Vi automatically. In low-connectivity areas, the device buffers data and syncs when signal returns.' } },
      { '@type': 'Question', name: 'What alerts does basic GPS tracking include?', acceptedAnswer: { '@type': 'Answer', text: 'Basic GPS tracking includes overspeed alerts, geofence entry/exit alerts, ignition on/off notifications, idle time alerts, and device tamper alerts. All alerts are sent via SMS and push notification.' } },
      { '@type': 'Question', name: 'How long does GPS tracker installation take?', acceptedAnswer: { '@type': 'Answer', text: 'Certified Trackdown technicians install a GPS tracker in under 30 minutes per vehicle, with zero vehicle downtime, at your doorstep across 500+ cities in India.' } },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://trackdown.in/' },
      { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://trackdown.in/solutions' },
      { '@type': 'ListItem', position: 3, name: 'Basic GPS Tracking', item: 'https://trackdown.in/solutions/basic-gps-tracking' },
    ],
  },
]

const features = [
  { icon: '📍', title: 'Live Map Tracking', desc: 'View every vehicle\'s exact position on a live map. Updates every 10 seconds with speed, heading, and driver details.' },
  { icon: '🗺️', title: 'Geofence Alerts', desc: 'Draw virtual boundaries around any area. Receive instant SMS + app alert whenever a vehicle enters or exits the zone.' },
  { icon: '⚡', title: 'Overspeed Alerts', desc: 'Set a custom speed threshold per vehicle or zone. Get notified the moment a driver exceeds it, with location and timestamp.' },
  { icon: '🔁', title: 'Route History Replay', desc: 'Replay any vehicle\'s entire journey up to 90 days back — including stops, speed at every point, and idle duration.' },
  { icon: '📱', title: 'Mobile App', desc: 'Full-featured iOS & Android app. Manage your entire fleet, receive alerts, and view reports from your smartphone.' },
  { icon: '📊', title: 'Idle Time Reports', desc: 'Know exactly when and where vehicles sit idle. Reduce fuel waste and driver downtime with automated idle reports.' },
]

const steps = [
  { title: 'Install in Minutes', desc: 'Our certified technician visits your location and installs the GPS device in under 30 minutes per vehicle — no downtime, no tools needed from your side.' },
  { title: 'Go Live on Dashboard', desc: 'Log in to Trackdown\'s web or mobile app and see all your vehicles live on a map within minutes of device activation.' },
  { title: 'Set Alerts & Save', desc: 'Configure speed limits, geofences, and working-hour windows. Alerts start firing immediately, cutting fuel waste and unauthorised use from day one.' },
]

const useCases = [
  { icon: '🚛', title: 'Delivery Fleets', desc: 'Track last-mile and long-haul delivery vehicles in real time.' },
  { icon: '🏫', title: 'School Buses', desc: 'Give parents live bus location and ETA for complete peace of mind.' },
  { icon: '🚕', title: 'Taxi & Cab Fleet', desc: 'Monitor driver behaviour and dispatch efficiently.' },
  { icon: '🏗️', title: 'Construction', desc: 'Track equipment movement and prevent after-hours use.' },
  { icon: '🛒', title: 'FMCG Distribution', desc: 'Verify market coverage and delivery completion.' },
  { icon: '💊', title: 'Pharma Logistics', desc: 'Ensure route adherence for time-critical medical deliveries.' },
]

const specs = [
  ['GPS Accuracy', '3–5 metres (open sky)'],
  ['Location Update Interval', 'Every 10 seconds (moving)'],
  ['Network', 'Multi-SIM: Jio, Airtel, Vi auto-select'],
  ['History Storage', '90 days replay'],
  ['Battery Backup', '4–8 hours (tamper protection)'],
  ['Operating Temperature', '-20°C to +70°C'],
  ['Installation Time', '< 30 minutes per vehicle'],
  ['Platform', 'Web dashboard + iOS + Android'],
]

const faqs = [
  { q: 'What is real-time GPS vehicle tracking?', a: 'Real-time GPS tracking uses a device installed in your vehicle that sends location, speed, and engine data to Trackdown\'s cloud every 10 seconds. You view all vehicles on a live map from any browser or the mobile app.' },
  { q: 'How accurate is Trackdown GPS tracking?', a: 'Trackdown GPS devices achieve accuracy within 3–5 metres under open-sky conditions — accurate enough to distinguish individual lanes on a road. In urban canyons accuracy is typically 5–15 metres.' },
  { q: 'Does the tracker work in rural and highway areas of India?', a: 'Yes. Trackdown uses a multi-network SIM that automatically connects to whichever of Jio, Airtel, or Vi has the strongest signal. In areas with no connectivity, the device buffers data and syncs the moment signal returns.' },
  { q: 'What alerts are included?', a: 'All Trackdown plans include overspeed alerts, geofence entry/exit alerts, ignition on/off notifications, idle time alerts, and device tamper alerts — delivered via SMS and push notification.' },
  { q: 'Is there a minimum number of vehicles required?', a: 'No. Trackdown works for single-vehicle businesses up to enterprise fleets of thousands. Our Starter plan is designed for 1–5 vehicles and includes free installation.' },
]

export default function BasicTracking() {
  const [openFaq, setOpenFaq] = useState(null)
  return (
    <>
      <SEO
        title="Real-Time GPS Vehicle Tracking India | Trackdown"
        description="Track every vehicle live on a map. Geofence alerts, speed monitoring, 90-day route history. India's #1 GPS fleet tracking solution from ₹999/vehicle/month."
        path="/solutions/basic-gps-tracking"
        schemas={SCHEMAS}
      />
      <main className="solution-page">
        <section className="sol-hero">
          <div className="container">
            <div className="sol-hero__badge">GPS Tracking Solution</div>
            <h1>Real-Time GPS Vehicle Tracking for Indian Fleets</h1>
            <p className="sol-hero__sub">
              See every vehicle live on a map. Get instant alerts for overspeeding, geofence breaches, and idle time. Reduce fuel costs and prevent theft — from ₹999/vehicle/month.
            </p>
            <div className="sol-hero__actions">
              <a href="#demo" className="btn btn-primary btn-lg">Book Free Demo</a>
              <a href="#features" className="btn btn-ghost">See All Features ↓</a>
            </div>
            <div className="sol-hero__stats">
              <div><div className="sol-hero__stat-num">500+</div><div className="sol-hero__stat-label">Businesses Tracking</div></div>
              <div><div className="sol-hero__stat-num">10K+</div><div className="sol-hero__stat-label">Vehicles Live</div></div>
              <div><div className="sol-hero__stat-num">3–5m</div><div className="sol-hero__stat-label">GPS Accuracy</div></div>
              <div><div className="sol-hero__stat-num">30 days</div><div className="sol-hero__stat-label">Avg ROI Payback</div></div>
            </div>
          </div>
        </section>

        <section id="features" className="sol-features">
          <div className="container">
            <div className="section-label">Core Features</div>
            <h2>Everything You Need to Control Your Fleet</h2>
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
            <h2>Up and Running in 48 Hours</h2>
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
            <h2>Who Uses Basic GPS Tracking?</h2>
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
              <tbody>
                {specs.map(([k, v]) => (
                  <tr key={k}><th>{k}</th><td>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="sol-faq">
          <div className="container">
            <div className="section-label">FAQ</div>
            <h2>Frequently Asked Questions</h2>
            <div className="sol-faq-list">
              {faqs.map((item, i) => (
                <div key={i} className={`sol-faq-item${openFaq === i ? ' sol-faq-item--open' : ''}`}>
                  <button className="sol-faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    {item.q}
                    <span className="sol-faq-icon">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </span>
                  </button>
                  <div className="sol-faq-a"><p>{item.a}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sol-cta-band">
          <div className="container">
            <h2>Ready to Track Your Fleet?</h2>
            <p>Free installation. Free demo. No lock-in contract. Start in 48 hours.</p>
            <div className="btn-row">
              <a href="#demo" className="btn btn-primary btn-lg">Book Free Demo</a>
              <Link to="/solutions/fuel-monitoring" className="btn btn-ghost">Explore Fuel Monitoring →</Link>
            </div>
          </div>
        </section>

        <div id="demo"><DemoForm /></div>
      </main>
    </>
  )
}
