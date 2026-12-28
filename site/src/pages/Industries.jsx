import SEO from '../components/SEO'
import { breadcrumb } from '../lib/schema'
import PageHero from '../components/PageHero'
import DemoForm from '../components/DemoForm'
import { Industries as IndustryGrid, Process } from '../components/home/Sections'

export default function Industries() {
  return (
    <>
      <SEO
        title="GPS Tracking for Schools, Cities, Logistics | Trackdown"
        description="GPS tracking for logistics, school buses, municipal waste fleets, cold chain, FMCG, construction, mining, cabs, healthcare and factories."
        path="/industries"
        schemas={[breadcrumb(['Industries', '/industries'])]}
      />
      <main>
        <PageHero photo="quarry" alt="An excavator loading a tipper truck at a quarry" title="GPS tracking for the work you do"
          sub="Trucks, buses, garbage vehicles, ambulances, site machines. Each one needs a different message." />
        <IndustryGrid />
        <Process />
        <DemoForm />
      </main>
    </>
  )
}
