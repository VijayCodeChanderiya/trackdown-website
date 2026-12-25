import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import DemoForm from '../components/DemoForm'
import { Industries as IndustryGrid, Process } from '../components/home/Sections'

export default function Industries() {
  return (
    <>
      <SEO
        title="GPS Tracking by Industry: Logistics, Schools, Cold Chain | Trackdown"
        description="GPS fleet tracking for logistics, school transport, cold chain, FMCG, construction, mining, cab fleets, healthcare, manufacturing and government."
        path="/industries"
      />
      <main>
        <PageHero label="Industries" title="GPS Tracking for Your Industry"
          sub="Different fleets watch for different things. Here is where Trackdown is put to work." />
        <IndustryGrid />
        <Process />
        <div id="demo"><DemoForm /></div>
      </main>
    </>
  )
}
