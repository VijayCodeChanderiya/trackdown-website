import { Link, useLocation } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import Icon from '../components/Icon'
import { contact, featured } from '../data/site'

export default function ThankYou() {
  const { state } = useLocation()
  return (
    <>
      <SEO title="Thank You | Trackdown" description="Your enquiry has reached Trackdown." path="/thank-you" noindex />
      <main>
        <PageHero title="We have your details"
          sub="We will call you on the number you gave. If it cannot wait, call us now." />
        <section className="section">
          <div className="container thanks">
            <div className="btn-row">
              <a className="btn btn-dark" href={contact.sales.tel}><Icon name="call" size={19} /> Call {contact.sales.short}</a>
              <a className="btn btn-outline" href={state?.whatsapp || `https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={19} /> Also send on WhatsApp</a>
            </div>
            <p>While you wait, read about {featured.map((f, i) => <span key={f.key}>{i > 0 && ' or '}<Link className="link" to={f.path}>{f.name.toLowerCase()}</Link></span>)}.</p>
          </div>
        </section>
      </main>
    </>
  )
}
