// The four vehicle states. Each has its own colour and its own shape, so it still reads in black and white.
export const STATUS = {
  moving: { en: 'Moving', hi: 'गाड़ी चल रही है' },
  idle: { en: 'Idle', hi: 'इंजन चालू, गाड़ी खड़ी' },
  stopped: { en: 'Stopped', hi: 'गाड़ी बंद है' },
  nosignal: { en: 'No signal', hi: 'सिग्नल नहीं है' },
}

/** The marker drawn around 0,0 with a radius of 11, for use inside a map. `heading` turns the arrow (0 is up). */
export function StatusMark({ is, heading = 45 }) {
  if (is === 'nosignal') return (
    <g>
      <circle r="10" fill="#fff" stroke="var(--nosignal)" strokeWidth="2" strokeDasharray="3.2 2.6" />
      <path d="M-3.5 -3.5L3.5 3.5M3.5 -3.5L-3.5 3.5" stroke="var(--nosignal)" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  )
  return (
    <g>
      <circle r="10.5" fill={`var(--${is})`} stroke="#fff" strokeWidth="1.5" />
      {is === 'moving' && <path d="M0 -6L4.6 5L0 2.6L-4.6 5Z" fill="#fff" transform={`rotate(${heading})`} />}
      {is === 'idle' && <path d="M-3.9 -4.5h2.7v9h-2.7zM1.2 -4.5h2.7v9h-2.7z" fill="var(--night)" />}
      {is === 'stopped' && <path d="M-3.7 -3.7h7.4v7.4h-7.4z" fill="#fff" />}
    </g>
  )
}

export default function Status({ is, size = 28, heading }) {
  return <svg width={size} height={size} viewBox="-12 -12 24 24" aria-hidden="true"><StatusMark is={is} heading={heading} /></svg>
}
