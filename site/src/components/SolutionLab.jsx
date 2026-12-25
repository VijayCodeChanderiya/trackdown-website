import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'
import { solutions } from '../data/site'
import './SolutionLab.css'

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const push = (list, v, max = 80) => [...list.slice(-(max - 1)), v]

// Runs `tick` ten times a second, only while the panel is on screen.
export function useTick(tick) {
  const box = useRef(null)
  const fn = useRef(tick)
  fn.current = tick
  useEffect(() => {
    let id
    const obs = new IntersectionObserver(([e]) => {
      clearInterval(id)
      if (e.isIntersecting) id = setInterval(() => fn.current(), 100)
    })
    obs.observe(box.current)
    return () => { obs.disconnect(); clearInterval(id) }
  }, [])
  return box
}

export function useAlerts(first) {
  const [alerts, setAlerts] = useState([{ id: 0, kind: 'info', title: first }])
  const next = useRef(1)
  const add = (kind, title, detail) =>
    setAlerts(a => [{ id: next.current++, kind, title, detail }, ...a].slice(0, 3))
  return [alerts, add]
}

export function Shell({ box, scene, title, text, controls, alerts }) {
  return (
    <div className="lab__panel" ref={box}>
      <div className="lab__scene">{scene}</div>
      <div className="lab__side">
        <h3>{title}</h3>
        <p>{text}</p>
        <div className="lab__controls">{controls}</div>
        <div className="lab__phone">
          <span className="lab__phone-head"><Icon name="phone" size={15} /> What you receive</span>
          <ul aria-live="polite">
            {alerts.map(a => (
              <li key={a.id} className={`lab__alert lab__alert--${a.kind}`}>
                <b>{a.title}</b>
                {a.detail && <small>{a.detail}</small>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function Trace({ data, min, max, color, limit, limitLabel }) {
  const y = v => 88 - ((v - min) / (max - min)) * 80
  const pts = data.map((v, i) => `${(400 / 79) * (i + 80 - data.length)},${y(v).toFixed(1)}`).join(' ')
  return (
    <svg viewBox="0 0 400 96" className="lab__trace" aria-hidden="true">
      {limit !== undefined && (
        <>
          <line x1="0" x2="400" y1={y(limit)} y2={y(limit)} stroke="#FF8B93" strokeWidth="1.5" strokeDasharray="5 5" />
          <text x="4" y={y(limit) - 6} fill="#FF8B93" fontSize="12">{limitLabel}</text>
        </>
      )}
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  )
}

function FuelLab() {
  const [level, setLevel] = useState(72)
  const [trace, setTrace] = useState(() => Array(80).fill(72))
  const [mode, setMode] = useState('idle')
  const start = useRef(72)
  const [alerts, add] = useAlerts('Tank sensor online')

  const box = useTick(() => {
    let v = level
    if (mode === 'drain') v = Math.max(8, level - 0.9)
    if (mode === 'fill') v = Math.min(96, level + 1.6)
    setLevel(v)
    setTrace(t => push(t, v))
    if (mode === 'drain' && (start.current - v >= 22 || v <= 8)) {
      setMode('idle')
      add('danger', `Fuel drop: ${Math.round((start.current - v) * 3)} litres`, 'Vehicle parked, ignition off')
    }
    if (mode === 'fill' && v >= 96) {
      setMode('idle')
      add('ok', `Refill: ${Math.round((v - start.current) * 3)} litres`, 'Compare it with the pump bill')
    }
  })
  const run = m => { start.current = level; setMode(m) }

  return (
    <Shell box={box} alerts={alerts} title="Siphon some diesel"
      text="The truck is parked at night. Drain the tank and see how the drop shows up."
      controls={<>
        <button type="button" className="btn btn-primary" disabled={mode !== 'idle' || level <= 12} onClick={() => run('drain')}>Drain the tank</button>
        <button type="button" className="btn btn-outline" disabled={mode !== 'idle' || level >= 90} onClick={() => run('fill')}>Refill it</button>
      </>}
      scene={<>
        <div className="lab__tank" role="img" aria-label={`Tank at ${Math.round(level)} percent`}>
          <div className={`lab__fuel${mode !== 'idle' ? ' is-moving' : ''}`} style={{ height: `${level}%` }}>
            <svg viewBox="0 0 800 20" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 10 Q50 0 100 10 T200 10 T300 10 T400 10 T500 10 T600 10 T700 10 T800 10 V20 H0z" />
            </svg>
          </div>
          <i className="lab__probe" />
          <strong>{Math.round(level)}%</strong>
          <span>{Math.round(level * 3)} of 300 litres</span>
        </div>
        <Trace data={trace} min={0} max={100} color="#FBBF24" />
      </>} />
  )
}

function Truck({ temp, open, unit }) {
  const heat = clamp((temp - 4) / 12, 0, 1)
  return (
    <svg viewBox="0 0 420 210" className="lab__truck" role="img" aria-label={`Refrigerated truck, cargo at ${temp.toFixed(1)} degrees`}>
      <rect x="20" y="40" width="270" height="124" rx="8" fill="#EDF1FA" />
      <rect x="32" y="52" width="246" height="100" rx="4" fill={`rgb(${Math.round(56 + heat * 180)},${Math.round(150 - heat * 70)},${Math.round(230 - heat * 150)})`} />
      {[0, 1, 2, 3].map(i => (
        <g key={i}>
          <rect x={48 + i * 56} y="106" width="46" height="40" rx="3" fill="#fff" opacity="0.92" />
          <rect x={48 + i * 56} y="122" width="46" height="7" fill="#1D4ED8" opacity="0.7" />
        </g>
      ))}
      {unit && [66, 80, 94].map((y, i) => (
        <path key={y} className="lab__air" style={{ animationDelay: `${i * 0.25}s` }} d={`M270 ${y} q-20 -7 -40 0 t-40 0 t-40 0 t-40 0`} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      ))}
      <rect x="20" y="40" width="12" height="124" fill="#94A3B8" className={`lab__door${open ? ' is-open' : ''}`} />
      <rect x="292" y="34" width="34" height="44" rx="5" fill="#CBD5E1" />
      <g className={unit ? 'lab__fan is-on' : 'lab__fan'}>
        <circle cx="309" cy="56" r="13" fill="#334155" />
        <path d="M309 56 V45 M309 56 L318.5 61.5 M309 56 L299.5 61.5" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />
      </g>
      <path d="M296 84 h52 q12 0 18 12 l18 34 q4 8 4 16 v18 h-92z" fill="#2563EB" />
      <path d="M318 96 h28 q6 0 9 6 l13 25 h-50z" fill="#BFDBFE" />
      <rect x="20" y="162" width="368" height="8" fill="#334155" />
      {[76, 122, 338].map(x => (
        <g key={x}><circle cx={x} cy="174" r="19" fill="#1E293B" stroke="#475569" strokeWidth="3" /><circle cx={x} cy="174" r="7" fill="#94A3B8" /></g>
      ))}
    </svg>
  )
}

function ClimateLab({ reefer }) {
  const [temp, setTemp] = useState(4)
  const [trace, setTrace] = useState(() => Array(80).fill(4))
  const [fault, setFault] = useState(false)
  const [alerts, add] = useAlerts(reefer ? 'Reefer unit running' : 'Cargo steady at 4.0°C')
  const breached = useRef(false)

  const box = useTick(() => {
    const target = fault ? 16 : 4
    const v = temp + (target - temp) * (fault ? 0.012 : 0.03) + (Math.random() - 0.5) * 0.08
    setTemp(v)
    setTrace(t => push(t, v))
    if (v > 8 && !breached.current) {
      breached.current = true
      add('danger', 'Cargo above 8°C', 'TD-301 · call the driver now')
    }
    if (v < 7 && breached.current && !fault) {
      breached.current = false
      add('ok', 'Cargo back in range', 'Breach saved to the trip report')
    }
  })

  const toggle = () => {
    const now = !fault
    setFault(now)
    if (reefer) add(now ? 'warn' : 'info', now ? 'Reefer unit switched off' : 'Reefer unit running again')
    else if (now) add('warn', 'Temperature rising', 'Probe 1, rear of cargo box')
  }

  return (
    <Shell box={box} alerts={alerts}
      title={reefer ? 'Switch the reefer off' : 'Leave the door open'}
      text={reefer
        ? 'Status and temperature are watched separately, so you hear about the unit before the cargo warms.'
        : 'Open the cargo door and watch the probe. The dashed line is the limit you choose.'}
      controls={
        <button type="button" className={`btn ${fault ? 'btn-outline' : 'btn-primary'}`} onClick={toggle}>
          {reefer ? (fault ? 'Switch unit back on' : 'Switch unit off') : (fault ? 'Close the door' : 'Open the cargo door')}
        </button>
      }
      scene={<>
        <div className={`lab__readout${temp > 8 ? ' is-hot' : ''}`}><b>{temp.toFixed(1)}°C</b><span>Cargo temperature</span></div>
        <Truck temp={temp} open={!reefer && fault} unit={!(reefer && fault)} />
        <Trace data={trace} min={0} max={18} color="#7DD3FC" limit={8} limitLabel="Limit 8°C" />
      </>} />
  )
}

function Gauge({ value, max, label, unit, warn }) {
  const ratio = clamp(value / max, 0, 1)
  return (
    <svg viewBox="0 0 200 150" className="lab__gauge" role="img" aria-label={`${label} ${Math.round(value)} ${unit}`}>
      <path d="M35 130 A75 75 0 1 1 165 130" fill="none" stroke="rgba(148,163,184,0.22)" strokeWidth="13" strokeLinecap="round" />
      <path d="M35 130 A75 75 0 1 1 165 130" pathLength="100" fill="none" stroke={warn ? '#FF5763' : '#60A5FA'} strokeWidth="13"
        strokeLinecap="round" strokeDasharray={`${ratio * 100} 200`} />
      <text x="100" y="100" textAnchor="middle" fill="#fff" fontSize="38" fontWeight="800">{Math.round(value).toLocaleString('en-IN')}</text>
      <text x="100" y="124" textAnchor="middle" fill="#94A3B8" fontSize="14">{unit}</text>
    </svg>
  )
}

function ObdLab() {
  const [throttle, setThrottle] = useState(40)
  const [speed, setSpeed] = useState(48)
  const [score, setScore] = useState(92)
  const [braking, setBraking] = useState(false)
  const [alerts, add] = useAlerts('OBD tracker plugged in')
  const over = useRef(false)

  const box = useTick(() => {
    const v = braking ? Math.max(0, speed - 7) : speed + (throttle * 1.3 - speed) * 0.05
    setSpeed(v)
    if (braking && v <= 4) setBraking(false)
    if (v > 80 && !over.current) {
      over.current = true
      setScore(s => Math.max(0, s - 4))
      add('warn', `Overspeed: ${Math.round(v)} km/h`, 'Limit 80 · score −4')
    }
    if (v < 75) over.current = false
  })
  const brake = () => {
    add('danger', 'Harsh braking', `From ${Math.round(speed)} km/h · score −6`)
    setScore(s => Math.max(0, s - 6))
    setThrottle(20)
    setBraking(true)
  }
  const gear = clamp(Math.floor(speed / 24), 0, 4)
  const rpm = speed < 2 ? 800 : 1100 + (speed - gear * 24) * 62 + throttle * 9

  return (
    <Shell box={box} alerts={alerts} title="Drive it hard"
      text="Push the accelerator past 80 km/h or stamp on the brake, and watch the driver score."
      controls={<>
        <label className="lab__range">Accelerator
          <input type="range" min="0" max="100" value={throttle} onChange={e => setThrottle(+e.target.value)} />
        </label>
        <button type="button" className="btn btn-primary" disabled={braking || speed < 25} onClick={brake}>Brake hard</button>
      </>}
      scene={<>
        <div className="lab__gauges">
          <Gauge value={speed} max={140} label="Speed" unit="km/h" warn={speed > 80} />
          <Gauge value={rpm} max={5000} label="Engine" unit="RPM" />
        </div>
        <div className="lab__score">
          <span>Driver score <b>{score}</b></span>
          <i><em style={{ width: `${score}%`, background: score < 70 ? '#FF5763' : score < 85 ? '#FBBF24' : '#34D399' }} /></i>
        </div>
      </>} />
  )
}

const LOOP = 'M60 190 L60 120 Q60 90 90 90 L170 90 Q200 90 200 60 L200 50 Q200 30 225 30 L330 30 Q360 30 360 60 L360 160 Q360 190 330 190 Z'

function GpsLab() {
  const [radius, setRadius] = useState(60)
  const path = useRef(null)
  const dist = useRef(0)
  const inside = useRef(null)
  const [pos, setPos] = useState({ x: 60, y: 190 })
  const [trail, setTrail] = useState([])
  const [alerts, add] = useAlerts('Live location every 10 seconds')
  const hub = { x: 330, y: 80 }

  const box = useTick(() => {
    const total = path.current.getTotalLength()
    dist.current = (dist.current + 4) % total
    const p = path.current.getPointAtLength(dist.current)
    setPos({ x: p.x, y: p.y })
    setTrail(t => push(t, `${p.x.toFixed(1)},${p.y.toFixed(1)}`, 46))
    const now = Math.hypot(p.x - hub.x, p.y - hub.y) < radius
    if (inside.current !== null && now !== inside.current) {
      add(now ? 'ok' : 'info', now ? 'Arrived at customer hub' : 'Left customer hub', 'TD-108 · geofence alert')
    }
    inside.current = now
  })

  return (
    <Shell box={box} alerts={alerts} title="Draw a geofence"
      text="Resize the zone around the customer hub. You are told each time the vehicle crosses the line."
      controls={
        <label className="lab__range">Zone size: {radius * 5} m
          <input type="range" min="25" max="105" value={radius} onChange={e => setRadius(+e.target.value)} />
        </label>
      }
      scene={
        <svg viewBox="0 0 420 220" className="lab__map" role="img" aria-label="Map with a vehicle driving a loop past a circular geofence">
          <g stroke="rgba(148,163,184,0.13)" strokeWidth="9">
            <path d="M0 60H420M0 140H420M130 0V220M275 0V220" />
          </g>
          <circle cx={hub.x} cy={hub.y} r={radius} className={`lab__fence${inside.current ? ' is-in' : ''}`} />
          <path ref={path} d={LOOP} fill="none" stroke="#33447A" strokeWidth="11" strokeLinejoin="round" />
          <polyline points={trail.join(' ')} fill="none" stroke="#60A5FA" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
          <g transform={`translate(${hub.x} ${hub.y})`}><rect x="-11" y="-9" width="22" height="18" rx="3" fill="#FBBF24" /><path d="M-14 -7L0 -18L14 -7Z" fill="#F59E0B" /></g>
          <g transform={`translate(${pos.x} ${pos.y})`}>
            <circle r="15" fill="rgba(229,35,47,0.25)" /><circle r="7" fill="#E5232F" stroke="#fff" strokeWidth="2.5" />
          </g>
        </svg>
      } />
  )
}

const LABS = {
  'basic-gps-tracking': GpsLab,
  'fuel-monitoring': FuelLab,
  'temperature-monitoring': ClimateLab,
  'ac-reefer-tracking': () => <ClimateLab reefer />,
  'obd-tracker': ObdLab,
}

/** All five simulators in tabs, or a single one when `only` is a solution key. */
export default function SolutionLab({ only }) {
  const [tab, setTab] = useState(only || 'fuel-monitoring')
  const Lab = LABS[tab]
  const current = solutions.find(s => s.key === tab)

  return (
    <section className="lab section" id="try">
      <div className="container">
        <div className="section-head">
          <span className="label">Try It Live</span>
          <h2 className="section-title">{only ? 'See What an Alert Feels Like' : 'Break Something. See Who Gets Told.'}</h2>
          <p className="section-sub">A working simulation with sample data. Cause the problem yourself and watch the alert arrive.</p>
        </div>

        {!only && (
          <div className="lab__tabs" role="group" aria-label="Choose a solution to try">
            {solutions.map(s => (
              <button type="button" key={s.key} aria-pressed={s.key === tab} onClick={() => setTab(s.key)}>
                <Icon name={s.icon} size={18} /> {s.name}
              </button>
            ))}
          </div>
        )}

        <Lab key={tab} />

        {!only && (
          <p className="lab__more"><Link to={current.path}>More about {current.name} <Icon name="arrow" size={15} /></Link></p>
        )}
      </div>
    </section>
  )
}
