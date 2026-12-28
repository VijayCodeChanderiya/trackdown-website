import Icon from './Icon'
import { contact } from '../data/site'
import './Pricing.css'

const plans = [
  {
    name: 'Starter', price: '₹999', unit: 'a month per vehicle', desc: 'Up to 5 vehicles.',
    features: ['Live tracking', 'Entry and exit alerts', '30 days of route history', 'Phone app', 'Help by email'],
  },
  {
    name: 'Business', price: '₹799', unit: 'a month per vehicle', desc: 'Up to 50 vehicles.', main: true,
    features: ['Everything in Starter', '90 days of route history', 'Driving reports', 'Fuel monitoring', 'Help by phone, first in line', 'API access'],
  },
  {
    name: 'Large fleet', price: 'Ask us', unit: 'a written price for your fleet', desc: 'More than 50 vehicles, or special work.',
    features: ['Everything in Business', 'Connected to your own software', 'One person who knows your account', 'Training at your office'],
  },
]

export default function Pricing() {
  return (
    <section className="section section--alt" id="pricing">
      <div className="container">
        <div className="section-head">
          <h2 className="title">Pay by the month, for each vehicle</h2>
          <p className="section-sub">Fitting is included. Stop when you want.</p>
        </div>
        <div className="plans">
          {plans.map(p => (
            <div key={p.name} className={`plan${p.main ? ' plan--main on-dark' : ''}`}>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <p className="plan__price"><strong className="num">{p.price}</strong>{p.unit}</p>
              <ul className="ticks">{p.features.map(f => <li key={f}><Icon name="check" size={18} /> {f}</li>)}</ul>
              <a href="#demo" className={`btn ${p.main ? 'btn-dark' : 'btn-outline'}`}>{p.price === 'Ask us' ? 'Ask for a price' : `Start with ${p.name}`}</a>
            </div>
          ))}
        </div>
        <p className="plans__note">Prices are without GST. Not sure which one? Call <a className="link" href={contact.sales.tel}>{contact.sales.short}</a>.</p>
      </div>
    </section>
  )
}
