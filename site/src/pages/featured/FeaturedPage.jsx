import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import Icon from '../../components/Icon'
import Photo from '../../components/Photo'
import DemoForm from '../../components/DemoForm'
import { breadcrumb, faqSchema, ORG } from '../../lib/schema'
import { featured } from '../../data/site'
import Art from './Arts'
import './Featured.css'

function Head({ label, title, sub }) {
  return (
    <div className="section-head">
      {label && <span className="label">{label}</span>}
      <h2 className="section-title">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  )
}

function Checker({ check, onSend }) {
  const [ticked, setTicked] = useState([])
  const missing = check.items.filter((_, i) => !ticked.includes(i)).map(([t]) => t)
  const toggle = i => setTicked(t => (t.includes(i) ? t.filter(x => x !== i) : [...t, i]))

  return (
    <div className="check">
      <fieldset>
        <legend className="sr-only">{check.title}</legend>
        {check.items.map(([text, basis], i) => (
          <label key={text} className="check__item">
            <input type="checkbox" checked={ticked.includes(i)} onChange={() => toggle(i)} />
            <span>{text}<small>{basis}</small></span>
          </label>
        ))}
      </fieldset>
      <div className="check__result" aria-live="polite">
        <strong>{check.items.length - missing.length}<small> of {check.items.length} in place</small></strong>
        <div className="check__bar"><i style={{ width: `${((check.items.length - missing.length) / check.items.length) * 100}%` }} /></div>
        <p>{missing.length ? `${missing.length} ${missing.length === 1 ? 'gap' : 'gaps'} to close. Send us this list and we will reply with a plan and a price.` : check.done}</p>
        <a href="#demo" className="btn btn-primary"
          onClick={() => onSend(missing.length ? `${check.lead}\n- ${missing.join('\n- ')}` : '')}>
          {missing.length ? 'Get a plan for the gaps' : 'Book a demo'} <Icon name="arrow" size={16} />
        </a>
      </div>
    </div>
  )
}

export default function FeaturedPage({ page, Lab }) {
  const info = featured.find(f => f.key === page.key)
  const other = featured.find(f => f.key !== page.key)
  const [message, setMessage] = useState('')

  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: info.name,
    serviceType: info.name,
    description: page.seo.description,
    url: `https://trackdown.in${info.path}`,
    image: page.ogImage,
    areaServed: { '@type': 'Country', name: 'India' },
    provider: ORG,
  }

  return (
    <>
      <SEO {...page.seo} path={info.path} image={page.ogImage}
        schemas={[service, faqSchema(page.faqs), breadcrumb(['Solutions', '/solutions'], [info.name, info.path])]} />
      <main className={`feat feat--${page.theme}`}>
        <section className="feat-hero on-dark">
          <Photo name={page.photo} alt={info.alt} eager className="feat-hero__photo" />
          <div className="container">
            <div className="feat-hero__copy">
              <nav className="feat-hero__crumbs" aria-label="Breadcrumb"><Link to="/solutions">Solutions</Link> <span>/</span> {info.name}</nav>
              <h1>{page.h1}</h1>
              <p>{page.sub}</p>
              <div className="btn-row">
                <a href="#demo" className="btn btn-primary btn-lg">Book a Free Demo</a>
                <a href="#check" className="btn btn-ghost">{page.check.title}</a>
              </div>
              <p className="feat-hero__for">{page.badge}</p>
            </div>
          </div>
        </section>

        <section className="feat-stats">
          <ul className="container">{page.stats.map(([v, l]) => <li key={l}><strong>{v}</strong><span>{l}</span></li>)}</ul>
        </section>

        <section className="section">
          <div className="container feat-law">
            <div>
              <span className="label">{page.law.label}</span>
              <h2 className="section-title">{page.law.title}</h2>
              <p className="section-sub">{page.law.intro}</p>
              <p className="feat-law__note">{page.law.note}</p>
              <ul className="feat-law__sources">
                {page.law.sources.map(s => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
              </ul>
            </div>
            <ol className="feat-law__items">
              {page.law.items.map(i => <li key={i.title}><small>{i.tag}</small><h3>{i.title}</h3><p>{i.text}</p></li>)}
            </ol>
          </div>
        </section>

        <Lab />

        <section className="section">
          <div className="container">
            <Head title={page.roles.title} sub={page.roles.sub} />
            <div className="feat-roles">
              {page.roles.items.map(r => (
                <article key={r.name}>
                  <span className="feat-icon"><Icon name={r.icon} size={24} /></span>
                  <h3>{r.name}</h3>
                  <p>{r.text}</p>
                  <ul>{r.points.map(p => <li key={p}><Icon name="check" size={15} /> {p}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--alt">
          <div className="container feat-blocks">
            {page.blocks.map(b => (
              <div key={b.title} className="feat-block">
                <div>
                  <small className="feat-kicker">{b.label}</small>
                  <h2>{b.title}</h2>
                  <p>{b.text}</p>
                  <ul>{b.points.map(p => <li key={p}><Icon name="check" size={16} /> {p}</li>)}</ul>
                </div>
                <Art name={b.art} />
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="container">
            <Head title="Add What You Need" sub="Some of these depend on the vehicle and the device. We confirm each one in your quote." />
            <ul className="feat-mods">
              {page.modules.map(([icon, t, d]) => (
                <li key={t}><Icon name={icon} size={24} /><div><h3>{t}</h3><p>{d}</p></div></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section section--alt" id="check">
          <div className="container">
            <Head label="Free check" title={page.check.title} sub={page.check.sub} />
            <Checker check={page.check} onSend={setMessage} />
          </div>
        </section>

        <section className="section">
          <div className="container">
            <Head title="How We Start" />
            <ol className="feat-steps">
              {page.steps.map(([t, d], i) => <li key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}
            </ol>
            <h2 className="feat-aud__title">{page.audience.title}</h2>
            <ul className="feat-aud">
              {page.audience.items.map(([icon, t, d]) => <li key={t}><Icon name={icon} size={22} /><div><b>{t}</b><span>{d}</span></div></li>)}
            </ul>
          </div>
        </section>

        <section className="feat-band on-dark">
          <div className="container">
            <div><h2>{page.tender.title}</h2><p>{page.tender.text}</p></div>
            <a href="#demo" className="btn btn-primary btn-lg" onClick={() => setMessage(page.tender.message)}>{page.tender.cta}</a>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="container feat-faq">
            <div>
              <h2 className="section-title">Questions People Ask</h2>
              <p className="section-sub"><Link to={page.blog.to}>{page.blog.label}</Link></p>
              <p className="section-sub"><Link to={other.path}>Also see: {other.name}</Link></p>
            </div>
            <div>
              {page.faqs.map((f, i) => (
                <details key={f.q} open={i === 0}><summary>{f.q}<Icon name="down" size={18} /></summary><p>{f.a}</p></details>
              ))}
            </div>
          </div>
        </section>

        <div id="demo">
          <DemoForm key={message} service={info.name} message={message} title={page.form.title} sub={page.form.sub}
            orgLabel={page.form.org} vehiclesLabel={page.form.vehicles} />
        </div>
      </main>
    </>
  )
}
