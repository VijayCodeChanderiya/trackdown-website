import { Link } from 'react-router-dom'
import Icon from './Icon'

export default function Logo({ className = '' }) {
  return (
    <Link to="/" className={`logo ${className}`} aria-label="Trackdown home">
      <span className="logo__mark"><Icon name="pin" size={20} stroke={2.2} /></span>
      <span className="logo__text">
        <strong>TRACK<em>DOWN</em></strong>
        <small>GPS FLEET TRACKING</small>
      </span>
    </Link>
  )
}
