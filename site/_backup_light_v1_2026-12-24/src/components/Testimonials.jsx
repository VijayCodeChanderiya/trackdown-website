import { testimonials } from '../data/site'
import './Testimonials.css'

export default function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section className="section" id="testimonials">
      <div className="container">
        <div className="section-head">
          <span className="label">Customer Reviews</span>
          <h2 className="section-title">What Fleet Owners Say</h2>
        </div>
        <div className="testi__grid">
          {testimonials.map(t => (
            <figure key={t.name} className="testi-card">
              <blockquote className="testi-card__text">"{t.quote}"</blockquote>
              <figcaption className="testi-card__author">
                <div>
                  <div className="testi-card__name">{t.name}</div>
                  <div className="testi-card__meta">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
