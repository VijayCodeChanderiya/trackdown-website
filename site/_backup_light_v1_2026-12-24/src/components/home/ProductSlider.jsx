import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../Icon'
import { solutions } from '../../data/site'

const line = { fill: 'none', stroke: '#60A5FA', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' }
const dim = 'rgba(148,163,184,0.25)'

const ART = {
  'basic-gps-tracking': (
    <>
      <path d="M40 170 C110 150 110 80 190 90 S300 150 360 60" {...line} strokeDasharray="8 8" />
      {[[40, 170], [190, 90], [360, 60]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="16" fill="rgba(229,35,47,0.2)" />
          <circle cx={x} cy={y} r="6" fill="#F43F4E" />
        </g>
      ))}
    </>
  ),
  'fuel-monitoring': (
    <>
      <path d="M30 60 L90 75 L150 96 L150 50 L220 70 L260 84 L262 160 L320 168 L370 176" {...line} />
      <circle cx="261" cy="122" r="11" fill="none" stroke="#F43F4E" strokeWidth="3" />
      <text x="282" y="118" fill="#FCA5A5" fontSize="13">Sudden drop</text>
      <text x="158" y="46" fill="#93C5FD" fontSize="13">Refill</text>
    </>
  ),
  'temperature-monitoring': (
    <>
      <rect x="30" y="80" width="340" height="60" fill="rgba(52,211,153,0.12)" />
      <path d="M30 112 C70 96 100 124 140 110 S210 100 240 108 S290 60 310 56 S350 108 370 110" {...line} />
      <circle cx="310" cy="56" r="7" fill="#F43F4E" />
      <text x="36" y="72" fill="#86EFAC" fontSize="13">Safe range</text>
    </>
  ),
  'ac-reefer-tracking': (
    <>
      {[0, 1, 2, 3, 4, 5].map(i => (
        <rect key={i} x={46 + i * 54} y={i === 3 ? 150 : 70} width="34" height={i === 3 ? 30 : 110}
          rx="6" fill={i === 3 ? '#F43F4E' : '#3B82F6'} opacity={i === 3 ? 1 : 0.8} />
      ))}
      <text x="190" y="138" fill="#FCA5A5" fontSize="13">Unit off</text>
    </>
  ),
  'obd-tracker': (
    <>
      {[110, 290].map((x, i) => (
        <g key={x}>
          <path d={`M${x - 66} 150 A70 70 0 1 1 ${x + 66} 150`} fill="none" stroke={dim} strokeWidth="14" strokeLinecap="round" />
          <path d={i ? `M${x - 66} 150 A70 70 0 0 1 ${x - 10} 60` : `M${x - 66} 150 A70 70 0 0 1 ${x + 48} 76`} {...line} strokeWidth="14" />
          <text x={x} y="132" fill="#fff" fontSize="24" fontWeight="700" textAnchor="middle">{i ? '2,100' : '58'}</text>
          <text x={x} y="154" fill="#94A3B8" fontSize="12" textAnchor="middle">{i ? 'RPM' : 'km/h'}</text>
        </g>
      ))}
    </>
  ),
}

export default function ProductSlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = solutions.length

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setTimeout(() => setIndex(i => (i + 1) % count), 5000)
    return () => clearTimeout(id)
  }, [index, paused, count])

  const s = solutions[index]

  return (
    <div className="slider" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="slider__top">
        <span>Our Solutions</span>
        <b>{count} modules</b>
      </div>

      <div className="slider__frame" key={s.key}>
        <div className="slider__art">
          {s.image
            ? <img src={s.image} alt={s.name} />
            : <svg viewBox="0 0 400 220" role="img" aria-label={`${s.name} illustration`}>{ART[s.key]}</svg>}
        </div>
        <span className="slider__tag">{s.tag}</span>
        <h3>{s.name}</h3>
        <p>{s.desc}</p>
        <div className="slider__foot">
          <span className="slider__chip">{s.chip}</span>
          <Link to={s.path}>View solution <Icon name="arrow" size={15} /></Link>
        </div>
      </div>

      <div className="slider__nav">
        <div className="slider__dots">
          {solutions.map((item, i) => (
            <button type="button" key={item.key} aria-label={`Show ${item.name}`} aria-current={i === index}
              className={i === index ? 'is-active' : ''} onClick={() => setIndex(i)} />
          ))}
        </div>
        <div className="slider__arrows">
          <button type="button" aria-label="Previous solution" onClick={() => setIndex((index - 1 + count) % count)}><Icon name="left" size={16} /></button>
          <button type="button" aria-label="Next solution" onClick={() => setIndex((index + 1) % count)}><Icon name="arrow" size={16} /></button>
        </div>
      </div>
    </div>
  )
}
