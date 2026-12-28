import FeaturedPage from './FeaturedPage'
import { BusLab } from './Labs'
import { busPage } from '../../data/featuredPages'

export default function SmartBus() {
  return <FeaturedPage page={busPage} Lab={BusLab} />
}
