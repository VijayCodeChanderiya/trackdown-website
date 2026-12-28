import { testimonials } from '../data/site'
import './Testimonials.css'

export default function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section className="section" id="testimonials">
      <div className="container">
        <h2 className="title section-head">What fleet owners say</h2>
        <div className="testi">
          {testimonials.map(t => (
            <figure key={t.name}>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption><b>{t.name}</b>{t.role}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
