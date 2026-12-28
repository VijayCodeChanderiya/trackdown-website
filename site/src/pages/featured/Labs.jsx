import { useRef, useState } from 'react'
import { Shell, Streets, useTick, useAlerts } from '../../components/SolutionLab'
import { StatusMark } from '../../components/Status'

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

const WARD = [[40, 185], [40, 60], [150, 60], [150, 150], [260, 150], [260, 40], [380, 40], [380, 185]]
const BINS = [60, 180, 285, 385, 490, 600, 700, 790]
const WARD_END = total(WARD)

// Each state has its own shape as well as its own shade.
const POINT = {
  next: <circle r="10" fill="#fff" stroke="var(--night)" strokeWidth="2.5" />,
  done: <><circle r="11" fill="var(--night)" /><path d="M-4.5 0.5L-1.5 3.5L5 -3.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></>,
  missed: <><path d="M0 -15L14 10H-14Z" fill="var(--signal)" stroke="var(--signal)" strokeWidth="4" strokeLinejoin="round" /><path d="M0 -6V2M0 6.5V6.6" stroke="var(--night)" strokeWidth="3" strokeLinecap="round" /></>,
}
const turn = (points, d) => {
  const a = along(points, d - 2)
  const b = along(points, d + 2)
  return (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90
}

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
        add('Ward 12 round started')
      }
      return
    }
    if (halted) {
      wait.current += 1
      if (wait.current === 25) add('Standing for a long time', 'MP09 AB 1234, ward 12. Call the driver?')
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
        add(`Point ${i + 1} missed`, 'The supervisor of ward 12 has the message.')
        setSkip(false)
      } else add(`Point ${i + 1} collected`, 'Photo and QR are saved.')
    }
    if (next >= WARD_END) {
      const missed = now.filter(b => b === 'missed').length
      add(`Round over: ${now.length - missed} of ${now.length} points`, missed ? 'Send a vehicle back to the missed point.' : 'All of ward 12 is done.')
    }
  })

  const count = s => bins.filter(b => b === s).length
  const p = along(WARD, d)

  return (
    <Shell map box={box} alerts={alerts} title="Skip a bin"
      text="The truck is on its morning round. Make it miss a point, or stop it on the way, and see who finds out."
      controls={<>
        <button type="button" className="btn btn-dark" disabled={skip || count('next') === 0} onClick={() => setSkip(true)}>{skip ? 'Next point will be missed' : 'Skip the next point'}</button>
        <button type="button" className="btn btn-outline" onClick={() => { wait.current = 0; setHalted(h => !h) }}>{halted ? 'Drive on' : 'Stop the truck'}</button>
      </>}
      scene={<>
        <ul className="lab__score-row">
          <li><b className="num">{count('done')}</b>Collected</li>
          <li><b className="num">{count('missed')}</b>Missed</li>
          <li><b className="num">{count('next')}</b>To go</li>
        </ul>
        <svg viewBox="0 0 420 220" className="lab__map" role="img" aria-label="Ward map with a collection truck visiting eight points">
          <Streets />
          <polyline points={line(WARD)} fill="none" stroke="#fff" strokeWidth="11" strokeLinejoin="round" />
          {BINS.map((b, i) => {
            const q = along(WARD, b)
            return <g key={b} transform={`translate(${q.x} ${q.y})`}>{POINT[bins[i]]}</g>
          })}
          <g transform={`translate(${p.x} ${p.y}) scale(1.25)`}><StatusMark is={halted ? 'idle' : 'moving'} heading={turn(WARD, d)} /></g>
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
      if (wait.current > 40) { wait.current = 0; said.current = {}; setD(0); add('Bus 14 has left the depot') }
      return
    }
    const next = Math.min(ROAD_END, d + (jam ? 0.5 : 2.2))
    setD(next)
    const stop = STOPS[HOME]
    if (next > stop - 95) once('near', 'Bus is near your stop', 'Time to step out.')
    if (next >= stop) once('board', 'Your child has boarded', 'Bus 14, card scanned.')
    if (next >= ROAD_END) once('school', 'Reached school', 'Every student is marked.')
  })

  const p = along(ROAD, d)
  const left = STOPS[HOME] - d
  const eta = left > 0 ? Math.max(1, Math.round((left / 22) * (jam ? 2.2 : 1))) : 0
  const school = along(ROAD, ROAD_END)

  return (
    <Shell map box={box} alerts={alerts} title="Hold the bus in traffic"
      text="This is what a parent sees. Slow the bus down or press SOS, and watch the messages on the phone."
      controls={<>
        <button type="button" className="btn btn-dark" disabled={d >= ROAD_END}
          onClick={() => { if (!jam) add('Bus 14 is running late', 'Slow traffic on the way.'); setJam(j => !j) }}>
          {jam ? 'Clear the traffic' : 'Add a traffic jam'}
        </button>
        <button type="button" className="btn btn-outline" onClick={() => add('SOS from Bus 14', 'The school and parents have the location.')}>Press SOS</button>
      </>}
      scene={<>
        <p className="lab__readout">
          <b className="num">{left > 0 ? `${eta} min` : d >= ROAD_END ? 'At school' : 'On board'}</b>
          <span>{left > 0 ? 'to your stop' : 'Bus 14, morning trip'}</span>
        </p>
        <svg viewBox="0 0 420 220" className="lab__map" role="img" aria-label="Map with a school bus travelling past four stops to school">
          <Streets />
          <polyline points={line(ROAD)} fill="none" stroke={jam ? '#A9B6C0' : '#fff'} strokeWidth="11" strokeLinejoin="round" />
          {STOPS.map((s, i) => {
            const q = along(ROAD, s)
            const mine = i === HOME
            return (
              <g key={s} transform={`translate(${q.x} ${q.y})`}>
                <circle r={mine ? 11 : 8} fill={mine ? 'var(--signal)' : d >= s ? 'var(--night)' : '#fff'} stroke={mine ? '#fff' : 'var(--night)'} strokeWidth="2.5" />
                {mine && <text y="-19" textAnchor="middle" fill="var(--night)" fontSize="15" fontWeight="700">Your stop</text>}
              </g>
            )
          })}
          <g transform={`translate(${school.x} ${school.y})`}>
            <rect x="-14" y="-12" width="28" height="22" rx="3" fill="var(--night)" /><path d="M-18 -10L0 -24L18 -10Z" fill="var(--night)" />
            <text y="28" textAnchor="middle" fill="var(--night)" fontSize="15" fontWeight="600">School</text>
          </g>
          <g transform={`translate(${p.x} ${p.y}) scale(1.25)`}><StatusMark is="moving" heading={turn(ROAD, d)} /></g>
        </svg>
      </>} />
  )
}
