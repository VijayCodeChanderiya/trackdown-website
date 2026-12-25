import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../Icon'
import { featured, solutions } from '../../data/site'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const EVENTS = [
  ['pin', 'Left Indore yard', 'Geofence exit'],
  ['bell', '84 km/h in a 70 zone', 'Overspeed alert'],
  ['fuel', '+120 L at highway pump', 'Refill recorded'],
  ['check', 'Reached Dhule hub', 'Geofence entry'],
]

function TruckVideo({ playing }) {
  const ref = useRef(null)
  const [src, setSrc] = useState(null)

  useEffect(() => {
    setSrc(`/media/highway-${window.matchMedia('(max-width: 768px)').matches ? 720 : 1280}.mp4`)
  }, [])

  // Play only while on screen, and only if the visitor has not paused it.
  useEffect(() => {
    const video = ref.current
    if (!src) return
    if (!playing) { video.pause(); return }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) video.play().catch(() => {})
      else video.pause()
    })
    obs.observe(video)
    return () => obs.disconnect()
  }, [playing, src])

  return (
    <video ref={ref} src={src || undefined} poster="/media/highway-poster.webp"
      muted loop playsInline preload={playing ? 'auto' : 'none'} aria-hidden="true" tabIndex={-1} />
  )
}

function LiveTag() {
  const [speed, setSpeed] = useState(62)
  const [event, setEvent] = useState(0)

  useEffect(() => {
    if (reduced()) return
    const a = setInterval(() => setSpeed(s => Math.max(56, Math.min(68, s + Math.round(Math.random() * 6 - 3)))), 1500)
    const b = setInterval(() => setEvent(e => (e + 1) % EVENTS.length), 3800)
    return () => { clearInterval(a); clearInterval(b) }
  }, [])

  const [icon, title, kind] = EVENTS[event]

  return (
    <div className="hero__hud" aria-hidden="true">
      <span className="hud__ping" />
      <div className="hud__tag">
        <small><i /> TD-042 · Moving</small>
        <b>{speed}<em>km/h</em></b>
        <dl>
          <div><dt>Fuel</dt><dd>68%</dd></div>
          <div><dt>Ignition</dt><dd>On</dd></div>
        </dl>
      </div>
      <div className="hud__event" key={event}>
        <span><Icon name={icon} size={16} /></span>
        <div><b>{title}</b><small>{kind}</small></div>
      </div>
    </div>
  )
}

export default function Hero() {
  const [playing, setPlaying] = useState(false)

  useEffect(() => { setPlaying(!reduced()) }, [])

  return (
    <section className="hero on-dark">
      <div className="hero__media">
        <div className="hero__frame">
          <TruckVideo playing={playing} />
          <LiveTag />
        </div>
        <div className="hero__sample">
          <span>Sample data</span>
          <button type="button" className="hero__pause" onClick={() => setPlaying(p => !p)}
            aria-label={playing ? 'Pause background video' : 'Play background video'}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <path d={playing ? 'M2 1h3.5v12H2zM8.5 1H12v12H8.5z' : 'M3 1l10 6-10 6z'} />
            </svg>
          </button>
        </div>
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="label">GPS Fleet Tracking · Indore, India</span>
          <h1>Live Fleet Tracking, Fuel Control &amp; <em>Cold Chain Alerts</em>.</h1>
          <p className="hero__sub">
            Trackdown shows where every vehicle is, how it is being driven and what it is burning,
            on one web and mobile dashboard built for Indian roads.
          </p>
          <div className="hero__actions">
            <Link to="/contact" className="btn btn-primary">Book a Free Demo <Icon name="arrow" size={16} /></Link>
            <a href="#try" className="btn btn-outline">Try It Live</a>
          </div>
          <ul className="hero__trust">
            {['Free installation', 'Month-to-month plans', 'English & Hindi support'].map(t => (
              <li key={t}><Icon name="check" size={14} /> {t}</li>
            ))}
          </ul>
        </div>
      </div>

      <nav className="hero__rail" aria-label="Solutions">
        <ul className="container">
          {[...featured, ...solutions.slice(0, 3)].map(s => (
            <li key={s.key}>
              <Link to={s.path}><Icon name={s.icon} size={22} /><span><b>{s.name}</b><small>{s.price ? `from ${s.price}/month` : s.tag}</small></span></Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}
