import { useState } from 'react'
import { solutions } from '../data/site'
import './ROICalculator.css'

const MONTHLY = Number(solutions.find(s => s.key === 'fuel-monitoring').price.replace(/\D/g, ''))
const rupees = n => `₹${Math.round(n).toLocaleString('en-IN')}`

const FIELDS = [
  ['vehicles', 'How many vehicles?', 1, 200, 1, v => v],
  ['fuel', 'Diesel for one vehicle in a month', 5000, 150000, 5000, rupees],
  ['loss', 'How much of it goes missing?', 1, 20, 1, v => `${v}%`],
]

/** What missing diesel costs. The visitor sets the loss, so we promise nothing. */
export default function ROICalculator() {
  const [v, setV] = useState({ vehicles: 20, fuel: 60000, loss: 5 })
  const gone = (v.vehicles * v.fuel * v.loss) / 100
  const cost = v.vehicles * MONTHLY

  return (
    <section className="section" id="roi-calculator">
      <div className="container roi">
        <div>
          <h2 className="title">What is missing diesel costing you?</h2>
          <p className="section-sub">Put in your own numbers. This is your estimate, not our promise.</p>
          <div className="roi__fields">
            {FIELDS.map(([key, label, min, max, step, show]) => (
              <label key={key}>
                <span>{label}<b className="num">{show(v[key])}</b></span>
                <input type="range" min={min} max={max} step={step} value={v[key]} onChange={e => setV({ ...v, [key]: +e.target.value })} />
              </label>
            ))}
          </div>
        </div>
        <div className="roi__out on-dark" aria-live="polite">
          <p>Gone every month</p>
          <strong className="num">{rupees(gone)}</strong>
          <dl>
            <div><dt>In a year</dt><dd>{rupees(gone * 12)}</dd></div>
            <div><dt>Fuel monitoring for {v.vehicles} {v.vehicles === 1 ? 'vehicle' : 'vehicles'}, from</dt><dd>{rupees(cost)} a month</dd></div>
          </dl>
          <p className="roi__say">{gone > cost
            ? `If we help you stop even ${Math.max(1, Math.ceil((cost / gone) * 100))}% of this loss, the system pays for itself.`
            : 'At this level the system costs more than the loss. Start with live GPS tracking instead.'}</p>
        </div>
      </div>
    </section>
  )
}
