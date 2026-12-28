// Outline icons from the brand guide: one line weight, round ends, no fills.
// Product icons carry exactly one orange dot, [path, x, y], marking the thing being watched.
// Small interface icons (arrow, check, call...) have none.
const PATHS = {
  live: ['M20.1 9.56A8.6 8.6 0 1 1 16.04 4.9M12 7.4v5.1l2.6 2.1', 18.9, 5.9],
  route: ['M16 5H9.25a3.75 3.75 0 0 0 0 7.5h5.5a3.75 3.75 0 0 1 0 7.5H4', 19.2, 5],
  fuel: ['M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14M8 7h4M15 11h1.5a1.5 1.5 0 0 1 1.5 1.5V16a1.5 1.5 0 0 0 3 0V8.5L18.2 5.8', 10, 14],
  camera: ['M4.5 6.5h10A1.5 1.5 0 0 1 16 8v8a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 3 16V8a1.5 1.5 0 0 1 1.5-1.5zM16 12l5-3.5v7z', 9.5, 12],
  thermo: ['M14 13.5V5.5a2.5 2.5 0 0 0-5 0v8a4.5 4.5 0 1 0 5 0zM17.5 6H20M17.5 9.5H20M11.5 9v5', 11.5, 17],
  tyre: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7.5a4.5 4.5 0 0 0 0 9', 16, 12],
  shield: ['M12 2.5l8 3V12c0 5-3.5 8-8 9.5C7.5 20 4 17 4 12V5.5zM12 7.5v4', 12, 15.5],
  power: ['M12 3v6M17 5.8a8 8 0 1 1-10 0', 12, 13.5],
  school: ['M6 4h12a2 2 0 0 1 2 2v12H4V6a2 2 0 0 1 2-2zM4 12h16M12 4v8M7 18v2.5M17 18v2.5', 12, 15],
  person: ['M12 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20.5c.5-4 3.5-6 8-6', 17.5, 18],
  asset: ['M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9', 16, 13.8],
  fence: ['M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z', 12, 12, '3 3'],
  snow: ['M12 2.5v5.5M12 16v5.5M4 7.250l4.5 2.6M15.5 14.150l4.5 2.6M20 7.250l-4.5 2.6M8.5 14.150L4 16.750M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5', 12, 12],
  plug: ['M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0z', 12, 20.5],
  chart: ['M3 21h18M6 17v-5M12 17V8M18 17v-6', 18, 6],
  truck: ['M2 6h11v10H2zM13 9h4l4 4v3h-8M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 7.5, 11],
  bin: ['M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14', 12, 14],
  cart: ['M3 4h2l2.5 11h10L20 7H6M9 20.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM16 20.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2z', 13, 11],
  crane: ['M6 21V3l14 5H6M17 8v3M3 21h8', 17, 14.5],
  mine: ['M3 21L13 11M8 4c5-2 10 1 12 8-3-3-6-4-8-3L8 4z', 18, 18.5],
  car: ['M4 17v-5l2-6h12l2 6v5zM4 12h16M7 20v-3M17 20v-3', 12, 14.5],
  health: ['M9 3h6v6h6v6h-6v6H9v-6H3V9h6z', 12, 12],
  factory: ['M3 21V9l6 4V9l6 4V4h5v17z', 11.5, 17],
  gov: ['M3 9l9-6 9 6zM5 10v8M19 10v8M3 21h18', 12, 14.5],
  wrench: ['M14 6a4 4 0 0 1 5 5l-9 9-4-4 9-9a4 4 0 0 0-1-1zM15 3a5 5 0 0 0-6 6', 18.5, 18.5],
  signal: ['M4 20v-3M9 20v-7M14 20V9M19 20v-9', 19, 6],
  bell: ['M6 16V11a6 6 0 0 1 12 0v5l2 2H4z', 12, 21],
  phone: ['M8 2h8a1.5 1.5 0 0 1 1.5 1.5v17A1.5 1.5 0 0 1 16 22H8a1.5 1.5 0 0 1-1.5-1.5v-17A1.5 1.5 0 0 1 8 2zM11 18.5h2', 12, 10.5],
  home: ['M3 11l9-8 9 8M5 10v11h14V10', 12, 15],
  rupee: ['M6 4h11M6 9h11M6 4c8 0 8 10 0 10l7 7', 18, 15],
  scale: ['M12 7v13M6 20h12M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z', 12, 4],
  doc: ['M6 3h8l4 4v14H6zM9 11h6', 12, 16],
  lock: ['M5 11h14v10H5zM8 11V7a4 4 0 0 1 7.5-2', 12, 16],
  pin: ['M12 21.5s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z', 12, 9.5],

  search: ['M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5'],
  check: ['M20 6L9 17l-5-5'],
  arrow: ['M5 12h14M12 5l7 7-7 7'],
  chat: ['M4 5h16v11H9l-5 4zM8 10.5h8'],
  mail: ['M3 5h18v14H3zM3 6l9 7 9-7'],
  call: ['M5 3h4l2 5-3 2a14 14 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z'],
  down: ['M6 9l6 6 6-6'],
}

export default function Icon({ name, size = 20 }) {
  const [d, x, y, dash] = PATHS[name]
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} strokeDasharray={dash} />
      {x && <circle cx={x} cy={y} r="2.5" fill="var(--signal)" stroke="none" />}
    </svg>
  )
}
