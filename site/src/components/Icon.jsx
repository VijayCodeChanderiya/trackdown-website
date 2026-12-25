const PATHS = {
  pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  fuel: 'M4 21V5a2 2 0 012-2h6a2 2 0 012 2v16M3 21h12M4 10h10M14 8l4 3v7a1.5 1.5 0 003 0V9l-3-3',
  thermo: 'M14 14.8V5a2 2 0 10-4 0v9.8a4 4 0 104 0zM12 9v8',
  snow: 'M12 2v20M4 7l16 10M20 7L4 17M9 4l3 3 3-3M9 20l3-3 3 3',
  plug: 'M9 2v6M15 2v6M6 8h12v3a6 6 0 01-12 0V8zM12 17v5',
  chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2',
  truck: 'M2 6h11v10H2zM13 9h4l4 4v3h-8M7 18a2 2 0 100-4 2 2 0 000 4zM17 18a2 2 0 100-4 2 2 0 000 4z',
  school: 'M3 9l9-5 9 5-9 5-9-5zM7 12v5c3 2 7 2 10 0v-5',
  cart: 'M3 4h2l2.5 11h10L20 7H6M9 20a1 1 0 100-2 1 1 0 000 2zM17 20a1 1 0 100-2 1 1 0 000 2z',
  crane: 'M6 21V3l14 5H6M17 8v6m-2 0h4M3 21h8',
  mine: 'M3 21L13 11M8 4c5-2 10 1 12 8-3-3-6-4-8-3l-4-5z',
  car: 'M4 16v-4l2-5h12l2 5v4zM4 12h16M7 19v-3M17 19v-3',
  health: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
  factory: 'M3 21V9l6 4V9l6 4V4h5v17zM7 17h2M13 17h2',
  gov: 'M3 9l9-6 9 6H3zM5 10v8M10 10v8M14 10v8M19 10v8M3 21h18',
  wrench: 'M14 6a4 4 0 015 5l-9 9-4-4 9-9a4 4 0 00-1-1zM15 3a5 5 0 00-6 6',
  unlock: 'M5 11h14v10H5zM8 11V7a4 4 0 017.5-2',
  signal: 'M4 20v-3M9 20v-7M14 20v-11M19 20V4',
  bell: 'M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4',
  phone: 'M7 2h10v20H7zM11 18h2',
  chat: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5',
  home: 'M3 11l9-8 9 8M5 10v11h14V10',
  rupee: 'M7 4h11M7 9h11M7 4c8 0 8 10 0 10l8 7',
  search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5',
  check: 'M20 6L9 17l-5-5',
  arrow: 'M5 12h14M12 5l7 7-7 7',
  left: 'M19 12H5M12 19l-7-7 7-7',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  call: 'M5 3h4l2 5-3 2a14 14 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z',
  down: 'M6 9l6 6 6-6',
  recycle: 'M7 7l5-4 5 4M12 3v7M4 14l1 6 6-1M5 20l5-6M20 14l-1 6-6-1M19 20l-5-6',
  camera: 'M3 7h12v10H3zM15 11l6-3v8l-6-3',
  shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4',
  route: 'M6 20a2 2 0 100-4 2 2 0 000 4zM18 8a2 2 0 100-4 2 2 0 000 4zM8 18h7a3 3 0 000-6H9a3 3 0 010-6h7',
  tyre: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 15a3 3 0 100-6 3 3 0 000 6zM12 3v6M12 15v6M3 12h6M15 12h6',
  scale: 'M12 4v16M6 20h12M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z',
}

export default function Icon({ name, size = 20, stroke = 1.8 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}
