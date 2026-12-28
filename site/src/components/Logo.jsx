import { Link } from 'react-router-dom'
import { DOT, MARK, WORD } from './logoPaths'

/** The primary logo. It takes the text colour (navy on light, white on dark); the dot is always orange. */
export default function Logo({ className = '' }) {
  return (
    <Link to="/" className={`logo ${className}`} aria-label="Trackdown home">
      <svg viewBox="0 0 360 48" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d={MARK + WORD} />
        <circle {...DOT} fill="var(--signal)" />
      </svg>
    </Link>
  )
}
