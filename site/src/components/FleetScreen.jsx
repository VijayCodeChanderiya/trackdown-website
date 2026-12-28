import { useEffect, useRef, useState } from 'react'
import Status, { STATUS, StatusMark } from './Status'
import './FleetScreen.css'

// Sample vehicles from the brand guide. `line` is what the owner would read, `hi` the same idea in Hindi.
const VEHICLES = [
  { id: 'MP09 AB 1234', is: 'moving', note: '46 km/h', place: 'Dewas Naka', fuel: '62 litres', today: '184 km', engine: 'On', line: 'On the way to the depot.' },
  { id: 'MP09 AB 1235', is: 'idle', note: '6 min', place: 'Palasia', fuel: '41 litres', today: '96 km', engine: 'On', line: 'Engine on, vehicle standing.', at: [348, 347] },
  { id: 'MP09 AB 1236', is: 'stopped', note: '2 h 10 min', place: 'Rau yard', fuel: '88 litres', today: '132 km', engine: 'Off', hi: 'गाड़ी 2 घंटे से खड़ी है। ड्राइवर को कॉल करें?', at: [262, 505] },
  { id: 'MP09 AB 1237', is: 'nosignal', note: '38 min ago', place: 'Near Mhow', fuel: '54 litres', today: '71 km', engine: 'Not known', line: 'Last seen near Mhow at 4:10 pm.', at: [716, 470] },
]

const ROADS = 'M-20 470L470 310L920 150M560 -20L470 310L440 640M-20 20L470 310L920 430'
const LANES = 'M60 -20L210 640M170 -20L320 640M300 60L400 470M620 -20L770 640M740 60L850 560M-20 210L400 90M-20 330L360 215M560 250L920 120M520 560L920 410M330 600L640 500M600 400L700 640'
const LOOP = 'M470 310L780.7 199.5A350 240 0 0 0 534.3 74.1Z'

function Selected() {
  return <g><circle r="25" fill="none" stroke="#fff" strokeWidth="9" /><circle r="25" fill="rgba(255,255,255,0.35)" stroke="var(--night)" strokeWidth="4" /><circle r="9" fill="var(--signal)" /></g>
}

export default function FleetScreen() {
  const box = useRef(null)
  const loop = useRef(null)
  const [picked, setPicked] = useState(0)
  const [speed, setSpeed] = useState(46)
  const [ago, setAgo] = useState(2)
  const [run, setRun] = useState({ x: 690, y: 232, trail: '470,310 690,232', heading: 70 })

  // The moving vehicle drives a loop while the screen is in view.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let id, ticks = 0
    const total = loop.current.getTotalLength()
    const at = d => loop.current.getPointAtLength((d + total) % total)
    const step = () => {
      ticks += 1
      const d = 230 + ticks * 1.1
      const p = at(d)
      const q = at(d + 4)
      const trail = Array.from({ length: 24 }, (_, i) => at(d - (23 - i) * 11)).map(t => `${t.x.toFixed(1)},${t.y.toFixed(1)}`).join(' ')
      setRun({ x: p.x, y: p.y, trail, heading: (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI + 90 })
      if (ticks % 20 === 0) setAgo(a => (a >= 10 ? 1 : a + 1))
      if (ticks % 34 === 0) setSpeed(s => Math.max(41, Math.min(49, s + Math.round(Math.random() * 4 - 2))))
    }
    const obs = new IntersectionObserver(([e]) => { clearInterval(id); if (e.isIntersecting) id = setInterval(step, 50) })
    obs.observe(box.current)
    return () => { obs.disconnect(); clearInterval(id) }
  }, [])

  const v = VEHICLES[picked]
  const note = x => (x.is === 'moving' ? `${speed} km/h` : x.note)
  const [big, unit] = v.is === 'moving' ? [speed, 'km/h'] : [v.note, '']

  return (
    <figure>
      <div className="fleet" ref={box}>
        <div className="fleet__list" role="group" aria-label="Sample vehicles. Choose one to see it on the map.">
          {VEHICLES.map((x, i) => (
            <button type="button" key={x.id} aria-pressed={i === picked} onClick={() => setPicked(i)}>
              <Status is={x.is} size={34} heading={x.is === 'moving' ? run.heading : undefined} />
              <span><b>{x.id}</b>{STATUS[x.is].en}, {note(x)}</span>
            </button>
          ))}
        </div>

        <div className="fleet__map">
          <svg viewBox="0 0 900 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d="M400 -10L510 -10L540 40L470 78L410 40ZM-10 380L120 300L230 380L170 480L-10 460ZM340 230L400 180L490 220L450 290L360 290ZM90 520L180 480L270 520L250 630L90 630Z" fill="var(--park)" />
            <path d={LANES} stroke="#fff" strokeWidth="5" fill="none" />
            <path d={ROADS} stroke="#fff" strokeWidth="13" fill="none" />
            <ellipse cx="470" cy="310" rx="350" ry="240" stroke="#fff" strokeWidth="14" fill="none" />
            <path ref={loop} d={LOOP} fill="none" />
            {picked === 0 && <><polyline points={run.trail} className="fleet__halo" /><polyline points={run.trail} className="fleet__trail" /></>}
            {VEHICLES.map((x, i) => {
              const [px, py] = x.at || [run.x, run.y]
              return (
                <g key={x.id} transform={`translate(${px} ${py})`}>
                  {i === picked ? <Selected /> : <g transform="scale(1.9)"><StatusMark is={x.is} heading={run.heading} /></g>}
                </g>
              )
            })}
          </svg>

          <div className="fleet__card">
            <b>{v.id}</b>
            <p className="fleet__big"><span className="num">{big}</span> {unit}</p>
            <p>{v.place}{v.is === 'moving' && `, ${ago} seconds ago`}</p>
            <dl>
              <dt>Fuel</dt><dd>{v.fuel}</dd>
              <dt>Today</dt><dd>{v.today}</dd>
              <dt>Engine</dt><dd>{v.engine}</dd>
            </dl>
            <p className="fleet__line" lang={v.hi ? 'hi' : undefined}>{v.hi || v.line}</p>
          </div>
        </div>
      </div>
      <figcaption>Sample screen. Tap a vehicle. Orange marks the one you have picked.</figcaption>
    </figure>
  )
}

const WORDS = {
  moving: 'The arrow turns the way the vehicle is going.',
  idle: 'Diesel is burning and nobody is moving.',
  stopped: 'Engine off, and how long it has been standing.',
  nosignal: 'We show the last place and the time.',
}

export function StatusLegend() {
  return (
    <ul className="legend">
      {Object.entries(STATUS).map(([key, s]) => (
        <li key={key}>
          <Status is={key} size={46} />
          <div><h3>{s.en}</h3><p lang="hi" className="legend__hi">{s.hi}</p><p>{WORDS[key]}</p></div>
        </li>
      ))}
    </ul>
  )
}
