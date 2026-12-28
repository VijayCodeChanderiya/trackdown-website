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
        description="Trackdown, a Velox Enterprises company, fits GPS devices and runs fleet software from Vijay Nagar, Indore, for fleets across India."
        path="/about"
        schemas={[breadcrumb(['About', '/about']), localBusiness]}
      />
      <main>
        <PageHero photo="highway" alt="A cargo truck on an Indian national highway at sunset" title="Where is the vehicle? We know."
          sub="We fit the device, run the software and pick up the phone when something looks wrong." />
        <section className="section">
          <div className="container about">
            <div>
              <h2 className="title">Fleet tracking, from Indore</h2>
              <p className="section-sub">Trackdown, a Velox Enterprises company, works from Vijay Nagar in Indore. We put GPS devices and sensors in trucks, buses, garbage vehicles, vans and site machines.</p>
              <p className="section-sub">Most losses in a fleet are quiet: a long halt, a different road, diesel that goes at night, a cooling unit someone switched off. We tell you while you can still do something about it.</p>
            </div>
            <div className="scene"><div className="scene__frame"><Photo name="owner" alt="A fleet owner checking a phone in a truck yard at sunset" sizes="(max-width: 1024px) 100vw, 700px" /></div></div>
          </div>
        </section>
        <WhyUs />
        <Process />
        <DemoForm />
      </main>
    </>
  )
}
