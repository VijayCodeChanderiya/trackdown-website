import { useState } from 'react'
import { Link } from 'react-router-dom'
import './SolutionFinder.css'

const STEPS = [
  {
    id: 'vehicle',
    question: 'What type of vehicles do you operate?',
    options: [
      { key: 'trucks',       label: 'Trucks & Lorries',        icon: '🚛', sub: 'Commercial transport, long-haul' },
      { key: 'reefer',       label: 'Refrigerated Vehicles',   icon: '❄️', sub: 'Pharma, food, dairy, cold chain' },
      { key: 'cars',         label: 'Cars & LCVs',             icon: '🚗', sub: 'Sales teams, deliveries, cabs' },
      { key: 'construction', label: 'Construction Equipment',  icon: '🏗️', sub: 'Excavators, dumpers, cranes' },
    ],
  },
  {
    id: 'challenge',
    question: "What's your biggest fleet challenge right now?",
    options: [
      { key: 'fuel',    label: 'High Fuel Costs',       icon: '⛽', sub: 'Suspect theft or wastage' },
      { key: 'track',   label: 'No Live Visibility',    icon: '📍', sub: "Can't see where vehicles are" },
      { key: 'temp',    label: 'Cargo Safety',          icon: '🌡️', sub: 'Temperature-sensitive goods' },
      { key: 'engine',  label: 'Engine & Maintenance',  icon: '🔧', sub: 'Breakdowns, high repair costs' },
    ],
  },
  {
    id: 'size',
    question: 'How many vehicles in your fleet?',
    options: [
      { key: '1-5',    label: '1–5',    icon: '🚗', sub: 'Starter fleet' },
      { key: '6-25',   label: '6–25',   icon: '🚙', sub: 'Growing fleet' },
      { key: '26-100', label: '26–100', icon: '🚛', sub: 'Business fleet' },
      { key: '100+',   label: '100+',   icon: '🏢', sub: 'Enterprise fleet' },
    ],
  },
]

const SOLUTIONS = {
  'basic-gps-tracking':       { name: 'Basic GPS Tracking',       price: '₹999/mo', icon: '📍', color: '#3B82F6', path: '/solutions/basic-gps-tracking',       benefits: ['Real-time map of all vehicles', 'Instant geofence & overspeed alerts', '90-day route history playback'] },
  'temperature-monitoring':   { name: 'Temperature Monitoring',   price: '₹1,499/mo', icon: '🌡️', color: '#22D3EE', path: '/solutions/temperature-monitoring',   benefits: ['Real-time cargo temp every 30s', 'Up to 4 sensors per vehicle', 'FSSAI & WHO GDP compliant reports'] },
  'ac-reefer-tracking':       { name: 'AC & Reefer Tracking',     price: '₹1,699/mo', icon: '❄️', color: '#818CF8', path: '/solutions/ac-reefer-tracking',       benefits: ['AC on/off status monitoring', 'Instant reefer failure alerts', 'Compatible with Thermo King & Carrier'] },
  'obd-tracker':              { name: 'OBD Tracker',              price: '₹799/mo',  icon: '🔌', color: '#34D399', path: '/solutions/obd-tracker',              benefits: ['60-second plug & play install', 'Engine diagnostics (RPM, DTCs)', 'Driver behaviour scoring'] },
  'fuel-monitoring':          { name: 'Fuel Monitoring',          price: '₹1,299/mo', icon: '⛽', color: '#FBBF24', path: '/solutions/fuel-monitoring',          benefits: ['±1–2% fuel level accuracy', 'Instant theft siphon alerts', '20–30% fuel saving guaranteed'] },
}

function recommend(vehicle, challenge, size) {
  if (vehicle === 'reefer') {
    if (challenge === 'temp')   return 'temperature-monitoring'
    if (challenge === 'engine') return 'ac-reefer-tracking'
    return 'temperature-monitoring'
  }
  if (vehicle === 'cars' || size === '1-5') {
    if (challenge === 'fuel')   return 'fuel-monitoring'
    return 'obd-tracker'
  }
  if (challenge === 'fuel')   return 'fuel-monitoring'
  if (challenge === 'temp')   return 'temperature-monitoring'
  if (challenge === 'engine') return 'obd-tracker'
  return 'basic-gps-tracking'
}

export default function SolutionFinder() {
  const [step, setStep]       = useState(0)
  const [answers, setAnswers] = useState({})
  const [result, setResult]   = useState(null)

  function pick(val) {
    const key = STEPS[step].id
    const next = { ...answers, [key]: val }
    setAnswers(next)
    if (step < STEPS.length - 1) {
      setStep(s => s + 1)
    } else {
      setResult(recommend(next.vehicle, next.challenge, next.size))
    }
  }

  function reset() { setStep(0); setAnswers({}); setResult(null) }

  const sol = result ? SOLUTIONS[result] : null
  const progress = result ? 100 : Math.round((step / STEPS.length) * 100)

  return (
    <section className="sf reveal" id="solution-finder">
      <div className="container">
        <div className="sf__header">
          <div className="section-label">Solution Finder</div>
          <h2 className="section-title">Which Solution Is Right for You?</h2>
          <p className="section-sub">Answer 3 quick questions and we'll recommend the perfect Trackdown solution for your fleet.</p>
        </div>

        <div className="sf__card">
          {/* Progress bar */}
          <div className="sf__progress">
            <div className="sf__progress-fill" style={{ width: `${progress}%` }} />
          </div>

          {!result ? (
            <div className="sf__step">
              <div className="sf__step-meta">
                <span className="sf__step-num">Step {step + 1} of {STEPS.length}</span>
              </div>
              <h3 className="sf__question">{STEPS[step].question}</h3>
              <div className="sf__options">
                {STEPS[step].options.map(opt => (
                  <button key={opt.key} className="sf__option" onClick={() => pick(opt.key)}>
                    <span className="sf__option-icon">{opt.icon}</span>
                    <div className="sf__option-text">
                      <span className="sf__option-label">{opt.label}</span>
                      <span className="sf__option-sub">{opt.sub}</span>
                    </div>
                    <svg className="sf__option-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>

              {step > 0 && (
                <button className="sf__back" onClick={() => setStep(s => s - 1)}>
                  ← Back
                </button>
              )}
            </div>
          ) : (
            <div className="sf__result">
              <div className="sf__result-badge">✅ Recommended for you</div>
              <div className="sf__result-icon" style={{ background: `${sol.color}18`, borderColor: `${sol.color}40` }}>
                {sol.icon}
              </div>
              <h3 className="sf__result-name">{sol.name}</h3>
              <div className="sf__result-price">Starting at {sol.price} per vehicle</div>

              <ul className="sf__result-benefits">
                {sol.benefits.map((b, i) => (
                  <li key={i}>
                    <span className="sf__check">✓</span>
                    {b}
                  </li>
                ))}
              </ul>

              <div className="sf__result-actions">
                <Link to={sol.path} className="btn btn-primary sf__result-cta">
                  Explore {sol.name}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <a href="#demo" className="btn btn-outline sf__result-demo">
                  Book Free Demo
                </a>
              </div>

              <button className="sf__restart" onClick={reset}>
                ↩ Start over
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
