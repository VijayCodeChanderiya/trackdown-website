import useInView from '../hooks/useInView'
import './Pricing.css'

const plans = [
  {
    name: 'Starter',
    price: '999',
    unit: '/vehicle/month',
    desc: 'Perfect for small fleets just getting started.',
    features: [
      'Up to 5 vehicles',
      'Real-time GPS tracking',
      'Geofencing alerts',
      '30-day route history',
      'Mobile app access',
      'Email support',
    ],
    cta: 'Get Started',
    featured: false,
  },
  {
    name: 'Business',
    price: '799',
    unit: '/vehicle/month',
    desc: 'The most popular plan for growing businesses.',
    features: [
      'Up to 50 vehicles',
      'Everything in Starter',
      '90-day route history',
      'Driver behaviour reports',
      'Fuel monitoring',
      'Priority 24/7 support',
      'API access',
    ],
    cta: 'Book a Demo',
    featured: true,
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    unit: 'pricing',
    desc: 'For large fleets needing custom integrations.',
    features: [
      'Unlimited vehicles',
      'Everything in Business',
      'Custom integrations & API',
      'Dedicated account manager',
      'SLA guarantee',
      'On-site training',
    ],
    cta: 'Contact Sales',
    featured: false,
  },
]

export default function Pricing() {
  const [headRef, headVisible] = useInView()
  return (
    <section className="pricing section" id="pricing">
      <div className="container">
        <div ref={headRef} className={`pricing__head reveal${headVisible ? ' visible' : ''}`}>
          <span className="label">Transparent Pricing</span>
          <h2 className="section-title">Simple Plans, No Surprises</h2>
          <p className="section-sub">
            Free installation included with all plans. Month-to-month, cancel anytime.
          </p>
        </div>

        <div className="pricing__grid">
          {plans.map((p, i) => {
            const [ref, visible] = useInView()
            return (
              <div
                key={p.name}
                ref={ref}
                className={`plan${p.featured ? ' plan--featured' : ''} reveal reveal-delay-${i + 1}${visible ? ' visible' : ''}`}
              >
                {p.badge && <div className="plan__badge">{p.badge}</div>}
                <div className="plan__header">
                  <div className="plan__name">{p.name}</div>
                  <div className="plan__price">
                    {p.price === 'Custom' ? (
                      <span className="plan__price-num">Custom</span>
                    ) : (
                      <>
                        <span className="plan__price-cur">₹</span>
                        <span className="plan__price-num">{p.price}</span>
                      </>
                    )}
                  </div>
                  <div className="plan__unit">{p.unit}</div>
                  <p className="plan__desc">{p.desc}</p>
                </div>
                <ul className="plan__features">
                  {p.features.map(f => (
                    <li key={f} className="plan__feature">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#demo"
                  className={`btn plan__cta${p.featured ? ' btn-primary' : ' btn-outline'}`}
                >
                  {p.cta}
                </a>
              </div>
            )
          })}
        </div>

        <p className="pricing__note">
          All plans include free GPS device installation by certified technicians. Prices are exclusive of GST.
        </p>
      </div>
    </section>
  )
}
