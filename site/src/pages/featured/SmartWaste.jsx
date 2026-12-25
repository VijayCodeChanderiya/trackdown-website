import FeaturedPage from './FeaturedPage'
import { WasteLab } from './Labs'
import LabSection from './LabSection'
import { wastePage } from '../../data/featuredPages'

const Lab = () => <LabSection><WasteLab /></LabSection>

export default function SmartWaste() {
  return <FeaturedPage page={wastePage} Lab={Lab} />
}
