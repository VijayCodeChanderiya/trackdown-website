import useInView from '../hooks/useInView'
import './Testimonials.css'

const testimonials = [
  {
    name: 'Ramesh Patel',
    role: 'Fleet Manager, Patel Logistics',
    city: 'Ahmedabad',
    avatar: 'RP',
    stars: 5,
    text: "Trackdown reduced our fuel costs by 28% in the first three months. The geofencing alerts alone saved us from two unauthorised vehicle uses. Absolutely brilliant product.",
  },
  {
    name: 'Suresh Nair',
    role: 'Director, Nair Transport Co.',
    city: 'Bangalore',
    avatar: 'SN',
    stars: 5,
    text: "The driver behaviour reports changed how we manage our team. We've seen a 40% drop in harsh braking incidents. Customer deliveries are more punctual too — our clients noticed.",
  },
  {
    name: 'Priya Mehta',
    role: 'Operations Head, QuickDeliver',
    city: 'Mumbai',
    avatar: 'PM',
    stars: 5,
    text: "Setup was faster than I expected — our entire 20-vehicle fleet was live on the same day. The mobile app is clean and the support team responds in minutes. Highly recommend.",
  },
]

function Stars({ n }) {
  return (
    <div className="stars" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#FBBF24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [headRef, headVisible] = useInView()
  return (
    <section className="testimonials section" id="testimonials">
      <div className="container">
        <div ref={headRef} className={`testi__head reveal${headVisible ? ' visible' : ''}`}>
          <span className="label">Customer Reviews</span>
          <h2 className="section-title">Trusted by 500+ Fleet Managers</h2>
          <p className="section-sub">
            Real results from real businesses across India — in their own words.
          </p>
        </div>

        <div className="testi__grid">
          {testimonials.map((t, i) => {
            const [ref, visible] = useInView()
            return (
              <div
                key={t.name}
                ref={ref}
                className={`testi-card reveal reveal-delay-${i + 1}${visible ? ' visible' : ''}`}
              >
                <Stars n={t.stars} />
                <blockquote className="testi-card__text">"{t.text}"</blockquote>
                <div className="testi-card__author">
                  <div className="testi-card__avatar">{t.avatar}</div>
                  <div>
                    <div className="testi-card__name">{t.name}</div>
                    <div className="testi-card__meta">{t.role} · {t.city}</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="testi__rating">
          <Stars n={5} />
          <span><strong>4.8/5</strong> average from 312+ verified reviews</span>
        </div>
      </div>
    </section>
  )
}
