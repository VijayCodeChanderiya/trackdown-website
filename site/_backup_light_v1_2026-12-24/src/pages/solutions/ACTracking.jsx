import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import DemoForm from '../../components/DemoForm'
import './SolutionPage.css'

const SCHEMAS = [
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Trackdown AC & Reefer Unit Monitoring System',
    description: 'Monitor AC/reefer unit status, cargo temperature, and fuel impact in real time. Prevent cargo spoilage and optimize AC operation for refrigerated vehicles.',
    brand: { '@type': 'Brand', name: 'Trackdown' },
    offers: { '@type': 'Offer', priceCurrency: 'INR', price: '1699', unitText: 'per vehicle per month', availability: 'https://schema.org/InStock' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question', name: 'What does AC tracking monitor in a reefer truck?', acceptedAnswer: { '@type': 'Answer', text: 'Trackdown AC tracking monitors AC unit on/off status, cargo area temperature, AC runtime hours, cooling performance score, and correlates AC operation with fuel consumption data.' } },
      { '@type': 'Question', name: 'Can I get alerts when the AC unit fails?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. The system detects when AC is off while the vehicle is in transit and cargo temperature is rising. An instant alert fires to the fleet manager and driver, allowing immediate corrective action before cargo is damaged.' } },
      { '@type': 'Question', name: 'How does AC monitoring reduce fuel costs?', acceptedAnswer: { '@type': 'Answer', text: 'By correlating AC runtime with fuel consumption, Trackdown identifies vehicles where AC is running when not needed (empty return trips), or where AC units are inefficient and consuming excess fuel. Fixing these issues typically saves 8–15% on fuel.' } },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://trackdown.in/' },
      { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://trackdown.in/solutions' },
      { '@type': 'ListItem', position: 3, name: 'AC & Reefer Tracking', item: 'https://trackdown.in/solutions/ac-reefer-tracking' },
    ],
  },
]

const features = [
  { icon: '❄️', title: 'AC On/Off Status', desc: 'Know exactly when the reefer unit is running and when it isn\'t, with timestamps and GPS location for every state change.' },
  { icon: '🌡️', title: 'Live Cargo Temperature', desc: 'Real-time cargo area temperature alongside AC status — immediately shows if temperature is rising due to AC failure or door breach.' },
  { icon: '📊', title: 'AC Performance Score', desc: 'Identify underperforming reefer units before they fail. Track cooling rate, runtime efficiency, and maintenance thresholds.' },
  { icon: '⛽', title: 'Fuel Impact Analysis', desc: 'Correlate AC operation with fuel consumption to identify vehicles where reefer units are consuming disproportionate fuel.' },
  { icon: '🔔', title: 'Failure Alerts', desc: 'Instant SMS + app alert when AC turns off unexpectedly in transit, or when cargo temperature exceeds threshold despite AC being on.' },
  { icon: '🗺️', title: 'GPS + AC Combined View', desc: 'See both vehicle location and cargo condition on a single map view — no switching between screens.' },
]

const steps = [
  { title: 'AC Unit Integration', desc: 'Our technicians tap into the AC/reefer unit\'s power and status signals and connect temperature sensors inside the cargo area — 2–3 hours installation.' },
  { title: 'Configure Thresholds', desc: 'Set temperature thresholds for each cargo zone and define AC-off alert conditions based on your routes and cargo type.' },
  { title: 'Optimize Operations', desc: 'Use runtime reports to schedule AC maintenance before breakdowns occur and identify fuel-wasting patterns across your reefer fleet.' },
]

const useCases = [
  { icon: '🚛', title: 'Reefer Trucks', desc: 'Complete monitoring for dedicated refrigerated transport vehicles.' },
  { icon: '🚌', title: 'Luxury Buses', desc: 'Monitor cabin AC performance for passenger comfort compliance.' },
  { icon: '🛻', title: 'Refrigerated Vans', desc: 'Track cold chain for last-mile refrigerated delivery vehicles.' },
  { icon: '💊', title: 'Pharma Transport', desc: 'Ensure reefer units maintain exact temperature for drug shipments.' },
  { icon: '🧊', title: 'Ice Cream Fleet', desc: 'Deep-freeze monitoring with AC unit health tracking.' },
  { icon: '🥩', title: 'Meat & Seafood', desc: 'Continuous monitoring for perishable protein logistics.' },
]

const specs = [
  ['AC Status Detection', 'On/Off with timestamp'],
  ['Cargo Temperature', 'Real-time, ±0.5°C'],
  ['AC Performance Scoring', 'Cooling rate & efficiency index'],
  ['Fuel Correlation', 'AC-on vs AC-off consumption comparison'],
  ['Alert Types', 'AC failure, door breach, temp excursion'],
  ['Reporting', 'Daily/weekly AC runtime & fuel impact reports'],
  ['History', '90 days of AC and temperature logs'],
  ['Compatible Reefer Brands', 'Thermo King, Carrier, Daikin, generic'],
]

const faqs = [
  { q: 'What does AC & reefer tracking monitor?', a: 'It monitors AC unit on/off status, cargo area temperature in real time, AC runtime hours, cooling performance, and correlates AC operation with fuel consumption — all alongside GPS location data.' },
  { q: 'Can I get alerts when the AC unit fails mid-route?', a: 'Yes. The system detects AC failure instantly and fires an alert to the fleet manager and driver within 60 seconds, allowing them to take action before the cargo temperature rises to a dangerous level.' },
  { q: 'How does this reduce fuel costs?', a: 'By identifying when AC is running on empty return trips, or when specific reefer units are consuming more fuel than expected (a sign of degraded compressors), Trackdown customers typically save 8–15% on reefer fuel costs.' },
  { q: 'Which reefer brands are compatible?', a: 'Trackdown integrates with all major reefer brands including Thermo King, Carrier, Daikin, and generic aftermarket reefer units. Our technicians will confirm compatibility during the free fleet assessment.' },
]

export default function ACTracking() {
  const [openFaq, setOpenFaq] = useState(null)
  return (
    <>
      <SEO
        title="AC & Reefer Truck Monitoring System India | Trackdown"
        description="Monitor reefer AC status, cargo temperature, and fuel impact in real time. Instant failure alerts. Prevent cargo spoilage. For refrigerated trucks and cold chain vehicles."
        path="/solutions/ac-reefer-tracking"
        schemas={SCHEMAS}
      />
      <main className="solution-page">
        <section className="sol-hero">
          <div className="container">
            <div className="sol-hero__badge">AC & Reefer Monitoring</div>
            <h1>AC & Reefer Unit Monitoring for Refrigerated Vehicles</h1>
            <p className="sol-hero__sub">
              Know instantly if your reefer AC fails. Monitor cargo temperature, AC runtime, and fuel impact in real time — preventing spoilage before it happens.
            </p>
            <div className="sol-hero__actions">
              <a href="#demo" className="btn btn-primary btn-lg">Book Free Demo</a>
              <a href="#features" className="btn btn-ghost">See Features ↓</a>
            </div>
            <div className="sol-hero__stats">
              <div><div className="sol-hero__stat-num">&lt;60s</div><div className="sol-hero__stat-label">Failure Alert</div></div>
              <div><div className="sol-hero__stat-num">±0.5°C</div><div className="sol-hero__stat-label">Accuracy</div></div>
              <div><div className="sol-hero__stat-num">15%</div><div className="sol-hero__stat-label">Avg Fuel Saving</div></div>
              <div><div className="sol-hero__stat-num">90 days</div><div className="sol-hero__stat-label">Data History</div></div>
            </div>
          </div>
        </section>

        <section id="features" className="sol-features">
          <div className="container">
            <div className="section-label">Core Features</div>
            <h2>Complete Reefer Unit Visibility</h2>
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
            <h2>How AC Monitoring Works</h2>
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
            <h2>AC Monitoring FAQs</h2>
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
            <h2>Never Lose Cargo to AC Failure Again</h2>
            <p>One prevented spoilage event pays for years of monitoring. Book your free demo today.</p>
            <div className="btn-row">
              <a href="#demo" className="btn btn-primary btn-lg">Book Free Demo</a>
              <Link to="/solutions/temperature-monitoring" className="btn btn-ghost">See Temperature Monitoring →</Link>
            </div>
          </div>
        </section>

        <div id="demo"><DemoForm /></div>
      </main>
    </>
  )
}
