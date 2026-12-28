import Photo from './Photo'

/** The locate ring: the logo ring without the T. One per layout, never over a face or a number plate. */
export function Ring({ at: [x, y, size] }) {
  return (
    <svg className="ring" viewBox="0 0 100 100" style={{ left: `${x}%`, top: `${y}%`, width: `${size}%` }} aria-hidden="true">
      <path d="M94.9 34.5A47.5 47.5 0 1 1 68.6 6.3" />
      <circle cx="83.6" cy="16.4" r="4.6" />
    </svg>
  )
}

// What each photo is about: centre x, centre y and ring width, in % of a 16:9 frame.
const FOCUS = {
  highway: [60, 42, 31],
  owner: [42, 59, 15],
  fuel: [28, 34, 17],
  coldchain: [47, 60, 20],
  reefer: [55, 46, 36],
  obd: [42, 47, 18],
  quarry: [47, 63, 25],
  waste: [65, 49, 42],
  boarding: [56, 50, 14],
  school: [70, 47, 50],
}

export default function Scene({ name, alt = '', className = '', eager, sizes }) {
  const at = FOCUS[name]
  // When the frame is wider than the space, show the side that holds the subject. The ring sits above any shading.
  const frame = `scene__frame scene__frame--${at[0] < 50 ? 'left' : 'right'}`
  return (
    <div className={`scene ${className}`}>
      <div className={frame}><Photo name={name} alt={alt} eager={eager} sizes={sizes} /></div>
      <div className={`${frame} scene__top`}><Ring at={at} /></div>
    </div>
  )
}
