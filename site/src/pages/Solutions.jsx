import SEO from '../components/SEO'
import { breadcrumb } from '../lib/schema'
import PageHero from '../components/PageHero'
import SolutionFinder from '../components/SolutionFinder'
import SolutionLab from '../components/SolutionLab'
import DemoForm from '../components/DemoForm'
import { Spotlight, Capabilities, Modules, Tracked, Hardware } from '../components/home/Sections'

export default function Solutions() {
  return (
    <>
      <SEO
        title="Fleet, Waste and School Bus Tracking Solutions | Trackdown"
        description="Compare Trackdown solutions: smart waste management, school bus tracking, live GPS, fuel, cold chain temperature, reefer and OBD trackers."
        path="/solutions"
        schemas={[breadcrumb(['Solutions', '/solutions'])]}
      />
      <main>
        <PageHero photo="fuel" label="Solutions" title="Fleet Tracking Solutions"
          sub="Smart waste, school bus, fuel, temperature and live tracking on one platform. Start with what you need today." />
        <Spotlight />
        <Capabilities />
        <SolutionLab />
        <SolutionFinder />
        <Modules />
        <Tracked />
        <Hardware />
        <div id="demo"><DemoForm /></div>
      </main>
    </>
  )
}
