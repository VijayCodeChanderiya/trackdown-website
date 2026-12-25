import { useRef, useState } from 'react'
import { Shell, useTick, useAlerts } from '../../components/SolutionLab'

// Position on a polyline at distance d.
function along(points, d) {
  for (let i = 1; i < points.length; i++) {
    const [x1, y1] = points[i - 1]
    const [x2, y2] = points[i]
    const len = Math.hypot(x2 - x1, y2 - y1)
    if (d <= len) return { x: x1 + ((x2 - x1) * d) / len, y: y1 + ((y2 - y1) * d) / len }
    d -= len
  }
  const [x, y] = points[points.length - 1]
  return { x, y }
}
const total = points => points.slice(1).reduce((s, [x, y], i) => s + Math.hypot(x - points[i][0], y - points[i][1]), 0)
const line = points => points.map(p => p.join(',')).join(' ')

const Streets = () => (
  <g stroke="rgba(148,163,184,0.12)" strokeWidth="9">
    <path d="M0 40H420M0 105H420M0 185H420M95 0V220M205 0V220M320 0V220" />
  </g>
)

const WARD = [[40, 185], [40, 60], [150, 60], [150, 150], [260, 150], [260, 40], [380, 40], [380, 185]]
const BINS = [60, 180, 285, 385, 490, 600, 700, 790]
const WARD_END = total(WARD)
const BIN_COLOR = { next: '#60A5FA', done: '#34D399', missed: '#FF5763' }

export function WasteLab() {
  const [d, setD] = useState(0)
  const [bins, setBins] = useState(() => BINS.map(() => 'next'))
  const [skip, setSkip] = useState(false)
  const [halted, setHalted] = useState(false)
  const wait = useRef(0)
  const [alerts, add] = useAlerts('Ward 12 round started')

  const box = useTick(() => {
    if (d >= WARD_END) {
      wait.current += 1
      if (wait.current > 35) {
        wait.current = 0
        setD(0)
        setBins(BINS.map(() => 'next'))
        add('info', 'Ward 12 round started')
      }
      return
    }
    if (halted) {
      wait.current += 1
      if (wait.current === 25) add('warn', 'Long halt', 'Vehicle WM-07 · ward 12')
      return
    }
    const next = Math.min(WARD_END, d + 2.6)
    setD(next)
    let now = bins
    const i = BINS.findIndex(b => b > d && b <= next)
    if (i >= 0) {
      now = bins.map((b, k) => (k === i ? (skip ? 'missed' : 'done') : b))
      setBins(now)
      if (skip) {
        add('danger', `Point ${i + 1} missed`, 'Supervisor of ward 12 told')
        setSkip(false)
      } else add('ok', `Point ${i + 1} collected`, 'Photo and QR saved')
    }
    if (next >= WARD_END) {
      const missed = now.filter(b => b === 'missed').length
      add(missed ? 'warn' : 'ok', `Round over: ${now.length - missed} of ${now.length}`, missed ? 'Send a vehicle back to the red points' : 'Ward 12 fully covered')
    }
  })

  const count = s => bins.filter(b => b === s).length
  const p = along(WARD, d)

  return (
    <Shell box={box} alerts={alerts} title="Skip a bin"
      text="The truck is on its morning round. Make it miss a point, or stop it on the way, and see who finds out."
      controls={<>
        <button type="button" className="btn btn-primary" disabled={skip || count('next') === 0} onClick={() => setSkip(true)}>{skip ? 'Next point will be missed' : 'Skip the next point'}</button>
        <button type="button" className="btn btn-outline" onClick={() => { wait.current = 0; setHalted(h => !h) }}>{halted ? 'Drive on' : 'Stop the truck'}</button>
      </>}
      scene={<>
        <ul className="lab__score-row">
          <li><b>{count('done')}</b>Collected</li>
          <li><b className={count('missed') ? 'is-bad' : ''}>{count('missed')}</b>Missed</li>
          <li><b>{count('next')}</b>To go</li>
        </ul>
        <svg viewBox="0 0 420 220" className="lab__map" role="img" aria-label="Ward map with a collection truck visiting eight points">
          <Streets />
          <polyline points={line(WARD)} fill="none" stroke="#33447A" strokeWidth="11" strokeLinejoin="round" />
          {BINS.map((b, i) => {
            const q = along(WARD, b)
            return (
              <g key={b} transform={`translate(${q.x} ${q.y})`} fill={BIN_COLOR[bins[i]]}>
                <circle r="13" fill="#0B1430" stroke={BIN_COLOR[bins[i]]} strokeWidth="2" />
                <path d="M-5 -3h10l-1.2 9h-7.6zM-6 -6h12v2h-12zM-2 -8h4v2h-4z" />
              </g>
            )
          })}
          <g transform={`translate(${p.x} ${p.y})`}>
            <circle r="16" fill="rgba(251,191,36,0.28)" /><circle r="8" fill="#FBBF24" stroke="#fff" strokeWidth="2.5" />
          </g>
        </svg>
      </>} />
  )
}

const ROAD = [[30, 185], [95, 185], [95, 105], [205, 105], [205, 40], [320, 40], [320, 150], [385, 150]]
const STOPS = [70, 190, 320, 450]
const HOME = 2
const ROAD_END = total(ROAD)

export function BusLab() {
  const [d, setD] = useState(0)
  const [jam, setJam] = useState(false)
  const said = useRef({})
  const wait = useRef(0)
  const [alerts, add] = useAlerts('Bus 14 has left the depot')

  const once = (key, ...alert) => { if (!said.current[key]) { said.current[key] = true; add(...alert) } }

  const box = useTick(() => {
    if (d >= ROAD_END) {
      wait.current += 1
      if (wait.current > 40) { wait.current = 0; said.current = {}; setD(0); add('info', 'Bus 14 has left the depot') }
      return
    }
    const next = Math.min(ROAD_END, d + (jam ? 0.5 : 2.2))
    setD(next)
    const stop = STOPS[HOME]
    if (next > stop - 95) once('near', 'info', 'Bus is near your stop', 'Time to step out')
    if (next >= stop) once('board', 'ok', 'Your child has boarded', 'Bus 14 · card scanned')
    if (next >= ROAD_END) once('school', 'ok', 'Reached school', 'All students marked')
  })

  const p = along(ROAD, d)
  const left = STOPS[HOME] - d
  const eta = left > 0 ? Math.max(1, Math.round((left / 22) * (jam ? 2.2 : 1))) : 0
  const school = along(ROAD, ROAD_END)

  return (
    <Shell box={box} alerts={alerts} title="Hold the bus in traffic"
      text="This is what a parent sees. Slow the bus down or press SOS, and watch the messages on the phone."
      controls={<>
        <button type="button" className="btn btn-primary" disabled={d >= ROAD_END}
          onClick={() => { if (!jam) add('warn', 'Bus 14 is running late', 'Slow traffic on the route'); setJam(j => !j) }}>
          {jam ? 'Clear the traffic' : 'Add a traffic jam'}
        </button>
        <button type="button" className="btn btn-outline" onClick={() => add('danger', 'SOS from Bus 14', 'School and parents told, location sent')}>Press SOS</button>
      </>}
      scene={<>
        <div className="lab__readout">
          <b>{left > 0 ? `${eta} min` : d >= ROAD_END ? 'At school' : 'On board'}</b>
          <span>{left > 0 ? 'to your stop' : 'Bus 14, morning trip'}</span>
        </div>
        <svg viewBox="0 0 420 220" className="lab__map" role="img" aria-label="Map with a school bus travelling past four stops to school">
          <Streets />
          <polyline points={line(ROAD)} fill="none" stroke={jam ? '#8A3B2E' : '#33447A'} strokeWidth="11" strokeLinejoin="round" />
          {STOPS.map((s, i) => {
            const q = along(ROAD, s)
            const mine = i === HOME
            return (
              <g key={s} transform={`translate(${q.x} ${q.y})`}>
                <circle r={mine ? 11 : 8} fill={d >= s ? '#34D399' : '#0B1430'} stroke={mine ? '#fff' : '#94A3B8'} strokeWidth="2.5" />
                {mine && <text y="-19" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">Your stop</text>}
              </g>
            )
          })}
          <g transform={`translate(${school.x} ${school.y})`}>
            <rect x="-14" y="-12" width="28" height="22" rx="3" fill="#60A5FA" /><path d="M-18 -10L0 -24L18 -10Z" fill="#93C5FD" />
            <text y="28" textAnchor="middle" fill="#CBD5E1" fontSize="13">School</text>
          </g>
          <g transform={`translate(${p.x} ${p.y})`}>
            <rect x="-15" y="-9" width="30" height="18" rx="4" fill="#FBBF24" stroke="#fff" strokeWidth="2" />
            <path d="M-10 -4h5v5h-5zM-2.5 -4h5v5h-5zM5 -4h5v5h-5z" fill="#1E293B" />
          </g>
        </svg>
      </>} />
  )
}
