import SEO from '../components/SEO'
import { breadcrumb } from '../lib/schema'
import PageHero from '../components/PageHero'
import SolutionFinder from '../components/SolutionFinder'
import SolutionLab from '../components/SolutionLab'
import DemoForm from '../components/DemoForm'
import { Spotlight, Capabilities, Modules, Tracked } from '../components/home/Sections'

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
        <PageHero photo="fuel" alt="A technician fitting a fuel sensor into a truck’s diesel tank" title="Devices and software for your fleet"
          sub="Live tracking, diesel, temperature, garbage vehicles and school buses, on one screen. Take only what you need today." />
        <Spotlight />
        <Capabilities />
        <SolutionLab />
        <SolutionFinder />
        <Modules />
        <Tracked />
        <DemoForm />
      </main>
    </>
  )
}
