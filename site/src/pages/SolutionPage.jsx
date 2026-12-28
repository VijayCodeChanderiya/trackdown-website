import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import SolutionLab from '../components/SolutionLab'
import ROICalculator from '../components/ROICalculator'
import FAQ from '../components/FAQ'
import DemoForm from '../components/DemoForm'
import { Steps } from '../components/home/Sections'
import { solutions } from '../data/site'
import { solutionPages } from '../data/solutionPages'
import { breadcrumb, faqSchema, ORG } from '../lib/schema'
import './SolutionPage.css'

export function Stats({ items }) {
  return <ul className="stats container">{items.map(([value, label]) => <li key={label}><strong className="num">{value}</strong>{label}</li>)}</ul>
}

/** One page for each of the five standard solutions. `id` is the solution key in site.js. */
export default function SolutionPage({ id }) {
  const info = solutions.find(s => s.key === id)
  const page = solutionPages[id]
  const product = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    ...page.product,
    image: `https://trackdown.in/media/${info.photo}-1280.webp`,
    brand: { '@type': 'Brand', name: 'Trackdown' },
    offers: {
      '@type': 'Offer', priceCurrency: 'INR', price: info.price.replace(/\D/g, ''), unitText: 'per vehicle per month',
      availability: 'https://schema.org/InStock', url: `https://trackdown.in${info.path}`, seller: ORG,
    },
  }

  return (
    <>
      <SEO {...page.seo} path={info.path}
        schemas={[product, breadcrumb(['Solutions', '/solutions'], [info.name, info.path]), faqSchema(page.faqs)]} />
      <main>
        <PageHero photo={info.photo} alt={info.alt} title={page.h1} sub={page.sub} crumbs={[['Solutions', '/solutions'], [info.name]]}
          note={`From ${info.price} a month per vehicle, without GST.`}>
          <a href="#demo" className="btn btn-primary">Get a demo</a>
          <a href="#try" className="btn btn-outline">Try it here</a>
        </PageHero>
        <Stats items={page.stats} />
        <SolutionLab only={id} />

        <section className="section section--alt" id="features">
          <div className="container">
            <h2 className="title section-head">{page.featuresTitle}</h2>
            <ul className="mods">
              {page.features.map(([icon, t, d]) => <li key={t}><Icon name={icon} size={32} /><div><h3>{t}</h3><p>{d}</p></div></li>)}
            </ul>
          </div>
        </section>

        {page.compare && (
          <section className="section" id="compare">
            <div className="container">
              <h2 className="title section-head">{page.compare.title}</h2>
              <div className="sheet sheet--wide">
                <table>
                  <thead><tr>{page.compare.heads.map(h => (h ? <th key={h} scope="col">{h}</th> : <td key="blank" />))}</tr></thead>
                  <tbody>{page.compare.rows.map(([k, ...v]) => <tr key={k}><th scope="row">{k}</th>{v.map(c => <td key={c}>{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        <section className={`section${page.compare ? ' section--alt' : ''}`}>
          <div className="container">
            <h2 className="title section-head">How it starts</h2>
            <Steps items={page.steps} />
          </div>
        </section>

        <section className="section on-dark">
          <div className="container spec">
            <div>
              <h2 className="title">{page.usesTitle}</h2>
              <ul className="spec__uses">
                {page.uses.map(([icon, t, d]) => <li key={t}><Icon name={icon} size={28} /><div><h3>{t}</h3><p>{d}</p></div></li>)}
              </ul>
            </div>
            <div className="sheet">
              <h2>Details</h2>
              <table><tbody>{page.specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
            </div>
          </div>
        </section>

        {page.roi && <ROICalculator />}
        <FAQ faqs={page.faqs}>
          <p className="section-sub"><Link className="link" to={page.blog[0]}>{page.blog[1]}</Link></p>
        </FAQ>
        <DemoForm service={info.name} />
      </main>
    </>
  )
}
