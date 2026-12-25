import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import DemoForm from '../../components/DemoForm'
import './SolutionPage.css'

const SCHEMAS = [
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Trackdown Fuel Monitoring System India',
    description: 'Real-time fuel level monitoring for commercial fleets. BLE wireless or hardwired sensors. Instant fuel theft alerts. Typical savings: 20–30% on fuel costs.',
    brand: { '@type': 'Brand', name: 'Trackdown' },
    offers: { '@type': 'Offer', priceCurrency: 'INR', price: '1299', unitText: 'per vehicle per month', availability: 'https://schema.org/InStock' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '198', bestRating: '5' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question', name: 'How does GPS fuel monitoring prevent fuel theft?', acceptedAnswer: { '@type': 'Answer', text: 'Trackdown\'s fuel sensor monitors fuel level in real time. Any sudden drop (e.g., 20+ litres while parked) triggers an instant SMS and app alert — a classic siphoning signature. All refuelling events are also logged with location, time, and quantity, making under-filling fraud immediately detectable.' } },
      { '@type': 'Question', name: 'What is the difference between BLE and hardwired fuel sensors?', acceptedAnswer: { '@type': 'Answer', text: 'BLE (Bluetooth Low Energy) sensors require no wiring — they mount via a tank adapter and communicate wirelessly with the GPS device, with ±2% accuracy. Hardwired capacitive sensors are connected directly to the tank for ±1% accuracy, recommended for large fleets and high-value applications.' } },
      { '@type': 'Question', name: 'How much fuel savings can I expect?', acceptedAnswer: { '@type': 'Answer', text: 'Trackdown customers report average fuel savings of 20–30% after installation, through a combination of theft prevention, idle time reduction, and driver behaviour improvements. ROI is typically achieved within 60 days.' } },
      { '@type': 'Question', name: 'What size tanks can the fuel sensor handle?', acceptedAnswer: { '@type': 'Answer', text: 'Trackdown fuel sensors work on tanks from 50 litres to 1,000+ litres. For trucks with dual tanks, two sensors can be installed and monitored independently on the same dashboard.' } },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://trackdown.in/' },
      { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://trackdown.in/solutions' },
      { '@type': 'ListItem', position: 3, name: 'Fuel Monitoring', item: 'https://trackdown.in/solutions/fuel-monitoring' },
    ],
  },
]

const features = [
  { icon: '📊', title: 'Real-Time Fuel Level', desc: 'Live fuel tank level with ±1–2% accuracy. See your entire fleet\'s fuel status at a glance on a single dashboard.' },
  { icon: '🚨', title: 'Fuel Theft Detection', desc: 'Instant alert on any sudden fuel drop exceeding your threshold — detecting siphoning, nozzle fraud, and tank-to-tank transfers.' },
  { icon: '🔄', title: 'Refuelling Verification', desc: 'Every fill is logged: time, GPS location, quantity added, and cost. Cross-reference with fuel card transactions to catch under-filling.' },
  { icon: '📈', title: 'Consumption Reports', desc: 'Actual km/litre per vehicle and driver. Compare against expected consumption to identify inefficient drivers, routes, and mechanical issues.' },
  { icon: '📶', title: 'BLE Wireless Option', desc: 'No tank wiring required. BLE sensor mounts via adapter and communicates wirelessly — ideal for quick deployment or leased vehicles.' },
  { icon: '🎯', title: 'Hardwired Precision', desc: 'Capacitive sensor wired directly to the tank for maximum accuracy (±1%). Recommended for high-value cargo and large-tank HCVs.' },
]

const steps = [
  { title: 'Choose Your Sensor Type', desc: 'BLE wireless for quick deployment (no wiring, 90-min install), or hardwired capacitive for maximum accuracy (3-hr install). Our team recommends the right option for each vehicle.' },
  { title: 'Set Theft Alert Thresholds', desc: 'Configure the minimum fuel drop that triggers an alert (e.g., 15 litres) and working-hours windows for after-hours vehicle access alerts.' },
  { title: 'Monitor, Save, Report', desc: 'View live fuel levels, receive instant theft alerts, and download weekly consumption reports showing savings versus your pre-installation baseline.' },
]

const useCases = [
  { icon: '🚛', title: 'HCV & Trucks', desc: 'Large-tank trucks with high theft exposure benefit most from fuel monitoring.' },
  { icon: '🚌', title: 'Bus Fleets', desc: 'Monitor fuel for intercity and intra-city bus operators.' },
  { icon: '🚜', title: 'Agriculture', desc: 'Track fuel in tractors and farm equipment at remote locations.' },
  { icon: '🏗️', title: 'Construction', desc: 'Monitor generators, excavators, and equipment fuel at job sites.' },
  { icon: '🛣️', title: 'Logistics', desc: 'Cut fuel costs across long-haul transport corridors.' },
  { icon: '🏭', title: 'Industrial Fleets', desc: 'Monitor fuel in industrial vehicles, forklifts, and equipment.' },
]

const specs = [
  ['BLE Sensor Accuracy', '±2% of tank volume'],
  ['Hardwired Accuracy', '±1% of tank volume'],
  ['Tank Size Range', '50 to 1,000+ litres'],
  ['Dual-Tank Support', 'Yes — 2 sensors, independent monitoring'],
  ['Refuel Detection', 'Automatic, within 60 seconds'],
  ['Theft Alert Latency', '< 60 seconds'],
  ['BLE Battery Life', '6–12 months'],
  ['History', '90 days of fuel data with graphing'],
]

const faqs = [
  { q: 'How does it prevent fuel theft?', a: 'The sensor monitors fuel level continuously. Any sudden drop (you set the threshold, e.g., 20 litres) while the vehicle is parked fires an instant alert with GPS location and time — the signature of fuel siphoning. Refuelling events are also logged to catch under-filling at the pump.' },
  { q: 'BLE vs. hardwired — which should I choose?', a: 'BLE wireless: quick 90-min install, no tank wiring, ±2% accuracy, battery-powered. Great for quick deployment or leased vehicles. Hardwired capacitive: 3-hr install, ±1% accuracy, continuous power. Best for large tanks, high-value fleets, and critical accuracy requirements. We\'ll recommend the right option for your specific vehicles during the fleet assessment.' },
  { q: 'How much fuel savings can I expect?', a: 'Trackdown customers report 20–30% average fuel savings. This comes from: (1) theft prevention, (2) idle time reduction (drivers don\'t leave engines running when they know fuel is monitored), and (3) consumption-based driver coaching. ROI is typically within 60 days.' },
  { q: 'Can I monitor dual-tank vehicles?', a: 'Yes. Two fuel sensors can be installed in dual-tank trucks (common in HCVs) and monitored independently on the same dashboard. Total fleet fuel consumption is aggregated automatically.' },
  { q: 'Does it work with fuel cards?', a: 'Yes. Trackdown\'s fuel reports show every refuelling event with quantity and location. Cross-reference this with your fuel card statements to identify any discrepancy in real time, not at the end of the month.' },
]

export default function FuelMonitoring() {
  const [openFaq, setOpenFaq] = useState(null)
  return (
    <>
      <SEO
        title="Fleet Fuel Monitoring System India — BLE & Wired Sensors | Trackdown"
        description="Real-time fuel level monitoring. Instant fuel theft alerts. BLE wireless or hardwired sensors. Typical savings 20-30%. ROI in 60 days. For trucks, buses, HCVs."
        path="/solutions/fuel-monitoring"
        schemas={SCHEMAS}
      />
      <main className="solution-page">
        <section className="sol-hero">
          <div className="container">
            <div className="sol-hero__badge">Fuel Monitoring Solution</div>
            <h1>Fleet Fuel Monitoring System — Stop Fuel Theft Cold</h1>
            <p className="sol-hero__sub">
              Real-time fuel level monitoring with instant theft alerts. BLE wireless or hardwired sensors. Trackdown customers save an average of 20–30% on fuel within 60 days — from ₹1,299/month.
            </p>
            <div className="sol-hero__actions">
              <a href="#demo" className="btn btn-primary btn-lg">Book Free Demo</a>
              <a href="#compare" className="btn btn-ghost">BLE vs Wired ↓</a>
            </div>
            <div className="sol-hero__stats">
              <div><div className="sol-hero__stat-num">20–30%</div><div className="sol-hero__stat-label">Avg Fuel Saving</div></div>
              <div><div className="sol-hero__stat-num">±1%</div><div className="sol-hero__stat-label">Sensor Accuracy</div></div>
              <div><div className="sol-hero__stat-num">60 days</div><div className="sol-hero__stat-label">ROI Payback</div></div>
              <div><div className="sol-hero__stat-num">&lt;60s</div><div className="sol-hero__stat-label">Theft Alert</div></div>
            </div>
          </div>
        </section>

        <section id="features" className="sol-features">
          <div className="container">
            <div className="section-label">Core Features</div>
            <h2>Complete Fuel Visibility and Control</h2>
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

        <section id="compare" className="sol-compare">
          <div className="container">
            <h2>BLE Wireless vs Hardwired: Which Is Right for You?</h2>
            <div className="sol-compare-grid">
              <div className="sol-compare-card">
                <h3>BLE Wireless Sensor</h3>
                <span className="sol-compare-badge">Quick Deploy</span>
                <ul>
                  <li>No tank wiring required</li>
                  <li>90-minute installation</li>
                  <li>±2% accuracy (tank volume)</li>
                  <li>Battery-powered (6–12 months)</li>
                  <li>Easy to move between vehicles</li>
                  <li>Ideal for 1–20 vehicles</li>
                </ul>
              </div>
              <div className="sol-compare-card sol-compare-card--primary">
                <h3>Hardwired Capacitive Sensor</h3>
                <span className="sol-compare-badge">Maximum Accuracy</span>
                <ul>
                  <li>Directly wired to fuel tank</li>
                  <li>3-hour professional installation</li>
                  <li>±1% accuracy (highest available)</li>
                  <li>Continuous power — no batteries</li>
                  <li>Millimetre-precision readings</li>
                  <li>Ideal for large fleets & HCVs</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="sol-how">
          <div className="container">
            <h2>How Fuel Monitoring Works</h2>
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
            <h2>Fuel Monitoring FAQs</h2>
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
            <h2>Book a Free Fuel Audit</h2>
            <p>We'll estimate your monthly pilferage losses and show you an ROI timeline. No obligation.</p>
            <div className="btn-row">
              <a href="#demo" className="btn btn-primary btn-lg">Book Free Audit</a>
              <Link to="/blog/fuel-monitoring-prevent-fuel-theft-india" className="btn btn-ghost">Read Fuel Theft Guide →</Link>
            </div>
          </div>
        </section>

        <div id="demo"><DemoForm /></div>
      </main>
    </>
  )
}
