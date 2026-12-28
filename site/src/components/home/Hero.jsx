import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../Icon'
import Status from '../Status'
import { Ring } from '../Scene'
import { contact, featured, solutions } from '../../data/site'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const LINES = ['Left Dewas Naka at 11:42 pm.', '38 litres filled near Dhar.', 'Reached Rau yard at 2:15 am.']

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

function Tag() {
  const [speed, setSpeed] = useState(62)
  const [line, setLine] = useState(0)

  useEffect(() => {
    if (reduced()) return
    const a = setInterval(() => setSpeed(s => Math.max(56, Math.min(68, s + Math.round(Math.random() * 6 - 3)))), 1500)
    const b = setInterval(() => setLine(e => (e + 1) % LINES.length), 4200)
    return () => { clearInterval(a); clearInterval(b) }
  }, [])

  return (
    <div className="hero__tag" aria-hidden="true">
      <Status is="moving" size={36} heading={225} />
      <div><b>MP09 AB 1234</b><span className="num">{speed} km/h</span><p key={line}>{LINES[line]}</p></div>
    </div>
  )
}

export default function Hero() {
  const [playing, setPlaying] = useState(false)

  useEffect(() => { setPlaying(!reduced()) }, [])

  return (
    <section className="hero on-dark">
      <div className="hero__media scene">
        <div className="scene__frame">
          <TruckVideo playing={playing} />
        </div>
        <div className="hero__night" />
        <div className="scene__frame scene__top"><Ring at={[61, 41, 35.5]} /></div>
        <Tag />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__hi" lang="hi">गाड़ी कहाँ है? पता है।</p>
          <h1>Know where every vehicle is</h1>
          <p className="hero__sub">GPS devices, fuel monitoring and fleet software, from Indore.</p>
          <div className="btn-row">
            <a href="#demo" className="btn btn-primary">Get a demo</a>
            <a href={contact.sales.tel} className="btn btn-outline">Call {contact.sales.short}</a>
          </div>
        </div>
      </div>

      <div className="container hero__foot">
        <button type="button" className="hero__pause" onClick={() => setPlaying(p => !p)}
          aria-label={playing ? 'Pause background video' : 'Play background video'}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <path d={playing ? 'M2 1h3.5v12H2zM8.5 1H12v12H8.5z' : 'M3 1l10 6-10 6z'} />
          </svg>
        </button>
        <nav aria-label="Solutions">
          <ul>
            {[...featured, ...solutions.slice(0, 2)].map(s => (
              <li key={s.key}><Link to={s.path}><Icon name={s.icon} size={26} />{s.name}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
