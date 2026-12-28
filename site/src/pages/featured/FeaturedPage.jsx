import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import Icon from '../../components/Icon'
import PageHero from '../../components/PageHero'
import FAQ from '../../components/FAQ'
import DemoForm from '../../components/DemoForm'
import { SectionHead, Steps } from '../../components/home/Sections'
import { Stats } from '../SolutionPage'
import { breadcrumb, faqSchema, ORG } from '../../lib/schema'
import { featured } from '../../data/site'
import Art from './Arts'
import './Featured.css'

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
      <div className="check__result on-dark" aria-live="polite">
        <strong className="num">{check.items.length - missing.length} of {check.items.length}</strong>
        <div className="check__bar">{check.items.map((c, i) => <i key={c[0]} className={i < check.items.length - missing.length ? 'is-on' : ''} />)}</div>
        <p>{missing.length ? `${missing.length} ${missing.length === 1 ? 'thing is' : 'things are'} missing. Send us this list and we will reply with a plan and a price.` : check.done}</p>
        <a href="#demo" className="btn btn-dark"
          onClick={() => onSend(missing.length ? `${check.lead}\n- ${missing.join('\n- ')}` : '')}>
          {missing.length ? 'Send this list' : 'Get a demo'}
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
      <main>
        <PageHero photo={page.photo} alt={info.alt} title={page.h1} sub={page.sub} crumbs={[['Solutions', '/solutions'], [info.name]]} note={page.badge}>
          <a href="#demo" className="btn btn-primary">Get a demo</a>
          <a href="#check" className="btn btn-outline">{page.check.title}</a>
        </PageHero>
        <Stats items={page.stats} />

        <section className="section">
          <div className="container law">
            <div>
              <h2 className="title">{page.law.title}</h2>
              <p className="section-sub">{page.law.intro}</p>
              <p className="law__note">{page.law.note}</p>
              <ul className="law__sources">
                {page.law.sources.map(s => <li key={s.href}><a className="link" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
              </ul>
            </div>
            <dl>
              {page.law.items.map(i => <div key={i.title}><dt>{i.title}<small>{i.tag}</small></dt><dd>{i.text}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="section section--alt" id="try">
          <div className="container">
            <SectionHead title="Cause a problem. See who hears about it." sub="Try it with sample data." />
            <Lab />
          </div>
        </section>

        <section className="section">
          <div className="container">
            <SectionHead title={page.roles.title} sub={page.roles.sub} />
            <div className="roles">
              {page.roles.items.map(r => (
                <article key={r.name}>
                  <Icon name={r.icon} size={36} />
                  <h3>{r.name}</h3>
                  <p>{r.text}</p>
                  <ul className="ticks">{r.points.map(p => <li key={p}><Icon name="check" size={18} /> {p}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--alt">
          <div className="container blocks">
            {page.blocks.map(b => (
              <div key={b.title} className="block">
                <div>
                  <h2>{b.title}</h2>
                  <p>{b.text}</p>
                  <ul className="ticks">{b.points.map(p => <li key={p}><Icon name="check" size={18} /> {p}</li>)}</ul>
                </div>
                <Art name={b.art} />
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="container">
            <SectionHead title="Add what you need" sub="Some of these depend on the vehicle and the device. We confirm each one in your quote." />
            <ul className="mods">
              {page.modules.map(([icon, t, d]) => <li key={t}><Icon name={icon} size={30} /><div><h3>{t}</h3><p>{d}</p></div></li>)}
            </ul>
          </div>
        </section>

        <section className="section section--alt" id="check">
          <div className="container">
            <SectionHead title={page.check.title} sub={page.check.sub} />
            <Checker check={page.check} onSend={setMessage} />
          </div>
        </section>

        <section className="section">
          <div className="container">
            <SectionHead title="How we start" />
            <Steps items={page.steps} />
          </div>
        </section>

        <section className="section on-dark">
          <div className="container aud">
            <div>
              <h2 className="title">{page.audience.title}</h2>
              <ul className="spec__uses">
                {page.audience.items.map(([icon, t, d]) => <li key={t}><Icon name={icon} size={28} /><div><h3>{t}</h3><p>{d}</p></div></li>)}
              </ul>
            </div>
            <div className="aud__box">
              <h2>{page.tender.title}</h2>
              <p>{page.tender.text}</p>
              <a href="#demo" className="btn btn-dark" onClick={() => setMessage(page.tender.message)}>{page.tender.cta}</a>
            </div>
          </div>
        </section>

        <FAQ faqs={page.faqs}>
          <p className="section-sub"><Link className="link" to={page.blog.to}>{page.blog.label}</Link></p>
          <p className="section-sub"><Link className="link" to={other.path}>Also see: {other.name}</Link></p>
        </FAQ>

        <DemoForm key={message} service={info.name} message={message} title={page.form.title} sub={page.form.sub}
          orgLabel={page.form.org} vehiclesLabel={page.form.vehicles} />
      </main>
    </>
  )
}
