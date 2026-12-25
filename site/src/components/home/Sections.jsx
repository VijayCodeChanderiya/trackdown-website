import { Link } from 'react-router-dom'
import Icon from '../Icon'
import HeroDashboard from '../HeroDashboard'
import '../../pages/featured/Featured.css'
import Photo from '../Photo'
import { featured, solutions, extraModules, platformCapability, industries } from '../../data/site'

export function SectionHead({ label, title, sub }) {
  return (
    <div className="section-head">
      <span className="label">{label}</span>
      <h2 className="section-title">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  )
}

const numbers = [
  ['7', 'Tracking solutions'],
  ['10s', 'Update interval while moving'],
  ['90 days', 'Route history'],
  ['3–5 m', 'GPS accuracy, open sky'],
]

export function NumbersStrip() {
  return (
    <section className="numbers">
      <div className="container">
        <p className="numbers__title">What you get with Trackdown</p>
        <ul className="numbers__list">
          {numbers.map(([v, l]) => <li key={l}><strong>{v}</strong><span>{l}</span></li>)}
        </ul>
      </div>
    </section>
  )
}

export function Spotlight() {
  return (
    <section className="section" id="featured">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Complete Systems for Cities and Schools</h2>
          <p className="section-sub">Tracking, apps and reports built around one job.</p>
        </div>
        <div className="spot">
          {featured.map(f => (
            <article key={f.key} className={`spot__card spot__card--${f.theme}`}>
              <Photo name={f.photo} alt={f.alt} sizes="(max-width: 760px) 100vw, 640px" />
              <small>{f.tag}</small>
              <h3>{f.name}</h3>
              <p>{f.desc}</p>
              <ul>{f.points.map(p => <li key={p}><Icon name="check" size={15} /> {p}</li>)}</ul>
              <Link to={f.path} className="spot__go">{f.cta} <Icon name="arrow" size={16} /></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Modules() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead label="More From the Platform" title="Add These When You Need Them"
          sub="Availability depends on the vehicle and the device. We confirm it before you order." />
        <ul className="mods">
          {extraModules.map(([icon, t, d]) => <li key={t}><Icon name={icon} size={22} /><div><h3>{t}</h3><p>{d}</p></div></li>)}
        </ul>
      </div>
    </section>
  )
}

const BARS = [38, 56, 44, 72, 60, 88, 66]

function ReportArt() {
  return (
    <svg viewBox="0 0 320 180" className="report-art" aria-hidden="true">
      <rect width="320" height="180" fill="#0B1430" />
      {BARS.map((h, i) => (
        <rect key={i} x={40 + i * 36} y={140 - h} width="20" height={h} rx="4" fill={i === 5 ? '#E5232F' : '#3B82F6'} />
      ))}
      <path d="M50 92 L86 74 L122 84 L158 52 L194 66 L230 34 L266 58" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" pathLength="1" />
    </svg>
  )
}

export function Capabilities() {
  return (
    <section className="section section--alt" id="features">
      <div className="container">
        <SectionHead label="Core Capabilities" title="Fleet Tracking & Monitoring Solutions"
          sub="Start with live tracking and add fuel, temperature, reefer or engine monitoring as your fleet needs it." />
        <div className="grid grid--3">
          {[...solutions, platformCapability].map(c => (
            <article key={c.key} className="card cap">
              <div className="cap__media">
                {c.photo
                  ? <Photo name={c.photo} alt={c.alt} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px" />
                  : <ReportArt />}
                <span className="card__icon"><Icon name={c.icon} /></span>
              </div>
              <h3>{c.name}</h3>
              <p>{c.desc}</p>
              <ul className="cap__points">
                {c.points.map(p => <li key={p}><Icon name="check" size={14} /> {p}</li>)}
              </ul>
              <div className="cap__foot">
                <span className="cap__chip">{c.chip}</span>
                <Link to={c.path}>Explore <Icon name="arrow" size={14} /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Industries() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead label="Industry Verticals" title="Built for the Way Your Fleet Works"
          sub="The same platform, set up around the alerts and reports your line of business needs." />
        <div className="ind-photos">
          {industries.filter(i => i.photo).map(i => (
            <article key={i.name} className="ind-photo">
              <Photo name={i.photo} alt={i.alt} sizes="(max-width: 640px) 100vw, 640px" />
              <div><h3>{i.to ? <Link to={i.to}>{i.name}</Link> : i.name}</h3><p>{i.desc}</p></div>
            </article>
          ))}
        </div>
        <ul className="ind-list">
          {industries.filter(i => !i.photo).map(i => (
            <li key={i.name}>
              <Icon name={i.icon} size={24} />
              <div><h3>{i.to ? <Link to={i.to}>{i.name}</Link> : i.name}</h3><p>{i.desc}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const reasons = [
  ['wrench', 'Doorstep Installation', 'Technicians fit the device where your vehicles are, at no installation charge.'],
  ['unlock', 'No Lock-In Contracts', 'Month-to-month plans. Upgrade, downgrade or cancel when you need to.'],
  ['signal', 'Multi-Network SIM', 'Connects across major Indian networks and syncs stored data after dead zones.'],
  ['bell', 'Alerts That Reach You', 'Overspeed, geofence, ignition, idle and tamper alerts by SMS and app.'],
  ['phone', 'Web & Mobile Apps', 'The same live view in a browser, on Android and on iPhone.'],
  ['chat', 'English & Hindi Support', 'Talk to the team by phone or WhatsApp in the language you work in.'],
  ['home', 'Based in Indore', 'A local team for businesses in Madhya Pradesh and across India.'],
  ['rupee', 'Per-Vehicle Pricing', 'You pay for the vehicles you track, at a published monthly rate.'],
]

export function WhyUs() {
  return (
    <section className="section why on-dark">
      <div className="container">
        <SectionHead label="Why Trackdown" title="Simple to Start. Easy to Reach."
          sub="Eight things you can expect from us on every installation." />
        <div className="grid grid--4">
          {reasons.map(([icon, title, desc]) => (
            <article key={title} className="why__card">
              <span className="why__icon"><Icon name={icon} /></span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const phases = [
  ['Free Demo & Fleet Review', 'We look at your vehicles, routes and problems, and show the product on a live screen.'],
  ['Plan & Quotation', 'We agree the devices, sensors, alerts and price for your fleet before any work starts.'],
  ['Installation & Setup', 'Technicians fit the devices and configure your geofences, speed limits and users.'],
  ['Go Live & Support', 'Your team gets a walkthrough, and we stay reachable for changes and questions.'],
]

export function Process() {
  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <SectionHead label="How It Works" title="Four Steps From Enquiry to Live Map" />
        <ol className="grid grid--4 steps">
          {phases.map(([title, desc], i) => (
            <li key={title} className="card step">
              <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
              <small>Step {i + 1}</small>
              <h3>{title}</h3>
              <p>{desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const tracked = {
  Location: ['Live position', 'Speed & heading', 'Route replay', 'Geofences'],
  Engine: ['Ignition on/off', 'Idle time', 'RPM & fault codes', 'Driver behaviour'],
  Fuel: ['Tank level', 'Refills', 'Siphoning alerts', 'Dual tanks'],
  Temperature: ['Cargo probes', 'AC / reefer status', 'Breach alerts', 'Trip reports'],
  Alerts: ['SMS', 'App push', 'Tamper', 'Overspeed'],
}

export function Tracked() {
  return (
    <section className="section section--alt">
      <div className="container">
        <SectionHead label="What We Monitor" title="The Data Behind Every Trip" />
        <div className="grid grid--5">
          {Object.entries(tracked).map(([group, items]) => (
            <div key={group} className="card tracked">
              <h3>{group}</h3>
              <ul>{items.map(i => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const platformPoints = [
  'Live vehicle tracking', 'Fuel level and theft alerts', 'Driver behaviour reports', 'Geofences and route history',
  'Temperature monitoring', 'AC and reefer status', 'Android and iOS apps', 'API access on Business plans',
]

export function Platform() {
  return (
    <section className="section">
      <div className="container platform">
        <div>
          <span className="label">The Trackdown Platform</span>
          <h2 className="section-title">One Dashboard for the Whole Fleet</h2>
          <p className="section-sub">Every device and sensor reports into the same screen, so your operations team checks one place.</p>
          <ul className="platform__points">
            {platformPoints.map(p => <li key={p}><Icon name="check" size={15} /> {p}</li>)}
          </ul>
          <div className="platform__actions">
            <Link to="/solutions" className="btn btn-blue">Explore Solutions</Link>
            <Link to="/contact" className="btn btn-outline">Request a Demo</Link>
          </div>
        </div>
        <figure className="platform__screen">
          <HeroDashboard />
          <figcaption>Illustrative dashboard with sample data.</figcaption>
        </figure>
      </div>
    </section>
  )
}

const hardware = [
  'Hardwired GPS tracker', 'Plug-and-play OBD-II tracker', 'Capacitive fuel sensor', 'BLE fuel sensor',
  'Temperature probes', 'AC / reefer status sensor',
]

export function Hardware() {
  return (
    <section className="section section--alt">
      <div className="container">
        <SectionHead label="Hardware" title="Devices and Sensors We Fit"
          sub="Choose the hardware that matches the vehicle and the problem you want to solve." />
        <ul className="chips">
          {hardware.map(h => <li key={h}><Icon name="check" size={15} /> {h}</li>)}
        </ul>
      </div>
    </section>
  )
}
