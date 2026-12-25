export const contact = {
  phone: '+91 79990 20688',
  tel: 'tel:+917999020688',
  whatsapp: '917999020688',
  email: 'trackdown.in@gmail.com',
  address: '304 B/S-1, Scheme No 78, Vijay Nagar, Indore, Madhya Pradesh 452010',
}

// Set `image` to a file in /public (e.g. '/products/basic.jpg') to replace the drawn illustration.
export const solutions = [
  {
    key: 'basic-gps-tracking',
    name: 'Basic GPS Tracking',
    tag: 'Live tracking',
    icon: 'pin',
    path: '/solutions/basic-gps-tracking',
    price: '₹999',
    image: null,
    desc: 'Live vehicle positions, geofences, overspeed alerts and route replay on web and mobile.',
    points: ['Location updates every 10 seconds', 'Geofence entry and exit alerts', '90-day route history'],
    chip: '10s live updates',
  },
  {
    key: 'fuel-monitoring',
    name: 'Fuel Monitoring',
    tag: 'Fuel intelligence',
    icon: 'fuel',
    path: '/solutions/fuel-monitoring',
    price: '₹1,299',
    image: null,
    desc: 'Tank-level sensing that shows refills, consumption and sudden drops that point to siphoning.',
    points: ['Wired or BLE fuel sensors', 'Refill and siphoning alerts', 'Dual-tank support'],
    chip: 'Theft alerts',
  },
  {
    key: 'temperature-monitoring',
    name: 'Temperature Monitoring',
    tag: 'Cold chain',
    icon: 'thermo',
    path: '/solutions/temperature-monitoring',
    price: '₹1,499',
    image: null,
    desc: 'Cargo temperature in real time, with breach alerts and reports for your auditors.',
    points: ['Up to 4 probes per vehicle', 'Breach alerts in under a minute', 'Downloadable trip reports'],
    chip: '-40°C to +85°C',
  },
  {
    key: 'ac-reefer-tracking',
    name: 'AC & Reefer Tracking',
    tag: 'Reefer units',
    icon: 'snow',
    path: '/solutions/ac-reefer-tracking',
    price: '₹1,699',
    image: null,
    desc: 'Know when the AC or reefer unit is running, and hear about a failure while you can still act.',
    points: ['AC on/off status log', 'Mid-route failure alerts', 'Cooling runtime reports'],
    chip: 'Failure alerts',
  },
  {
    key: 'obd-tracker',
    name: 'OBD Tracker',
    tag: 'Plug and play',
    icon: 'plug',
    path: '/solutions/obd-tracker',
    price: '₹799',
    image: null,
    desc: 'Plugs into the OBD-II port for tracking, engine diagnostics and driver behaviour, with no wiring.',
    points: ['Fits in about 60 seconds', 'RPM and fault codes', 'Driver behaviour scoring'],
    chip: 'No wiring',
  },
]

export const platformCapability = {
  key: 'platform',
  name: 'Fleet Dashboard & Reports',
  tag: 'Web + mobile',
  icon: 'chart',
  path: '/contact',
  desc: 'One screen for the whole fleet: live map, alerts, trip history and reports you can download.',
  points: ['Web dashboard, iOS and Android', 'SMS and push alerts', 'Idle, trip and speed reports'],
  chip: 'One login',
}

export const industries = [
  { icon: 'truck', name: 'Logistics & Freight', desc: 'Live trips, halts and fuel on long-haul routes' },
  { icon: 'school', name: 'School Transport', desc: 'Bus location, speed limits and route alerts' },
  { icon: 'snow', name: 'Cold Chain & Pharma', desc: 'Temperature records for sensitive cargo' },
  { icon: 'cart', name: 'FMCG Distribution', desc: 'Market coverage and delivery verification' },
  { icon: 'crane', name: 'Construction', desc: 'Equipment movement and after-hours use' },
  { icon: 'mine', name: 'Mining & Heavy Machinery', desc: 'Engine hours, geofences and idle time' },
  { icon: 'car', name: 'Taxi & Cab Fleets', desc: 'Driver behaviour and dispatch visibility' },
  { icon: 'health', name: 'Healthcare & Ambulance', desc: 'Faster dispatch and vaccine temperature' },
  { icon: 'factory', name: 'Manufacturing', desc: 'Inbound and outbound vehicle tracking' },
  { icon: 'gov', name: 'Government & Municipal', desc: 'Public and utility fleet monitoring' },
]

// Add genuine reviews here as { name, role, quote }. The section stays hidden while this is empty.
export const testimonials = []
