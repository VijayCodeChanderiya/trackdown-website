import { useEffect, useRef, useState } from 'react'
import Icon from '../Icon'
import Photo from '../Photo'
import './TripStory.css'

// One illustrative milk run, told by the messages the owner would get.
const STEPS = [
  {
    time: '5:20 pm', place: 'Indore', photo: 'coldchain', temp: 4.1,
    alt: 'Two workers loading insulated boxes and milk crates into a refrigerated truck',
    title: 'Loaded and gone',
    text: 'The truck leaves the yard. The trip starts by itself, and the milk is at 4.1°C from the first kilometre.',
    alert: ['fence', 'MP09 AB 1234 left the yard', 'At 5:20 pm. Cargo 4.1°C.'],
  },
  {
    time: '6:40 pm', place: 'Dhamnod', photo: 'highway', temp: 4.3,
    alt: 'A blue cargo truck on an Indian national highway at sunset',
    title: 'Too fast on the ghat',
    text: 'You set the limit at 70. The driver is doing 84. You see it now, and it is in the driver’s report later.',
    alert: ['live', '84 km/h near Dhamnod', 'Your limit is 70.'],
  },
  {
    time: '10:55 pm', place: 'Dhule', photo: 'reefer', temp: 7.6,
    alt: 'A driver looking up at the cooling unit of a refrigerated truck at a roadside dhaba at night',
    title: 'Cooling band, gaadi dhabe par',
    text: 'The cooling unit goes off at a dinner halt and the milk starts to warm. One call to the driver, and it is running again.',
    alert: ['snow', 'Cooling is off at a dhaba', 'Cargo 7.6°C and rising. Call the driver?'],
  },
  {
    time: '6:10 am', place: 'Mumbai', photo: 'owner', temp: 4.0,
    alt: 'A fleet owner checking a phone in a transport yard with trucks parked behind',
    title: 'Delivered, with the record',
    text: 'Route, halts, speed and temperature are on your phone before the customer asks.',
    alert: ['doc', 'MP09 AB 1234 reached Mumbai', 'The trip report is ready.'],
  },
]

const ROUTE = 'M20 26 C70 6 100 10 130 30 S200 62 240 44 S320 10 380 34'
const STOPS = [0, 0.3, 0.63, 1]
// Cargo temperature over the same distance: steady, a climb at Dhule, recovery.
const TEMP = 'M20 40 L70 41 L110 39 L150 40 L190 38 L215 36 L240 18 L252 12 L268 24 L290 37 L330 40 L380 41'

const lerp = (a, b, t) => a + (b - a) * t

export default function TripStory() {
  const list = useRef(null)
  const route = useRef(null)
  const truck = useRef(null)
  const [active, setActive] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const items = [...list.current.children]
      const small = window.innerWidth <= 900
      const line = window.innerHeight * (small ? 0.78 : 0.55)
      const centres = items.map(el => {
        const r = el.getBoundingClientRect()
        return r.top + r.height / 2
      })
      // Position between step centres, 0 to 3.
      let pos = 0
      for (let i = 0; i < centres.length - 1; i++) {
        pos += Math.min(1, Math.max(0, (line - centres[i]) / (centres[i + 1] - centres[i])))
      }
      setActive(Math.round(pos))
      setProgress(pos)
      const i = Math.min(2, Math.floor(pos))
      const along = lerp(STOPS[i], STOPS[i + 1], pos - i)
      const p = route.current.getPointAtLength(route.current.getTotalLength() * along)
      truck.current.setAttribute('transform', `translate(${p.x} ${p.y})`)
    }
    const queue = () => { frame ||= requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])

  const i = Math.min(2, Math.floor(progress))
  const along = lerp(STOPS[i], STOPS[i + 1], progress - i)
  const temp = lerp(STEPS[i].temp, STEPS[i + 1].temp, progress - i)
  const step = STEPS[active]

  return (
    <section className="trip on-dark" aria-labelledby="trip-title">
      <div className="container">
        <header className="trip__head">
          <h2 id="trip-title" className="title">Indore to Mumbai, while you sleep</h2>
          <p className="section-sub">Scroll to ride with a milk truck, and read what reaches your phone.</p>
        </header>

        <div className="trip__body">
          <div className="trip__sticky">
            <div className="trip__stage">
              {STEPS.map((s, n) => (
                <Photo key={s.photo} name={s.photo} alt={n === active ? s.alt : ''} sizes="(max-width: 900px) 100vw, 680px"
                  className={`trip__photo${n === active ? ' is-active' : ''}`} />
              ))}
              <div className="trip__clock"><b className="num">{step.time}</b><span>{step.place}</span></div>

              <div className="trip__alert" key={active}>
                <span><Icon name={step.alert[0]} size={26} /></span>
                <div><b>{step.alert[1]}</b><small>{step.alert[2]}</small></div>
              </div>

              <div className="trip__track">
                <svg viewBox="0 0 400 64" aria-hidden="true">
                  <path d={ROUTE} className="trip__route" />
                  <path d={ROUTE} ref={route} className="trip__route trip__route--done" pathLength="1"
                    style={{ strokeDashoffset: 1 - along }} />
                  <g ref={truck}>
                    <circle r="9" className="trip__halo" />
                    <circle r="7" fill="var(--signal)" />
                  </g>
                </svg>
                <div className="trip__temp">
                  <span>Cargo <b className="num">{temp.toFixed(1)}°C</b></span>
                  <svg viewBox="0 0 400 50" preserveAspectRatio="none" aria-hidden="true"
                    style={{ clipPath: `inset(-4px ${(1 - (20 + along * 360) / 400) * 100}% -4px 0)` }}>
                    <path d={TEMP} vectorEffect="non-scaling-stroke" />
                  </svg>
                </div>
              </div>
            </div>
            <p className="trip__note">Example trip with sample data.</p>
          </div>

          <ol className="trip__steps" ref={list}>
            {STEPS.map((s, n) => (
              <li key={s.time} className={n === active ? 'is-active' : ''}>
                <div>
                  <span className="trip__time">{s.time}, {s.place}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
