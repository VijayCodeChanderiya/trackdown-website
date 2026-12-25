import useInView from '../hooks/useInView'
import './Features.css'

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
      </svg>
    ),
    title: 'Real-Time Tracking',
    desc: 'See every vehicle exactly where it is, right now. Live map updates every 10 seconds with speed, direction, and ignition status.',
    color: 'blue',
    span: 'wide',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    title: 'Geofencing Alerts',
    desc: 'Draw virtual boundaries. Instant SMS & app alerts when any vehicle enters or exits.',
    color: 'cyan',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    title: 'Route History Playback',
    desc: "Replay any vehicle's complete journey up to 90 days. Identify inefficient routes and optimize delivery paths.",
    color: 'green',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
    title: 'Driver Behaviour Reports',
    desc: 'Score drivers on harsh braking, speeding, and idling. Cut accidents and fuel waste.',
    color: 'amber',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
        <line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    ),
    title: 'Mobile App',
    desc: 'Full-featured iOS & Android app. Track, alert, report — from anywhere.',
    color: 'purple',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4.03 3-9 3S3 13.66 3 12"/>
        <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
    title: 'Fuel Monitoring',
    desc: 'Track consumption, detect theft, and get real-time alerts for unusual fuel patterns.',
    color: 'red',
    span: 'wide',
  },
]

function FeatureCard({ f, delay }) {
  const [ref, visible] = useInView()
  return (
    <div
      ref={ref}
      className={`fc fc--${f.color}${f.span ? ' fc--wide' : ''} reveal${visible ? ' visible' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="fc__icon">{f.icon}</div>
      <h3 className="fc__title">{f.title}</h3>
      <p className="fc__desc">{f.desc}</p>
    </div>
  )
}

export default function Features() {
  const [headRef, headVisible] = useInView()
  return (
    <section className="features section" id="features">
      <div className="container">
        <div
          ref={headRef}
          className={`features__head reveal${headVisible ? ' visible' : ''}`}
        >
          <span className="label">Platform Features</span>
          <h2 className="section-title">Everything to Manage<br />Your Fleet Smarter</h2>
          <p className="section-sub">
            From live visibility to actionable insights — Trackdown gives you complete
            control over vehicles, drivers, and costs.
          </p>
        </div>
        <div className="features__grid">
          {features.map((f, i) => (
            <FeatureCard key={f.title} f={f} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}
