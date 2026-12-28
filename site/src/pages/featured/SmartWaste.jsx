import FeaturedPage from './FeaturedPage'
import { WasteLab } from './Labs'
import { wastePage } from '../../data/featuredPages'

export default function SmartWaste() {
  return <FeaturedPage page={wastePage} Lab={WasteLab} />
}
