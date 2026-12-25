import SEO from '../components/SEO'
import { breadcrumb, localBusiness } from '../lib/schema'
import PageHero from '../components/PageHero'
import DemoForm from '../components/DemoForm'
import Photo from '../components/Photo'
import { WhyUs, Process } from '../components/home/Sections'

export default function About() {
  return (
    <>
      <SEO
        title="About Trackdown | GPS Fleet Tracking Company in Indore"
        description="Trackdown is a GPS vehicle tracking and fleet monitoring business based in Vijay Nagar, Indore, serving fleets across India."
        path="/about"
        schemas={[breadcrumb(['About', '/about']), localBusiness]}
      />
      <main>
        <PageHero photo="highway" label="About Us" title="Fleet Tracking From Indore"
          sub="We fit GPS trackers and sensors, and give fleet owners one clear view of their vehicles." />
        <section className="section">
          <div className="container platform">
            <div>
              <span className="label">What We Do</span>
              <h2 className="section-title">Less Guesswork for Fleet Owners</h2>
              <p className="section-sub">Most fleet losses are hard to see: a long halt, a detour, fuel that goes missing, a reefer unit that stops at night. Trackdown records them and alerts you, so you can act on facts instead of phone calls to drivers.</p>
            </div>
            <Photo name="owner" alt="A fleet owner checking a phone in a truck yard at sunset" sizes="(max-width: 1024px) 100vw, 576px" className="about-photo" />
          </div>
        </section>
        <WhyUs />
        <Process />
        <div id="demo"><DemoForm /></div>
      </main>
    </>
  )
}
