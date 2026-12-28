import SEO from '../components/SEO'
import { breadcrumb, localBusiness } from '../lib/schema'
import PageHero from '../components/PageHero'
import DemoForm from '../components/DemoForm'
import { contact } from '../data/site'

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Trackdown | Get a Free GPS Tracking Demo"
        description="Sales +91 70243 41357, support +91 79990 20688. Call, message on WhatsApp or visit us in Vijay Nagar, Indore for a free GPS tracking demo."
        path="/contact"
        schemas={[breadcrumb(['Contact', '/contact']), localBusiness]}
      />
      <main>
        <PageHero title="Talk to us" sub="Call us, send the form, or come to the office in Vijay Nagar. We speak Hindi and English.">
          <a href={contact.sales.tel} className="btn btn-dark">Sales {contact.sales.short}</a>
          <a href={contact.support.tel} className="btn btn-outline">Support {contact.support.short}</a>
        </PageHero>
        <DemoForm />
      </main>
    </>
  )
}
