import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'
import { featured, solutions } from '../data/site'
import './SolutionFinder.css'

const STEPS = [
  {
    id: 'vehicle',
    question: 'What do you run?',
    options: [
      ['waste', 'Garbage vehicles', 'City or contractor'],
      ['bus', 'School or staff buses', 'School, college or bus operator'],
      ['trucks', 'Trucks', 'Transport and long routes'],
      ['reefer', 'Refrigerated vehicles', 'Milk, medicine, frozen food'],
      ['cars', 'Cars and small vans', 'Sales, delivery, cabs'],
      ['construction', 'Site machines', 'Excavators, dumpers, cranes'],
    ],
  },
  {
    id: 'problem',
    question: 'What worries you most?',
    options: [
      ['fuel', 'Diesel', 'Bills are high, or fuel goes missing'],
      ['track', 'Where they are', 'You keep calling the driver'],
      ['temp', 'The cargo', 'It must stay cold'],
      ['engine', 'Breakdowns', 'Repairs and time off the road'],
    ],
  },
  {
    id: 'size',
    question: 'How many vehicles?',
    options: [['1-5', '1 to 5'], ['6-25', '6 to 25'], ['26-100', '26 to 100'], ['100+', 'More than 100']],
  },
]

function recommend({ vehicle, problem, size }) {
  if (vehicle === 'reefer') return problem === 'engine' ? 'ac-reefer-tracking' : 'temperature-monitoring'
  if (problem === 'fuel') return 'fuel-monitoring'
  if (vehicle === 'cars' || size === '1-5') return 'obd-tracker'
  if (problem === 'temp') return 'temperature-monitoring'
  if (problem === 'engine') return 'obd-tracker'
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

  return (
    <section className="section" id="solution-finder">
      <div className="container sf">
        <div>
          <h2 className="title">Three questions, one answer</h2>
          <p className="section-sub">Tell us what you run and what worries you. We will point you to the right system. No sign-up.</p>
        </div>

        <div className="sf__card" aria-live="polite">
          {!result ? (
            <>
              <p className="sf__step">Question {step + 1} of {STEPS.length}</p>
              <h3>{STEPS[step].question}</h3>
              <div className="sf__options">
                {STEPS[step].options.map(([key, label, sub]) => (
                  <button type="button" key={key} className="sf__option" onClick={() => pick(key)}>
                    <span><b>{label}</b>{sub && <small>{sub}</small>}</span>
                    <Icon name="arrow" size={18} />
                  </button>
                ))}
              </div>
              {step > 0 && <button type="button" className="sf__back link" onClick={() => setStep(step - 1)}>Go back</button>}
            </>
          ) : (
            <>
              <p className="sf__step">Start with this</p>
              <h3><Icon name={result.icon} size={32} /> {result.name}</h3>
              <p>{result.desc}</p>
              <ul className="ticks">{result.points.map(p => <li key={p}><Icon name="check" size={18} /> {p}</li>)}</ul>
              <p className="sf__price">{result.price ? `From ${result.price} a month per vehicle` : 'Price depends on how many vehicles you have'}</p>
              <div className="btn-row">
                <Link to={result.path} className="btn btn-dark">See how it works</Link>
                <Link to={`${result.path}#demo`} className="btn btn-outline">Get a demo</Link>
              </div>
              <button type="button" className="sf__back link" onClick={reset}>Start again</button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
