import useInView from '../hooks/useInView'
import './HowItWorks.css'

const steps = [
  {
    num: '01',
    title: 'Install the Device',
    desc: 'Our certified technician installs a compact GPS device in your vehicle in under 30 minutes — zero downtime, doorstep service across India.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/>
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Connect Your Fleet',
    desc: 'Log in to Trackdown and your vehicles appear on the live map instantly. Add drivers, set alerts, and customise reports in minutes.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Track, Save & Grow',
    desc: 'Monitor everything from one dashboard. Reduce fuel costs by 30%, prevent theft, and get actionable driver safety reports.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>
      </svg>
    ),
  },
]

export default function HowItWorks() {
  const [headRef, headVisible] = useInView()
  return (
    <section className="hiw section" id="how-it-works">
      <div className="container">
        <div ref={headRef} className={`hiw__head reveal${headVisible ? ' visible' : ''}`}>
          <span className="label">Simple Setup</span>
          <h2 className="section-title">Up & Running in 3 Steps</h2>
          <p className="section-sub">
            From unboxing to live tracking — most fleets are online within the same day.
          </p>
        </div>

        <div className="hiw__steps">
          {steps.map((s, i) => {
            const [ref, visible] = useInView()
            return (
              <div
                key={s.num}
                ref={ref}
                className={`hiw-step reveal reveal-delay-${i + 1}${visible ? ' visible' : ''}`}
              >
                <div className="hiw-step__num">{s.num}</div>
                <div className="hiw-step__icon">{s.icon}</div>
                <h3 className="hiw-step__title">{s.title}</h3>
                <p className="hiw-step__desc">{s.desc}</p>
                {i < steps.length - 1 && <div className="hiw-step__connector" aria-hidden="true" />}
              </div>
            )
          })}
        </div>

        <div className={`hiw__cta`}>
          <p>Ready to see it in action?</p>
          <a href="#demo" className="btn btn-primary">Book a Free Demo</a>
        </div>
      </div>
    </section>
  )
}
