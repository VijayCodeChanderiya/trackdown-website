import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import DemoForm from '../components/DemoForm'
import { WhyUs, Process, SectionHead } from '../components/home/Sections'

export default function About() {
  return (
    <>
      <SEO
        title="About Trackdown | GPS Fleet Tracking Company in Indore"
        description="Trackdown is a GPS vehicle tracking and fleet monitoring business based in Vijay Nagar, Indore, serving fleets across India."
        path="/about"
      />
      <main>
        <PageHero label="About Us" title="Fleet Tracking From Indore"
          sub="We fit GPS trackers and sensors, and give fleet owners one clear view of their vehicles." />
        <section className="section">
          <div className="container">
            <SectionHead label="What We Do" title="Less Guesswork for Fleet Owners"
              sub="Most fleet losses are hard to see: a long halt, a detour, fuel that goes missing, a reefer unit that stops at night. Trackdown records them and alerts you, so you can act on facts instead of phone calls to drivers." />
          </div>
        </section>
        <WhyUs />
        <Process />
        <div id="demo"><DemoForm /></div>
      </main>
    </>
  )
}
