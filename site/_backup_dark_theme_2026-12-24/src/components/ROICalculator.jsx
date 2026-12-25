import { useState, useMemo } from 'react'
import './ROICalculator.css'

const THEFT_PCT = { low: 0.05, medium: 0.12, high: 0.22 }
const FUEL_SAVE = 0.26
const PLATFORM_PER_VEHICLE = 999

function fmt(n) {
  if (n >= 1e7)  return `₹${(n / 1e7).toFixed(1)} Cr`
  if (n >= 1e5)  return `₹${(n / 1e5).toFixed(1)}L`
  if (n >= 1e3)  return `₹${Math.round(n / 1e3)}K`
  return `₹${Math.round(n)}`
}

function AnimatedNumber({ value }) {
  return <span>{fmt(value)}</span>
}

export default function ROICalculator() {
  const [vehicles, setVehicles] = useState(25)
  const [fuelPerVehicle, setFuelPerVehicle] = useState(18000)
  const [theft, setTheft] = useState('medium')

  const roi = useMemo(() => {
    const totalFuel     = vehicles * fuelPerVehicle
    const fuelSaving    = totalFuel * FUEL_SAVE
    const theftSaving   = totalFuel * THEFT_PCT[theft]
    const totalSaving   = fuelSaving + theftSaving
    const platformCost  = vehicles * PLATFORM_PER_VEHICLE
    const netSaving     = totalSaving - platformCost
    const paybackMonths = platformCost / totalSaving
    const payback       = paybackMonths < 1 ? '< 1 mo' : `${Math.ceil(paybackMonths)} mo`
    const annual        = totalSaving * 12
    const fuelPct       = Math.round((fuelSaving / totalSaving) * 100)
    const theftPct      = 100 - fuelPct
    return { fuelSaving, theftSaving, totalSaving, platformCost, netSaving, payback, annual, fuelPct, theftPct }
  }, [vehicles, fuelPerVehicle, theft])

  return (
    <section className="roi reveal" id="roi-calculator">
      <div className="roi__glow" aria-hidden="true" />
      <div className="container">
        <div className="roi__header">
          <div className="section-label">ROI Calculator</div>
          <h2 className="section-title">How Much Will Your Fleet Save?</h2>
          <p className="section-sub">
            Indian fleet managers using Trackdown report 20–30% fuel savings and near-zero theft
            within 60 days. Enter your numbers below.
          </p>
        </div>

        <div className="roi__layout">
          {/* ── Inputs ── */}
          <div className="roi__inputs">
            <div className="roi__input-group">
              <div className="roi__label-row">
                <label className="roi__label" htmlFor="roi-vehicles">Number of Vehicles</label>
                <span className="roi__label-val">{vehicles}</span>
              </div>
              <input
                id="roi-vehicles"
                type="range" min="1" max="300" step="1"
                value={vehicles}
                onChange={e => setVehicles(+e.target.value)}
                className="roi__slider"
              />
              <div className="roi__ticks">
                <span>1</span><span>75</span><span>150</span><span>225</span><span>300</span>
              </div>
            </div>

            <div className="roi__input-group">
              <div className="roi__label-row">
                <label className="roi__label" htmlFor="roi-fuel">Monthly Fuel Cost / Vehicle</label>
                <span className="roi__label-val">{fmt(fuelPerVehicle)}</span>
              </div>
              <input
                id="roi-fuel"
                type="range" min="3000" max="60000" step="500"
                value={fuelPerVehicle}
                onChange={e => setFuelPerVehicle(+e.target.value)}
                className="roi__slider"
              />
              <div className="roi__ticks">
                <span>₹3K</span><span>₹16K</span><span>₹30K</span><span>₹45K</span><span>₹60K</span>
              </div>
            </div>

            <div className="roi__input-group">
              <label className="roi__label">Fuel Theft Risk Level</label>
              <div className="roi__radios">
                {[
                  { key: 'low',    label: 'Low',    sub: '~5% loss' },
                  { key: 'medium', label: 'Medium', sub: '~12% loss' },
                  { key: 'high',   label: 'High',   sub: '~22% loss' },
                ].map(({ key, label, sub }) => (
                  <label key={key} className={`roi__radio ${theft === key ? 'roi__radio--on' : ''}`}>
                    <input type="radio" name="theft" value={key} checked={theft === key}
                      onChange={() => setTheft(key)} />
                    <span className="roi__radio-label">{label}</span>
                    <span className="roi__radio-sub">{sub}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="roi__invest-box">
              <div className="roi__invest-row">
                <span>Platform investment</span>
                <strong>{fmt(roi.platformCost)}/mo</strong>
              </div>
              <div className="roi__invest-row roi__invest-row--net">
                <span>Net monthly savings</span>
                <strong className="roi__net-val">{fmt(Math.max(0, roi.netSaving))}/mo</strong>
              </div>
            </div>
          </div>

          {/* ── Results ── */}
          <div className="roi__results">
            <div className="roi__result-primary">
              <div className="roi__result-primary-label">Monthly Savings</div>
              <div className="roi__result-primary-val">
                <AnimatedNumber value={roi.totalSaving} />
              </div>
              <div className="roi__result-primary-sub">fuel efficiency + theft prevention</div>
            </div>

            <div className="roi__cards">
              <div className="roi__card">
                <div className="roi__card-label">Annual Savings</div>
                <div className="roi__card-val roi__card-val--accent">
                  <AnimatedNumber value={roi.annual} />
                </div>
                <div className="roi__card-sub">12-month total</div>
              </div>
              <div className="roi__card">
                <div className="roi__card-label">ROI Payback</div>
                <div className="roi__card-val roi__card-val--green">{roi.payback}</div>
                <div className="roi__card-sub">then pure profit</div>
              </div>
            </div>

            <div className="roi__breakdown">
              <div className="roi__breakdown-title">Savings Breakdown</div>

              <div className="roi__breakdown-item">
                <div className="roi__breakdown-row">
                  <span>⛽ Fuel efficiency (26% avg)</span>
                  <span>{fmt(roi.fuelSaving)}/mo</span>
                </div>
                <div className="roi__bar">
                  <div className="roi__bar-fill roi__bar-fill--blue" style={{ width: `${roi.fuelPct}%` }} />
                </div>
              </div>

              <div className="roi__breakdown-item">
                <div className="roi__breakdown-row">
                  <span>🛡️ Fuel theft prevention</span>
                  <span>{fmt(roi.theftSaving)}/mo</span>
                </div>
                <div className="roi__bar">
                  <div className="roi__bar-fill roi__bar-fill--cyan" style={{ width: `${roi.theftPct}%` }} />
                </div>
              </div>
            </div>

            <a href="#demo" className="btn btn-primary roi__cta">
              Get Custom ROI Report — Free
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <p className="roi__cta-note">No commitment · Free installation · Cancel anytime</p>
          </div>
        </div>
      </div>
    </section>
  )
}
