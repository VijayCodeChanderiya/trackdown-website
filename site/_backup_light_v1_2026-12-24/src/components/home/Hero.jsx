import { Link } from 'react-router-dom'
import Icon from '../Icon'
import ProductSlider from './ProductSlider'

const stats = [
  ['10s', 'Location updates'],
  ['SMS + App', 'Instant alerts'],
  ['< 30 min', 'Install per vehicle'],
  ['No', 'Lock-in contract'],
]

export default function Hero() {
  return (
    <section className="hero on-dark">
      <div className="container hero__inner">
        <div>
          <span className="label">GPS Fleet Tracking · Indore, India</span>
          <h1>Live Fleet Tracking, Fuel Control &amp; <em>Cold Chain Alerts</em>.</h1>
          <p className="hero__sub">
            Trackdown shows where every vehicle is, how it is being driven and what it is burning,
            on one web and mobile dashboard built for Indian roads.
          </p>
          <div className="hero__actions">
            <Link to="/contact" className="btn btn-primary">Book a Free Demo <Icon name="arrow" size={16} /></Link>
            <Link to="/solutions" className="btn btn-outline">Explore Solutions</Link>
          </div>
          <ul className="hero__stats">
            {stats.map(([value, label]) => (
              <li key={label}><strong>{value}</strong><span>{label}</span></li>
            ))}
          </ul>
          <ul className="hero__trust">
            {['Free installation', 'Month-to-month plans', 'English & Hindi support'].map(t => (
              <li key={t}><Icon name="check" size={14} /> {t}</li>
            ))}
          </ul>
        </div>
        <ProductSlider />
      </div>
    </section>
  )
}
