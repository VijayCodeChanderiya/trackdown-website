import FeaturedPage from './FeaturedPage'
import { BusLab } from './Labs'
import LabSection from './LabSection'
import { busPage } from '../../data/featuredPages'

const Lab = () => <LabSection><BusLab /></LabSection>

export default function SmartBus() {
  return <FeaturedPage page={busPage} Lab={Lab} />
}
