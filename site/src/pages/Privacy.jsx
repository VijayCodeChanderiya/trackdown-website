import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import { contact } from '../data/site'

const parts = [
  ['What we collect', 'When you send an enquiry we receive your name, mobile number, company, city, vehicle count, the solution you picked and your message. We also note the page you wrote from and the link or advert that brought you here.'],
  ['Why we collect it', 'To call or message you about your enquiry, arrange a demo and prepare a quote. We do not sell your details.'],
  ['How it is stored', 'Enquiries are saved on our website hosting account and sent to our business email. Only the people who handle enquiries can open them.'],
  ['Stopping misuse', 'To block repeated spam, the form keeps a scrambled form of your internet address for up to one hour.'],
  ['Cookies and analytics', 'The source of your visit is kept in your browser until you close the tab. If we switch on analytics, it will use cookies to count visits, and we will update this page.'],
  ['WhatsApp, phone and other sites', 'If you contact us on WhatsApp or follow a link to another site, their own privacy terms apply.'],
  ['Vehicle tracking customers', 'Location, driver, student and resident data in the tracking system belongs to the customer who set it up. How it is used and how long it is kept is covered in the agreement with that customer.'],
  ['Your choices', `Ask us to show, correct or delete your enquiry at any time. Write to ${contact.email} or call ${contact.phone}.`],
]

export default function Privacy() {
  return (
    <>
      <SEO title="Privacy Policy | Trackdown" description="What Trackdown collects through this website, why we need it, where it is stored and how to have it corrected or deleted." path="/privacy" />
      <main>
        <PageHero label="Privacy" title="Privacy Policy" sub="Last updated: 25 December 2026" />
        <section className="section"><div className="container prose">
          {parts.map(([h, p]) => <div key={h}><h2>{h}</h2><p>{p}</p></div>)}
        </div></section>
      </main>
    </>
  )
}
