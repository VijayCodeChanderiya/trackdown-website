import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'
import { StatusMark } from './Status'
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
  const [alerts, setAlerts] = useState([{ id: 0, title: first }])
  const next = useRef(1)
  const add = (title, detail) => setAlerts(a => [{ id: next.current++, title, detail }, ...a].slice(0, 3))
  return [alerts, add]
}

/** `map` puts the scene on the pale map ground; other scenes sit on navy. */
export function Shell({ box, scene, title, text, controls, alerts, map }) {
  return (
    <div className="lab__panel" ref={box}>
      <div className={`lab__scene${map ? ' lab__scene--map' : ''}`}>{scene}</div>
      <div className="lab__side">
        <h3>{title}</h3>
        <p>{text}</p>
        <div className="lab__controls">{controls}</div>
        <div className="lab__phone">
          <span className="lab__phone-head"><Icon name="phone" size={22} /> On your phone</span>
          <ul aria-live="polite">
            {alerts.map(a => (
              <li key={a.id} className="lab__alert">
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

// A line that ends in the live dot.
function Trace({ data, min, max, limit, limitLabel }) {
  const y = v => 88 - ((v - min) / (max - min)) * 80
  const x = i => (388 / 79) * (i + 80 - data.length)
  const pts = data.map((v, i) => `${x(i)},${y(v).toFixed(1)}`).join(' ')
  return (
    <svg viewBox="0 0 400 96" className="lab__trace" aria-hidden="true">
      {limit !== undefined && (
        <>
          <line x1="0" x2="400" y1={y(limit)} y2={y(limit)} stroke="#C3CDD5" strokeWidth="1.5" strokeDasharray="5 5" />
          <text x="2" y={y(limit) - 7} fill="#C3CDD5" fontSize="13">{limitLabel}</text>
        </>
      )}
      <polyline points={pts} fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="388" cy={y(data[data.length - 1])} r="7" fill="var(--signal)" />
    </svg>
  )
}

function Readout({ value, unit, label }) {
  return <p className="lab__readout"><b className="num">{value}</b> {unit}<span>{label}</span></p>
}

function FuelLab() {
  const [level, setLevel] = useState(72)
  const [trace, setTrace] = useState(() => Array(80).fill(72))
  const [mode, setMode] = useState('idle')
  const start = useRef(72)
  const [alerts, add] = useAlerts('216 litres in the tank')

  const box = useTick(() => {
    let v = level
    if (mode === 'drain') v = Math.max(8, level - 0.9)
    if (mode === 'fill') v = Math.min(96, level + 1.6)
    setLevel(v)
    setTrace(t => push(t, v))
    if (mode === 'drain' && (start.current - v >= 22 || v <= 8)) {
      setMode('idle')
      add(`${Math.round((start.current - v) * 3)} litres kam hue, gaadi khadi thi.`, 'MP09 AB 1234, Rau yard, 11:42 pm')
    }
    if (mode === 'fill' && v >= 96) {
      setMode('idle')
      add(`${Math.round((v - start.current) * 3)} litres filled`, 'Check it against the pump bill.')
    }
  })
  const run = m => { start.current = level; setMode(m) }

  return (
    <Shell box={box} alerts={alerts} title="Take some diesel out"
      text="The truck is parked for the night. Empty the tank a little and see what the owner reads."
      controls={<>
        <button type="button" className="btn btn-dark" disabled={mode !== 'idle' || level <= 12} onClick={() => run('drain')}>Take diesel out</button>
        <button type="button" className="btn btn-outline" disabled={mode !== 'idle' || level >= 90} onClick={() => run('fill')}>Fill the tank</button>
      </>}
      scene={<>
        <Readout value={Math.round(level * 3)} unit="litres" label="in a 300 litre tank" />
        <div className="lab__tank" role="img" aria-label={`Tank at ${Math.round(level)} percent`}>
          <div className={`lab__fuel${mode !== 'idle' ? ' is-moving' : ''}`} style={{ height: `${level}%` }}>
            <svg viewBox="0 0 800 20" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 10 Q50 0 100 10 T200 10 T300 10 T400 10 T500 10 T600 10 T700 10 T800 10 V20 H0z" />
            </svg>
          </div>
          <i className="lab__probe" />
        </div>
        <Trace data={trace} min={0} max={100} />
      </>} />
  )
}

// Cargo space warms from Haze to Signal.
const mix = t => `rgb(${[[211, 255], [219, 80], [225, 34]].map(([a, b]) => Math.round(a + (b - a) * t)).join(',')})`

function Truck({ temp, open, unit }) {
  const heat = clamp((temp - 4) / 10, 0, 1)
  return (
    <svg viewBox="0 0 420 210" className="lab__truck" role="img" aria-label={`Refrigerated truck, cargo at ${temp.toFixed(1)} degrees`}>
      <rect x="20" y="40" width="270" height="124" rx="8" fill="#fff" />
      <rect x="32" y="52" width="246" height="100" rx="4" fill={mix(heat)} />
      {[0, 1, 2, 3].map(i => (
        <g key={i}>
          <rect x={48 + i * 56} y="106" width="46" height="40" rx="3" fill="#fff" />
          <rect x={48 + i * 56} y="122" width="46" height="7" fill="#14222E" />
        </g>
      ))}
      {unit && [66, 80, 94].map((y, i) => (
        <path key={y} className="lab__air" style={{ animationDelay: `${i * 0.25}s` }} d={`M270 ${y} q-20 -7 -40 0 t-40 0 t-40 0 t-40 0`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      ))}
      <rect x="20" y="40" width="12" height="124" fill="#8FA0AD" className={`lab__door${open ? ' is-open' : ''}`} />
      <rect x="292" y="34" width="34" height="44" rx="5" fill="#D3DBE1" />
      <g className={unit ? 'lab__fan is-on' : 'lab__fan'}>
        <circle cx="309" cy="56" r="13" fill="#14222E" />
        <path d="M309 56 V45 M309 56 L318.5 61.5 M309 56 L299.5 61.5" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </g>
      <path d="M296 84 h52 q12 0 18 12 l18 34 q4 8 4 16 v18 h-92z" fill="#F2F5F7" />
      <path d="M318 96 h28 q6 0 9 6 l13 25 h-50z" fill="#566573" />
      <rect x="20" y="162" width="368" height="8" fill="#566573" />
      {[76, 122, 338].map(x => (
        <g key={x}><circle cx={x} cy="174" r="19" fill="#0C161E" stroke="#566573" strokeWidth="3" /><circle cx={x} cy="174" r="7" fill="#D3DBE1" /></g>
      ))}
    </svg>
  )
}

function ClimateLab({ reefer }) {
  const [temp, setTemp] = useState(4)
  const [trace, setTrace] = useState(() => Array(80).fill(4))
  const [fault, setFault] = useState(false)
  const [alerts, add] = useAlerts(reefer ? 'Cooling is on. Cargo 4.0°C.' : 'Cargo 4.0°C, as it should be')
  const breached = useRef(false)

  const box = useTick(() => {
    const target = fault ? 16 : 4
    const v = temp + (target - temp) * (fault ? 0.012 : 0.03) + (Math.random() - 0.5) * 0.08
    setTemp(v)
    setTrace(t => push(t, v))
    if (v > 8 && !breached.current) {
      breached.current = true
      add('Cargo is above 8°C', 'MP09 AB 1234, near Dhule. Call the driver?')
    }
    if (v < 7 && breached.current && !fault) {
      breached.current = false
      add('Cargo is cold again', 'The warm period is in the trip report.')
    }
  })

  const toggle = () => {
    const now = !fault
    setFault(now)
    if (reefer) add(now ? 'Someone switched the cooling off' : 'Cooling is on again')
    else if (now) add('The cargo door is open', 'Temperature is going up at the back.')
  }

  return (
    <Shell box={box} alerts={alerts}
      title={reefer ? 'Switch the cooling off' : 'Leave the door open'}
      text={reefer
        ? 'We watch the cooling unit and the temperature separately. You hear about the unit before the cargo warms.'
        : 'Open the cargo door and watch the temperature. The dashed line is the limit you choose.'}
      controls={
        <button type="button" className={`btn ${fault ? 'btn-outline' : 'btn-dark'}`} onClick={toggle}>
          {reefer ? (fault ? 'Switch it on again' : 'Switch cooling off') : (fault ? 'Close the door' : 'Open the cargo door')}
        </button>
      }
      scene={<>
        <Readout value={`${temp.toFixed(1)}°C`} label="inside the cargo box" />
        <Truck temp={temp} open={!reefer && fault} unit={!(reefer && fault)} />
        <Trace data={trace} min={0} max={18} limit={8} limitLabel="Your limit, 8°C" />
      </>} />
  )
}

function Gauge({ value, max, label, unit, warn }) {
  const ratio = clamp(value / max, 0, 1)
  return (
    <svg viewBox="0 0 200 150" className="lab__gauge" role="img" aria-label={`${label} ${Math.round(value)} ${unit}`}>
      <path d="M35 130 A75 75 0 1 1 165 130" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="13" strokeLinecap="round" />
      <path d="M35 130 A75 75 0 1 1 165 130" pathLength="100" fill="none" stroke={warn ? 'var(--signal)' : '#fff'} strokeWidth="13"
        strokeLinecap="round" strokeDasharray={`${ratio * 100} 200`} />
      <text x="100" y="100" textAnchor="middle" fill="#fff" fontSize="36" className="num">{Math.round(value).toLocaleString('en-IN')}</text>
      <text x="100" y="124" textAnchor="middle" fill="#C3CDD5" fontSize="15">{unit}</text>
    </svg>
  )
}

function ObdLab() {
  const [throttle, setThrottle] = useState(40)
  const [speed, setSpeed] = useState(48)
  const [score, setScore] = useState(92)
  const [braking, setBraking] = useState(false)
  const [alerts, add] = useAlerts('Tracker is plugged in and working')
  const over = useRef(false)

  const box = useTick(() => {
    const v = braking ? Math.max(0, speed - 7) : speed + (throttle * 1.3 - speed) * 0.05
    setSpeed(v)
    if (braking && v <= 4) setBraking(false)
    if (v > 80 && !over.current) {
      over.current = true
      setScore(s => Math.max(0, s - 4))
      add(`${Math.round(v)} km/h near Palasia`, 'Your limit is 80. Score is 4 less.')
    }
    if (v < 75) over.current = false
  })
  const brake = () => {
    add('Hard braking', `From ${Math.round(speed)} km/h. Score is 6 less.`)
    setScore(s => Math.max(0, s - 6))
    setThrottle(20)
    setBraking(true)
  }
  const gear = clamp(Math.floor(speed / 24), 0, 4)
  const rpm = speed < 2 ? 800 : 1100 + (speed - gear * 24) * 62 + throttle * 9

  return (
    <Shell box={box} alerts={alerts} title="Drive it hard"
      text="Go past 80 km/h or stamp on the brake, and watch the driver’s score."
      controls={<>
        <label className="lab__range">Accelerator
          <input type="range" min="0" max="100" value={throttle} onChange={e => setThrottle(+e.target.value)} />
        </label>
        <button type="button" className="btn btn-dark" disabled={braking || speed < 25} onClick={brake}>Brake hard</button>
      </>}
      scene={<>
        <div className="lab__gauges">
          <Gauge value={speed} max={140} label="Speed" unit="km/h" warn={speed > 80} />
          <Gauge value={rpm} max={5000} label="Engine" unit="RPM" />
        </div>
        <div className="lab__score">
          <span>Driver’s score <b className="num">{score}</b></span>
          <i><em style={{ width: `${score}%` }} /></i>
        </div>
      </>} />
  )
}

/** Pale map ground for the moving scenes. */
export function Streets() {
  return (
    <>
      <path d="M0 0H70L95 48L40 92L0 80ZM232 160L300 142L340 220H214Z" fill="var(--park)" />
      <path d="M0 40H420M0 105H420M0 185H420M95 0V220M205 0V220M320 0V220M0 0L420 160" stroke="#fff" strokeWidth="6" fill="none" />
    </>
  )
}

const LOOP = 'M60 190 L60 120 Q60 90 90 90 L170 90 Q200 90 200 60 L200 50 Q200 30 225 30 L330 30 Q360 30 360 60 L360 160 Q360 190 330 190 Z'

function GpsLab() {
  const [radius, setRadius] = useState(60)
  const path = useRef(null)
  const dist = useRef(0)
  const inside = useRef(null)
  const [pos, setPos] = useState({ x: 60, y: 190, turn: 0 })
  const [trail, setTrail] = useState([])
  const [alerts, add] = useAlerts('MP09 AB 1234 is moving, 46 km/h')
  const hub = { x: 330, y: 80 }

  const box = useTick(() => {
    const total = path.current.getTotalLength()
    dist.current = (dist.current + 4) % total
    const p = path.current.getPointAtLength(dist.current)
    const q = path.current.getPointAtLength((dist.current + 2) % total)
    setPos({ x: p.x, y: p.y, turn: (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI + 90 })
    setTrail(t => push(t, `${p.x.toFixed(1)},${p.y.toFixed(1)}`, 40))
    const now = Math.hypot(p.x - hub.x, p.y - hub.y) < radius
    if (inside.current !== null && now !== inside.current) {
      add(now ? 'MP09 AB 1234 reached the depot' : 'MP09 AB 1234 left the depot', 'Dewas Naka, just now')
    }
    inside.current = now
  })

  return (
    <Shell map box={box} alerts={alerts} title="Draw a line round the depot"
      text="Make the circle bigger or smaller. You get a message each time the vehicle crosses it."
      controls={
        <label className="lab__range">Circle: {radius * 5} m
          <input type="range" min="25" max="105" value={radius} onChange={e => setRadius(+e.target.value)} />
        </label>
      }
      scene={
        <svg viewBox="0 0 420 220" className="lab__map" role="img" aria-label="Map with a vehicle driving a loop past a circle drawn round a depot">
          <Streets />
          <path ref={path} d={LOOP} fill="none" stroke="#fff" strokeWidth="11" strokeLinejoin="round" />
          <circle cx={hub.x} cy={hub.y} r={radius} className={`lab__fence${inside.current ? ' is-in' : ''}`} />
          <polyline points={trail.join(' ')} fill="none" stroke="var(--night)" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
          <g transform={`translate(${hub.x} ${hub.y})`} fill="var(--night)"><rect x="-10" y="-8" width="20" height="16" rx="2" /><path d="M-14 -6L0 -17L14 -6Z" /></g>
          <g transform={`translate(${pos.x} ${pos.y})`}><StatusMark is="moving" heading={pos.turn} /></g>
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
    <section className="section" id="try">
      <div className="container">
        <div className="section-head">
          <h2 className="title">{only ? 'Try it here first' : 'Diesel gaya kahan? Try it.'}</h2>
          <p className="section-sub">Cause the problem yourself and see the message arrive. The numbers are samples.</p>
        </div>

        {!only && (
          <div className="lab__tabs" role="group" aria-label="Choose what to try">
            {solutions.map(s => (
              <button type="button" key={s.key} aria-pressed={s.key === tab} onClick={() => setTab(s.key)}>
                <Icon name={s.icon} size={22} /> {s.name}
              </button>
            ))}
          </div>
        )}

        <Lab key={tab} />

        {!only && <p className="lab__more"><Link to={current.path} className="link">More about {current.name}</Link></p>}
      </div>
    </section>
  )
}
