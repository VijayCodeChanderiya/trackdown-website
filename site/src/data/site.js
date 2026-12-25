export const contact = {
  phone: '+91 79990 20688',
  tel: 'tel:+917999020688',
  whatsapp: '917999020688',
  email: 'trackdown.in@gmail.com',
  address: '304 B/S-1, Scheme No 78, Vijay Nagar, Indore, Madhya Pradesh 452010',
}

// Paste the GA4 id (G-XXXXXXX) here to switch analytics on. Nothing loads while it is empty.
export const analyticsId = ''

// The two highlighted solutions. Full page content is in featuredPages.js.
export const featured = [
  {
    key: 'smart-waste-management',
    name: 'Smart Waste Management',
    tag: 'Municipal & contractors',
    icon: 'recycle',
    theme: 'waste',
    path: '/solutions/smart-waste-management',
    photo: 'waste',
    alt: 'Two sanitation workers emptying a bin into a green collection truck in a residential lane',
    desc: 'Follow garbage vehicles live and get proof of every pickup, ward by ward.',
    points: ['Photo, QR or RFID proof of pickup', 'Missed-point alerts the same day', 'Reports by zone, ward and contractor'],
    cta: 'See smart waste',
  },
  {
    key: 'smart-school-bus',
    name: 'Smart School Bus',
    tag: 'Schools & bus operators',
    icon: 'school',
    theme: 'bus',
    path: '/solutions/smart-school-bus',
    photo: 'boarding',
    alt: 'A bus attendant scanning cards as children in uniform board a yellow school bus',
    desc: 'Parents see the bus on their phone, and the school knows who boarded.',
    points: ['Parent app with arrival alerts', 'RFID, QR or biometric attendance', 'SOS, route planning and driver reports'],
    cta: 'See school bus',
  },
]

// Extra modules of the platform that can be added to any plan, subject to vehicle and device.
export const extraModules = [
  ['camera', 'Video telematics', 'Road, cabin, side and rear cameras with live view and recorded clips.'],
  ['shield', 'Driver assistance (ADAS)', 'Warnings for lane drift, pedestrians and a vehicle too close ahead.'],
  ['route', 'Route planning', 'Shorter routes that consider stops, deadlines and vehicle capacity.'],
  ['check', 'Jobs and checkpoints', 'Assign trips and see which stops were visited, late or missed.'],
  ['tyre', 'Tyre management', 'Pressure, temperature, rotation and cost for each tyre.'],
  ['wrench', 'Maintenance reminders', 'Servicing by distance, engine hours or date, before a breakdown.'],
  ['rupee', 'Expense records', 'Fuel, tyres, tolls, repairs and salaries against each vehicle.'],
  ['phone', 'Vehicle inspection', 'Paperless checks before and after a trip, with faults reported.'],
  ['chart', 'Driver scorecards', 'Speeding, braking and idling turned into a simple rating.'],
  ['unlock', 'Engine immobiliser', 'Stop unauthorised starts on supported vehicles.'],
  ['bell', 'SOS button', 'The driver presses once, and your team gets the location.'],
  ['pin', 'Parking guard', 'An alert if a parked vehicle is moved or opened.'],
]

// `photo` is the name of an image in /public/media (see components/Photo.jsx).
export const solutions = [
  {
    key: 'basic-gps-tracking',
    name: 'Basic GPS Tracking',
    tag: 'Live tracking',
    icon: 'pin',
    path: '/solutions/basic-gps-tracking',
    price: '₹999',
    photo: 'owner',
    alt: 'A fleet owner checking vehicles on a phone in a truck yard',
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
    photo: 'fuel',
    alt: 'A fuel level sensor being fitted into a truck diesel tank',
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
    photo: 'coldchain',
    alt: 'Insulated boxes and milk crates being loaded into a refrigerated truck',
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
    photo: 'reefer',
    alt: 'A refrigerated truck with a roof cooling unit parked at a dhaba at night',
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
    photo: 'obd',
    alt: 'A small tracker being plugged into the OBD-II port under a car dashboard',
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
  { icon: 'truck', name: 'Logistics & Freight', photo: 'highway', alt: 'A cargo truck on an Indian national highway at sunset', desc: 'Live trips, halts and fuel on long-haul routes' },
  { icon: 'school', name: 'School Transport', to: '/solutions/smart-school-bus', photo: 'school', alt: 'Children in uniform boarding a yellow school bus with an attendant', desc: 'Bus location, speed limits and route alerts' },
  { icon: 'snow', name: 'Cold Chain & Pharma', photo: 'coldchain', alt: 'Insulated boxes being loaded into a refrigerated truck', desc: 'Temperature records for sensitive cargo' },
  { icon: 'cart', name: 'FMCG Distribution', desc: 'Market coverage and delivery verification' },
  { icon: 'crane', name: 'Construction', photo: 'quarry', alt: 'An excavator loading a tipper truck at a quarry', desc: 'Equipment movement and after-hours use' },
  { icon: 'mine', name: 'Mining & Heavy Machinery', desc: 'Engine hours, geofences and idle time' },
  { icon: 'car', name: 'Taxi & Cab Fleets', desc: 'Driver behaviour and dispatch visibility' },
  { icon: 'health', name: 'Healthcare & Ambulance', desc: 'Faster dispatch and vaccine temperature' },
  { icon: 'factory', name: 'Manufacturing', desc: 'Inbound and outbound vehicle tracking' },
  { icon: 'gov', name: 'Municipal & Waste Collection', to: '/solutions/smart-waste-management', desc: 'Garbage vehicles, wards and proof of pickup' },
]

// Add genuine reviews here as { name, role, quote }. The section stays hidden while this is empty.
export const testimonials = []
