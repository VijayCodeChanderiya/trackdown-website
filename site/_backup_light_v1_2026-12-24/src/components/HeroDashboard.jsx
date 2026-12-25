import { useState, useEffect } from 'react'
import './HeroDashboard.css'

const INIT_VEHICLES = [
  { id: 'TD-042', city: 'Mumbai', route: 'NH-48 · En route Delhi', speed: 72, status: 'moving', dotX: 58, dotY: 152 },
  { id: 'TD-108', city: 'Indore', route: 'Scheme 78 · Idle', speed: 0, status: 'idle', idleMin: 14, dotX: 90, dotY: 118 },
  { id: 'TD-215', city: 'Bangalore', route: 'ORR · Whitefield', speed: 58, status: 'moving', dotX: 110, dotY: 183 },
  { id: 'TD-301', city: 'Delhi NCR', route: 'NH-19 · Delhi→Agra', speed: 44, status: 'moving', temp: -4, dotX: 108, dotY: 60 },
]

const ALERTS = [
  { icon: '⚡', text: 'TD-042 — Overspeed 83 km/h on NH-48', kind: 'warn' },
  { icon: '📍', text: 'TD-301 entered Gurgaon delivery zone', kind: 'info' },
  { icon: '🌡️', text: 'TD-301 cargo temp +2°C deviation', kind: 'danger' },
  { icon: '⛽', text: 'Fuel drop on TD-108 — 8 litres siphoned', kind: 'danger' },
  { icon: '✅', text: 'TD-215 geofence exit confirmed · Whitefield', kind: 'success' },
]

export default function HeroDashboard() {
  const [vehicles, setVehicles] = useState(INIT_VEHICLES)
  const [alertIdx, setAlertIdx] = useState(0)

  useEffect(() => {
    const speedIv = setInterval(() => {
      setVehicles(prev => prev.map(v => ({
        ...v,
        speed: v.status === 'moving'
          ? Math.max(32, Math.min(88, v.speed + Math.round((Math.random() - 0.5) * 16)))
          : 0,
      })))
    }, 1800)
    const alertIv = setInterval(() => setAlertIdx(i => (i + 1) % ALERTS.length), 3200)
    return () => { clearInterval(speedIv); clearInterval(alertIv) }
  }, [])

  const alert = ALERTS[alertIdx]

  return (
    <div className="hdash" aria-label="Live fleet dashboard preview">
      {/* Window chrome */}
      <div className="hdash__chrome">
        <div className="hdash__chrome-dots">
          <span className="hdash__chrome-dot hdash__chrome-dot--red" />
          <span className="hdash__chrome-dot hdash__chrome-dot--yellow" />
          <span className="hdash__chrome-dot hdash__chrome-dot--green" />
        </div>
        <span className="hdash__chrome-title">Trackdown — Fleet Console</span>
        <div className="hdash__chrome-actions">
          <div className="hdash__live-pill">
            <span className="hdash__live-dot" />
            LIVE
          </div>
          <span className="hdash__badge">847 online</span>
        </div>
      </div>

      {/* Body */}
      <div className="hdash__body">
        {/* Vehicle list */}
        <ul className="hdash__list">
          {vehicles.map(v => (
            <li key={v.id} className="hdash__vehicle">
              <div className={`hdash__vstatus hdash__vstatus--${v.status}`} />
              <div className="hdash__vinfo">
                <span className="hdash__vid">{v.id}</span>
                <span className="hdash__vroute">{v.city}</span>
              </div>
              <div className="hdash__vmeta">
                {v.status === 'moving' ? (
                  <span className="hdash__vspeed">
                    {v.speed}<small>km/h</small>
                  </span>
                ) : (
                  <span className="hdash__vidle">Idle {v.idleMin}m</span>
                )}
                {v.temp !== null && v.temp !== undefined && (
                  <span className="hdash__vtemp">{v.temp}°C</span>
                )}
              </div>
            </li>
          ))}
        </ul>

        {/* Mini map */}
        <div className="hdash__map" aria-hidden="true">
          <svg viewBox="0 0 170 220" className="hdash__mapsvg" xmlns="http://www.w3.org/2000/svg">
            {/* Dot grid */}
            {Array.from({ length: 8 }, (_, row) =>
              Array.from({ length: 6 }, (_, col) => (
                <circle key={`${row}-${col}`} cx={col * 32 + 7} cy={row * 30 + 8} r="1.2" fill="rgba(255,255,255,0.07)" />
              ))
            )}
            {/* Route lines */}
            <path d="M 108,60 Q 98,88 90,118 Q 76,135 58,152" stroke="rgba(59,130,246,0.4)" strokeWidth="1.5" fill="none" strokeDasharray="5 3" />
            <path d="M 90,118 Q 100,148 110,183" stroke="rgba(34,211,238,0.3)" strokeWidth="1.2" fill="none" strokeDasharray="4 4" />

            {/* Delhi — TD-301 (purple) */}
            <g>
              <circle cx="108" cy="60" r="13" fill="rgba(129,140,248,0.08)">
                <animate attributeName="r" values="8;15;8" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx="108" cy="60" r="5" fill="#818CF8">
                <animateTransform attributeName="transform" type="translate" values="0,0;-4,3;-7,6;-3,2;0,0" dur="6s" repeatCount="indefinite" />
              </circle>
              <text x="108" y="52" textAnchor="middle" fill="rgba(148,163,184,0.65)" fontSize="6.5" fontFamily="Inter, sans-serif">DEL</text>
            </g>

            {/* Indore — TD-108 (yellow/idle) */}
            <g>
              <circle cx="90" cy="118" r="6" fill="rgba(251,191,36,0.15)" />
              <circle cx="90" cy="118" r="4" fill="#FBBF24" />
              <text x="90" y="110" textAnchor="middle" fill="rgba(148,163,184,0.65)" fontSize="6.5" fontFamily="Inter, sans-serif">IND</text>
            </g>

            {/* Mumbai — TD-042 (blue) */}
            <g>
              <circle cx="58" cy="152" r="13" fill="rgba(59,130,246,0.1)">
                <animate attributeName="r" values="8;16;8" dur="2.5s" repeatCount="indefinite" />
              </circle>
              <circle cx="58" cy="152" r="5" fill="#3B82F6">
                <animateTransform attributeName="transform" type="translate" values="0,0;5,-3;8,2;3,5;0,0" dur="4.2s" repeatCount="indefinite" />
              </circle>
              <text x="58" y="144" textAnchor="middle" fill="rgba(148,163,184,0.65)" fontSize="6.5" fontFamily="Inter, sans-serif">MUM</text>
            </g>

            {/* Bangalore — TD-215 (cyan) */}
            <g>
              <circle cx="110" cy="183" r="12" fill="rgba(34,211,238,0.1)">
                <animate attributeName="r" values="7;14;7" dur="3.5s" repeatCount="indefinite" />
              </circle>
              <circle cx="110" cy="183" r="5" fill="#22D3EE">
                <animateTransform attributeName="transform" type="translate" values="0,0;5,2;8,-2;4,0;0,0" dur="5.2s" repeatCount="indefinite" />
              </circle>
              <text x="110" y="175" textAnchor="middle" fill="rgba(148,163,184,0.65)" fontSize="6.5" fontFamily="Inter, sans-serif">BLR</text>
            </g>
          </svg>

          <div className="hdash__map-metric">
            <div className="hdash__map-metric-val">3,847</div>
            <div className="hdash__map-metric-lbl">km today</div>
          </div>
        </div>
      </div>

      {/* Alert ticker */}
      <div className={`hdash__alert hdash__alert--${alert.kind}`} key={alertIdx}>
        <span className="hdash__alert-icon">{alert.icon}</span>
        <span className="hdash__alert-text">{alert.text}</span>
        <span className="hdash__alert-ago">now</span>
      </div>
    </div>
  )
}
