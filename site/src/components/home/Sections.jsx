import { Link } from 'react-router-dom'
import Icon from '../Icon'
import FleetScreen, { StatusLegend } from '../FleetScreen'
import Photo from '../Photo'
import { featured, solutions, extraModules, industries } from '../../data/site'
import './Home.css'

export function SectionHead({ title, sub }) {
  return (
    <div className="section-head">
      <h2 className="title">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  )
}

export function Platform() {
  return (
    <section className="section section--alt" id="screen">
      <div className="container">
        <SectionHead title="One screen, and you know" sub="Open the map on a phone or a computer. Four signs tell your team what each vehicle is doing." />
        <FleetScreen />
        <StatusLegend />
      </div>
    </section>
  )
}

export function Spotlight() {
  return (
    <section className="section" id="featured">
      <div className="container">
        <SectionHead title="Made for cities and schools" sub="Two complete systems: the devices, the apps for your people and the reports you have to show." />
        <div className="spot">
          {featured.map(f => (
            <article key={f.key} className="spot__card on-dark">
              <Photo name={f.photo} alt={f.alt} sizes="(max-width: 760px) 100vw, 600px" />
              <div>
                <h3>{f.name}</h3>
                <p>{f.desc}</p>
                <ul className="ticks">{f.points.map(p => <li key={p}><Icon name="check" size={18} /> {p}</li>)}</ul>
                <Link to={f.path} className="spot__go">{f.cta} <Icon name="arrow" size={18} /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Modules() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead title="Add these when you need them" sub="Some depend on the vehicle and the device. We check yours before you order." />
        <ul className="mods">
          {extraModules.map(([icon, t, d]) => <li key={t}><Icon name={icon} size={30} /><div><h3>{t}</h3><p>{d}</p></div></li>)}
        </ul>
      </div>
    </section>
  )
}

export function Capabilities() {
  return (
    <section className="section section--alt" id="features">
      <div className="container">
        <SectionHead title="What do you want to know?" sub="Start with where the vehicle is. Add diesel, temperature or engine data later, on the same screen." />
        <div className="caps">
          {solutions.map(c => (
            <article key={c.key} className="cap enter">
              <Photo name={c.photo} alt={c.alt} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px" />
              <h3><Icon name={c.icon} size={28} /><Link to={c.path}>{c.name}</Link></h3>
              <p>{c.desc}</p>
              <p className="cap__price">From {c.price} a month per vehicle</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Industries() {
  const name = i => (i.to ? <Link to={i.to}>{i.name}</Link> : i.name)
  return (
    <section className="section">
      <div className="container">
        <SectionHead title="Every fleet watches something different" sub="We set up the alerts and reports for the work your vehicles do." />
        <div className="ind-photos">
          {industries.filter(i => i.photo).map(i => (
            <article key={i.name} className="ind-photo enter">
              <Photo name={i.photo} alt={i.alt} sizes="(max-width: 640px) 100vw, 640px" />
              <div><h3>{name(i)}</h3><p>{i.desc}</p></div>
            </article>
          ))}
        </div>
        <ul className="mods">
          {industries.filter(i => !i.photo).map(i => (
            <li key={i.name}><Icon name={i.icon} size={30} /><div><h3>{name(i)}</h3><p>{i.desc}</p></div></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const reasons = [
  ['wrench', 'We come to your yard', 'Our technician fits the device where your vehicles stand. It takes about an hour.'],
  ['phone', 'We pick up the phone', 'Call or message us in Hindi or English. The office is in Vijay Nagar, Indore.'],
  ['signal', 'It works past the last tower', 'The SIM picks the strongest network. With no network, the device saves the trip and sends it later.'],
  ['bell', 'You hear about it early', 'Speeding, a long halt, diesel gone, a tampered device: the message reaches your phone.'],
  ['lock', 'No long contract', 'Pay by the month. Add vehicles, remove vehicles or stop.'],
  ['rupee', 'One price for each vehicle', 'You see the monthly rate before we fit anything.'],
]

export function WhyUs() {
  return (
    <section className="section on-dark">
      <div className="container">
        <SectionHead title="We talk like a good mechanic" sub="What happened, where, and what to do next. No big words." />
        <ul className="mods why">
          {reasons.map(([icon, t, d]) => <li key={t}><Icon name={icon} size={32} /><div><h3>{t}</h3><p>{d}</p></div></li>)}
        </ul>
      </div>
    </section>
  )
}

const phases = [
  ['Tell us about your vehicles', 'How many, what kind, and what is going wrong. We show you the live screen.'],
  ['Get the price in writing', 'Devices, sensors and monthly rate for each vehicle, before any work starts.'],
  ['We fit them at your yard', 'About an hour for each vehicle. We set your places, speed limits and users.'],
  ['See them on the map', 'We sit with your team once, and stay a phone call away after that.'],
]

export function Process() {
  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <SectionHead title="From first call to live map" />
        <Steps items={phases} />
      </div>
    </section>
  )
}

/** Steps on a road that ends at the live dot. */
export function Steps({ items }) {
  return (
    <ol className="steps" style={{ '--n': items.length }}>
      {items.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
    </ol>
  )
}

const tracked = {
  Place: ['Live position', 'Speed and direction', 'Route history', 'Entry and exit'],
  Engine: ['On and off', 'Idle time', 'RPM and fault codes', 'Driving style'],
  Diesel: ['Litres in the tank', 'Refills', 'Sudden drops', 'Two tanks'],
  Temperature: ['Cargo sensors', 'AC and reefer status', 'Limit alerts', 'Trip reports'],
  Alerts: ['SMS', 'App message', 'Device tampering', 'Overspeed'],
}

export function Tracked() {
  return (
    <section className="section section--alt">
      <div className="container">
        <SectionHead title="What the device tells us" />
        <div className="tracked">
          {Object.entries(tracked).map(([group, items]) => (
            <div key={group}><h3>{group}</h3><ul>{items.map(i => <li key={i}>{i}</li>)}</ul></div>
          ))}
        </div>
        <p className="tracked__hw"><b>What we fit:</b> wired GPS tracker, plug-in OBD tracker, wired or wireless fuel sensor, temperature sensors, AC and reefer sensor.</p>
      </div>
    </section>
  )
}
