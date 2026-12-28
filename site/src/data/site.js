const line = n => ({ phone: `+91 ${n}`, short: n, tel: `tel:+91${n.replace(' ', '')}` })

export const contact = {
  sales: line('70243 41357'),
  support: line('79990 20688'),
  whatsapp: '917999020688', // the number that already has WhatsApp
  email: 'trackdown.in@gmail.com',
  address: '304 B/S-1, Scheme No 78, Vijay Nagar, Indore, Madhya Pradesh 452010',
}

// Paste the GA4 id (G-XXXXXXX) here to switch analytics on. Nothing loads while it is empty.
export const analyticsId = ''

// The two highlighted solutions. Full page content is in featuredPages.js.
export const featured = [
  {
    key: 'smart-waste-management',
    name: 'Smart waste management',
    tag: 'For cities and contractors',
    icon: 'bin',
    path: '/solutions/smart-waste-management',
    photo: 'waste',
    alt: 'Two sanitation workers emptying a bin into a green collection truck in a residential lane',
    desc: 'See every garbage vehicle live, and get proof of each pickup, ward by ward.',
    points: ['Photo, QR or RFID proof at each point', 'Missed points known the same day', 'Reports by zone, ward and contractor'],
    cta: 'See how a ward runs',
  },
  {
    key: 'smart-school-bus',
    name: 'Smart school bus',
    tag: 'For schools and bus operators',
    icon: 'school',
    path: '/solutions/smart-school-bus',
    photo: 'boarding',
    alt: 'A bus attendant scanning cards as children in uniform board a yellow school bus',
    desc: 'Parents see the bus on their phone. The school knows who got on.',
    points: ['Parent app with a “bus is near” alert', 'Attendance by card, QR or fingerprint', 'SOS button, route planning and driver reports'],
    cta: 'See the parent app',
  },
]

// Extra modules of the platform that can be added to any plan, subject to vehicle and device.
export const extraModules = [
  ['camera', 'Video telematics', 'Road, cabin, side and rear cameras, live and recorded.'],
  ['shield', 'Driver assistance (ADAS)', 'Warns the driver about lane drift, pedestrians and a vehicle too close ahead.'],
  ['route', 'Route planning', 'Shorter routes that fit your stops, deadlines and load.'],
  ['asset', 'Jobs and checkpoints', 'Give out trips and see which stops were done, late or missed.'],
  ['tyre', 'Tyre care', 'Pressure, temperature, rotation and cost of each tyre.'],
  ['wrench', 'Service reminders', 'By distance, engine hours or date, before a breakdown.'],
  ['rupee', 'Expense records', 'Diesel, tyres, tolls, repairs and salaries against each vehicle.'],
  ['doc', 'Vehicle inspection', 'Checks before and after a trip, without paper.'],
  ['person', 'Driver scorecard', 'Speeding, braking and idling in one simple score.'],
  ['power', 'Engine cut off', 'Stop a vehicle from being started without permission, where the vehicle allows it.'],
  ['bell', 'SOS button', 'The driver presses once and your team gets the location.'],
  ['pin', 'Parking guard', 'An alert if a parked vehicle is moved.'],
]

// `photo` is the name of an image in /public/media (see components/Photo.jsx).
export const solutions = [
  {
    key: 'basic-gps-tracking',
    name: 'Live GPS tracking',
    icon: 'live',
    path: '/solutions/basic-gps-tracking',
    price: '₹999',
    photo: 'owner',
    alt: 'A fleet owner checking vehicles on a phone in a truck yard',
    desc: 'Where the vehicle is, how fast it is going, and where it has been.',
    points: ['Position every 10 seconds while moving', 'Alert when it enters or leaves a place', '90 days of route history'],
  },
  {
    key: 'fuel-monitoring',
    name: 'Fuel monitoring',
    icon: 'fuel',
    path: '/solutions/fuel-monitoring',
    price: '₹1,299',
    photo: 'fuel',
    alt: 'A fuel level sensor being fitted into a truck diesel tank',
    desc: 'Every litre in and every litre out, with an alert when diesel drops.',
    points: ['Wired or wireless tank sensor', 'Alert on a refill or a sudden drop', 'Works with two tanks'],
  },
  {
    key: 'temperature-monitoring',
    name: 'Temperature monitoring',
    icon: 'thermo',
    path: '/solutions/temperature-monitoring',
    price: '₹1,499',
    photo: 'coldchain',
    alt: 'Insulated boxes and milk crates being loaded into a refrigerated truck',
    desc: 'Cargo temperature on every trip, and a call for help before it spoils.',
    points: ['Up to 4 sensors in one vehicle', 'Alert in under a minute', 'A report for every trip'],
  },
  {
    key: 'ac-reefer-tracking',
    name: 'AC and reefer tracking',
    icon: 'snow',
    path: '/solutions/ac-reefer-tracking',
    price: '₹1,699',
    photo: 'reefer',
    alt: 'A refrigerated truck with a roof cooling unit parked at a dhaba at night',
    desc: 'Know when the cooling unit is running, and when someone switched it off.',
    points: ['On and off times with location', 'Alert when it stops on the road', 'Running hours for servicing'],
  },
  {
    key: 'obd-tracker',
    name: 'OBD tracker',
    icon: 'plug',
    path: '/solutions/obd-tracker',
    price: '₹799',
    photo: 'obd',
    alt: 'A small tracker being plugged into the OBD-II port under a car dashboard',
    desc: 'Plugs into the car. No wiring. Shows location, engine faults and driving.',
    points: ['Plug it in yourself', 'RPM and fault codes', 'A driving score for each trip'],
  },
]

export const industries = [
  { icon: 'truck', name: 'Transport and logistics', photo: 'highway', alt: 'A cargo truck on an Indian national highway at sunset', desc: 'Live trips, halts and diesel on long routes' },
  { icon: 'school', name: 'School transport', to: '/solutions/smart-school-bus', photo: 'school', alt: 'Children in uniform boarding a yellow school bus with an attendant', desc: 'Bus location, speed limit and parent alerts' },
  { icon: 'snow', name: 'Cold chain and pharma', photo: 'coldchain', alt: 'Insulated boxes being loaded into a refrigerated truck', desc: 'A temperature record for every load' },
  { icon: 'cart', name: 'FMCG distribution', desc: 'Which shops the van reached, and when' },
  { icon: 'crane', name: 'Construction', photo: 'quarry', alt: 'An excavator loading a tipper truck at a quarry', desc: 'Where the machine is, and who used it after hours' },
  { icon: 'mine', name: 'Mining and heavy machines', desc: 'Engine hours, site limits and idle time' },
  { icon: 'car', name: 'Taxis and cabs', desc: 'The nearest cab, and how it is driven' },
  { icon: 'health', name: 'Hospitals and ambulances', desc: 'The nearest ambulance, and vaccine temperature' },
  { icon: 'factory', name: 'Factories', desc: 'Inbound and outbound vehicles at the gate' },
  { icon: 'gov', name: 'Municipal bodies', to: '/solutions/smart-waste-management', desc: 'Garbage vehicles, wards and proof of pickup' },
]

// Add genuine reviews here as { name, role, quote }. The section stays hidden while this is empty.
export const testimonials = []
