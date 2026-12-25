import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import DemoForm from '../components/DemoForm'

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Trackdown | Book a Free GPS Tracking Demo"
        description="Call +91 79990 20688, message on WhatsApp or visit us in Vijay Nagar, Indore to book a free GPS tracking demo."
        path="/contact"
      />
      <main>
        <PageHero label="Contact" title="Book a Free Demo"
          sub="Send your fleet details, call us, or drop in at our Indore office." />
        <div id="demo"><DemoForm /></div>
      </main>
    </>
  )
}
