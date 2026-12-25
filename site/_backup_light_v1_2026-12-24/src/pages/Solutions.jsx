import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import SolutionFinder from '../components/SolutionFinder'
import DemoForm from '../components/DemoForm'
import { Capabilities, Hardware } from '../components/home/Sections'

export default function Solutions() {
  return (
    <>
      <SEO
        title="Fleet Tracking Solutions: GPS, Fuel, Temperature, OBD | Trackdown"
        description="Compare Trackdown solutions: live GPS tracking, fuel monitoring, cold chain temperature, AC and reefer tracking and plug-and-play OBD trackers."
        path="/solutions"
      />
      <main>
        <PageHero label="Solutions" title="Fleet Tracking Solutions"
          sub="Five monitoring solutions on one dashboard. Pick what you need today and add more later." />
        <Capabilities />
        <SolutionFinder />
        <Hardware />
        <div id="demo"><DemoForm /></div>
      </main>
    </>
  )
}
