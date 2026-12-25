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
        <PageHero label="Enquiry received" title="Thank You. We Have Your Details."
          sub="Our team will call you on the number you gave. If it is urgent, call or message us now." />
        <section className="section">
          <div className="container thanks">
            <div className="thanks__actions">
              <a className="btn btn-primary" href={contact.tel}><Icon name="call" size={17} /> Call {contact.phone}</a>
              <a className="btn btn-outline" href={state?.whatsapp || `https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={17} /> Also send on WhatsApp</a>
            </div>
            <p>While you wait: {featured.map((f, i) => <span key={f.key}>{i > 0 && ' or '}<Link to={f.path}>{f.name}</Link></span>)}</p>
          </div>
        </section>
      </main>
    </>
  )
}
