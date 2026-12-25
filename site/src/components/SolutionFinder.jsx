import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'
import { featured, solutions } from '../data/site'
import './SolutionFinder.css'

const STEPS = [
  {
    id: 'vehicle',
    label: 'Vehicles',
    question: 'What type of vehicles do you operate?',
    options: [
      { key: 'waste', label: 'Garbage vehicles', sub: 'Municipal bodies and contractors' },
      { key: 'bus', label: 'School & staff buses', sub: 'Schools, colleges, bus operators' },
      { key: 'trucks', label: 'Trucks & lorries', sub: 'Commercial transport, long haul' },
      { key: 'reefer', label: 'Refrigerated vehicles', sub: 'Pharma, food, dairy, cold chain' },
      { key: 'cars', label: 'Cars & LCVs', sub: 'Sales teams, deliveries, cabs' },
      { key: 'construction', label: 'Construction equipment', sub: 'Excavators, dumpers, cranes' },
    ],
  },
  {
    id: 'challenge',
    label: 'Challenge',
    question: "What's your biggest fleet challenge right now?",
    options: [
      { key: 'fuel', label: 'High fuel costs', sub: 'Suspected theft or wastage' },
      { key: 'track', label: 'No live visibility', sub: "Can't see where vehicles are" },
      { key: 'temp', label: 'Cargo safety', sub: 'Temperature-sensitive goods' },
      { key: 'engine', label: 'Engine & maintenance', sub: 'Breakdowns, repair costs' },
    ],
  },
  {
    id: 'size',
    label: 'Fleet size',
    question: 'How many vehicles are in your fleet?',
    options: [
      { key: '1-5', label: '1–5', sub: 'Starter fleet' },
      { key: '6-25', label: '6–25', sub: 'Growing fleet' },
      { key: '26-100', label: '26–100', sub: 'Business fleet' },
      { key: '100+', label: '100+', sub: 'Enterprise fleet' },
    ],
  },
]

function recommend({ vehicle, challenge, size }) {
  if (vehicle === 'reefer') return challenge === 'engine' ? 'ac-reefer-tracking' : 'temperature-monitoring'
  if (challenge === 'fuel') return 'fuel-monitoring'
  if (vehicle === 'cars' || size === '1-5') return 'obd-tracker'
  if (challenge === 'temp') return 'temperature-monitoring'
  if (challenge === 'engine') return 'obd-tracker'
  return 'basic-gps-tracking'
}

export default function SolutionFinder() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)

  function pick(value) {
    const direct = { waste: 'smart-waste-management', bus: 'smart-school-bus' }[value]
    if (direct) return setResult(featured.find(f => f.key === direct))
    const next = { ...answers, [STEPS[step].id]: value }
    setAnswers(next)
    if (step < STEPS.length - 1) setStep(step + 1)
    else setResult(solutions.find(s => s.key === recommend(next)))
  }

  function reset() { setStep(0); setAnswers({}); setResult(null) }

  const progress = result ? 100 : Math.round((step / STEPS.length) * 100)

  return (
    <section className="section sf" id="solution-finder">
      <div className="container sf__inner">
        <div>
          <span className="label">Find Your Solution</span>
          <h2 className="section-title">Three questions. One recommendation.</h2>
          <p className="section-sub">Tell us what you drive and what is costing you, and see which Trackdown solution fits.</p>
          <ul className="sf__ticks">
            {['No sign-up needed', 'Takes under a minute', 'Free demo if you want one'].map(t => (
              <li key={t}><Icon name="check" size={15} /> {t}</li>
            ))}
          </ul>
        </div>

        <div className="sf__card">
          <div className="sf__meta">
            <span>{result ? 'Your match' : `Step ${step + 1} – ${STEPS[step].label}`}</span>
            <span>{progress}%</span>
          </div>
          <div className="sf__progress"><div style={{ width: `${progress}%` }} /></div>

          {!result ? (
            <>
              <h3>{STEPS[step].question}</h3>
              <div className="sf__options">
                {STEPS[step].options.map(o => (
                  <button type="button" key={o.key} className="sf__option" onClick={() => pick(o.key)}>
                    <span><strong>{o.label}</strong><small>{o.sub}</small></span>
                    <Icon name="arrow" size={16} />
                  </button>
                ))}
              </div>
              {step > 0 && <button type="button" className="sf__back" onClick={() => setStep(step - 1)}>← Back</button>}
            </>
          ) : (
            <>
              <h3>{result.name}</h3>
              <p className="sf__price">{result.price ? `From ${result.price} per vehicle per month` : 'Priced for your vehicle count'}</p>
              <ul className="sf__benefits">
                {result.points.map(p => <li key={p}><Icon name="check" size={15} /> {p}</li>)}
              </ul>
              <div className="sf__actions">
                <Link to={result.path} className="btn btn-blue">View solution</Link>
                <Link to={`${result.path}#demo`} className="btn btn-outline">Book free demo</Link>
              </div>
              <button type="button" className="sf__back" onClick={reset}>↩ Start over</button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
