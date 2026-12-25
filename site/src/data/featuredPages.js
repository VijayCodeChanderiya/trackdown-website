// Full content for the two highlighted solution pages. The short card versions live in site.js.
// Legal points were checked against the sources listed in each `law.sources`.

const PIB = 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jan/doc2026129773501.pdf'

export const wastePage = {
  key: 'smart-waste-management',
  theme: 'waste',
  photo: 'waste',
  ogImage: 'https://trackdown.in/og-waste.jpg',
  badge: 'For municipalities and waste contractors',
  h1: 'Smart Waste Management With GPS and Proof of Pickup',
  sub: 'See every garbage vehicle live, get proof that each point was collected, and know which ward was missed while there is still time to send someone back.',
  seo: {
    title: 'Smart Waste Management & Garbage Truck GPS | Trackdown',
    description: 'Track garbage vehicles live, prove every pickup by photo, QR or RFID, and see missed points by ward. For municipalities and waste contractors in India.',
  },
  stats: [
    ['3', 'Kinds of pickup proof: photo, QR, RFID'],
    ['4', 'Levels of access: state, city, zone, ward'],
    ['Live', 'Missed and late point alerts'],
  ],
  law: {
    label: 'Why now',
    title: 'Tracking Garbage Vehicles Is Now in the Rules',
    intro: 'The Solid Waste Management Rules, 2026 came into force on 1 April 2026. Two clauses speak directly about your vehicles.',
    items: [
      { tag: 'Rule 8(h)(ix)', title: 'Cities above 50,000 people', text: 'The fleet used to collect and transport waste must be fitted with tracking devices. The rule can be extended to smaller local bodies too.' },
      { tag: 'Rule 39(34)', title: 'Cities above 5 lakh people', text: 'Urban local bodies must set up a central control room that follows collection vehicles by GPS, on the timeline in Schedule I.' },
      { tag: 'Rule 17', title: 'Cost of not complying', text: 'Environmental compensation can be charged on the polluter-pays principle to those who do not comply.' },
    ],
    note: 'This is a plain-language summary, not legal advice. Read the notified rules before you decide.',
    sources: [{ label: 'Solid Waste Management Rules, 2026 (Gazette, PIB)', href: PIB }],
  },
  roles: {
    title: 'One System, Three Kinds of Users',
    sub: 'Each person sees only what they need for their part of the job.',
    items: [
      { icon: 'chart', name: 'Control room and officers', text: 'Watch the whole city or one ward.', points: ['Live map of vehicles and points', 'Missed, late and completed rounds', 'Reports by zone, ward and contractor'] },
      { icon: 'phone', name: 'Collection crew', text: 'A simple phone app for the vehicle.', points: ['Today’s route and points', 'Photo, QR or RFID proof at each point', 'No paper register at the end of the shift'] },
      { icon: 'home', name: 'Residents', text: 'A direct line for complaints.', points: ['Report a missed pickup', 'Rate the service', 'Complaints reach the right ward'] },
    ],
  },
  blocks: [
    {
      art: 'proof', label: 'Proof of pickup', title: 'Know It Was Collected, Not Just Visited',
      text: 'A vehicle passing a lane does not prove that the bin was emptied. The crew confirms each point, and the record carries the time and place.',
      points: ['Photo of the emptied bin', 'QR code or RFID tag scanned at the point', 'A round closes only when every point is covered'],
    },
    {
      art: 'jobs', label: 'Round reports', title: 'Planned Round Against Actual Round',
      text: 'The day’s summary shows what was meant to happen beside what did, so review meetings start with facts.',
      points: ['Planned and actual start time', 'Share of points and distance completed', 'Missed-point penalties set area by area'],
    },
    {
      art: 'wards', label: 'Zones and wards', title: 'Built Around How a City Is Run',
      text: 'Access follows your structure. A ward supervisor sees one ward, a zone officer sees several, and the head office sees everything.',
      points: ['State, city, zone and ward levels', 'Separate view for each contractor', 'Month-on-month comparison of missed points'],
    },
  ],
  modules: [
    ['pin', 'Live map and replay', 'Follow each vehicle now, or play back yesterday’s round.'],
    ['gov', 'Dump yard and transfer station', 'See which vehicles are inside, and when each one came and left.'],
    ['scale', 'Weighbridge link', 'Record collected weight for industrial and bulk waste where a compatible scale is in place.'],
    ['bell', 'Halt and route alerts', 'Hear about long halts, detours and late starts as they happen.'],
    ['fuel', 'Fuel and refills', 'Compare diesel used with distance and refills for each vehicle.'],
    ['wrench', 'Service reminders', 'Plan servicing by distance, engine hours or date.'],
  ],
  audience: {
    title: 'Who It Is For',
    items: [
      ['gov', 'Municipal bodies', 'Nagar nigam, nagar palika and nagar parishad fleets.'],
      ['truck', 'Collection contractors', 'Show completed work with records when you raise a bill.'],
      ['factory', 'Industrial waste', 'Track loads and weights from the plant to the disposal site.'],
      ['health', 'Medical waste', 'Keep a clear trail from hospital to treatment facility.'],
    ],
  },
  check: {
    title: 'Is Your Fleet Ready?',
    sub: 'Tick what you already have. We will list the gaps.',
    items: [
      ['Every collection and transport vehicle has a working tracker', 'Rule 8(h)(ix), cities above 50,000'],
      ['A control room can see the vehicles live', 'Rule 39(34), cities above 5 lakh'],
      ['Vehicles have separate wet and dry compartments', 'Rule 8(h)(iv)'],
      ['Each pickup has proof, not just a vehicle trail', 'Good practice'],
      ['Missed points are known the same day', 'Good practice'],
      ['Residents’ complaints are recorded and closed', 'Rule 39(35)'],
    ],
    lead: 'Waste fleet readiness check. We still need:',
    done: 'You have the basics covered. We can still show you how the reports look.',
  },
  steps: [
    ['Map the wards', 'We load your wards, routes and collection points from your existing list.'],
    ['Fit the vehicles', 'Trackers go on the vehicles, and QR or RFID tags at the points you choose.'],
    ['Start with one ward', 'Run a single ward first, fix what is wrong, then agree the city plan.'],
    ['Roll out and train', 'Crews and supervisors are trained, and reports go live zone by zone.'],
  ],
  tender: {
    title: 'Working on a Tender or a Bid?',
    text: 'Send us the scope. We will mark what we can meet, what needs a partner and what we cannot do, before you commit.',
    cta: 'Send the tender scope',
    message: 'We are working on a waste vehicle tracking tender and want to check the scope with you.',
  },
  faqs: [
    { q: 'Is GPS mandatory on garbage collection vehicles in India?', a: 'Rule 8(h)(ix) of the Solid Waste Management Rules, 2026 asks for tracking devices on the collection and transport fleet in cities with more than 50,000 people. It may be extended to smaller local bodies where needed. The rules came into force on 1 April 2026.' },
    { q: 'How does the system prove that waste was collected?', a: 'The crew takes a photo of the emptied bin, or scans a QR code or RFID tag fixed at the point. The entry is saved with time and location, so the office can check it later.' },
    { q: 'Can we start with a single ward?', a: 'Yes, and we recommend it. One ward shows you route problems, network gaps and training needs before you spend on the whole city.' },
    { q: 'Does it work with our existing vehicles?', a: 'Trackers can be fitted to tippers, compactors, tractors and e-vehicles. We check your vehicle list first and confirm what each one needs.' },
    { q: 'Can a contractor and the municipality both use it?', a: 'Yes. The contractor can manage its own vehicles and crews, while the municipality sees the results for its wards.' },
    { q: 'What does it cost?', a: 'The price depends on the number of vehicles, collection points and the kind of proof you want. Share your ward and vehicle count and we will send a written quote.' },
  ],
  form: { title: 'Get a Ward-Level Demo', sub: 'Tell us your city and vehicle count. We will show the system with a ward like yours.', org: 'Organisation', vehicles: 'Number of vehicles' },
  blog: { to: '/blog/swm-rules-2026-gps-tracking-garbage-vehicles', label: 'Read: SWM Rules 2026 and GPS on garbage vehicles' },
}

export const busPage = {
  key: 'smart-school-bus',
  theme: 'bus',
  photo: 'boarding',
  ogImage: 'https://trackdown.in/og-boarding.jpg',
  badge: 'For schools, colleges and bus operators',
  h1: 'School Bus Tracking With a Parent App',
  sub: 'Parents see the bus and get an alert before it arrives. The school knows who boarded, which bus is late and how it is being driven.',
  seo: {
    title: 'School Bus Tracking System With Parent App | Trackdown',
    description: 'GPS school bus tracking with a parent app, boarding attendance, SOS and route planning. For schools and bus operators in Indore and across India.',
  },
  stats: [
    ['3', 'Apps: school, driver and parent'],
    ['RFID', 'QR or biometric boarding records'],
    ['SOS', 'Alert to the school and parents'],
  ],
  law: {
    label: 'Why now',
    title: 'What Schools in Madhya Pradesh Are Asked to Do',
    intro: 'In December 2024 the Indore bench of the High Court set guidelines for school buses. They apply until the state changes its own rules.',
    items: [
      { tag: 'High Court, Dec 2024', title: 'GPS and CCTV on the bus', text: 'Buses need GPS and CCTV, and parents should be able to follow the bus on a mobile phone.' },
      { tag: 'High Court, Dec 2024', title: 'Speed governor and age limit', text: 'Buses need a speed governor and may not be more than 12 years old.' },
      { tag: 'Indore Collector, Apr 2026', title: 'Reminder for the new session', text: 'The district asked again for GPS, working CCTV and speed governors, and a female attendant when girls travel.' },
    ],
    note: 'Summary of news reports, not legal advice. GPS alone does not meet every point, so check with your RTO.',
    sources: [
      { label: 'PTI report on the High Court order (Siasat)', href: 'https://www.siasat.com/hc-issues-guidelines-mandating-mp-school-buses-to-have-gps-tracking-cctv-3143181/' },
      { label: 'The Sootr, 4 Dec 2024 (Hindi)', href: 'https://thesootr.com/state/madhya-pradesh/high-court-indore-school-bus-auto-guidelines-rto-csp-traffic-will-be-responsible-7775625' },
      { label: 'Amar Ujala, Apr 2026 (Hindi)', href: 'https://www.amarujala.com/madhya-pradesh/indore/indore-news-collector-issues-strict-safety-guidelines-for-school-buses-and-student-security-2026-04-22' },
    ],
  },
  roles: {
    title: 'Separate Apps for School, Driver and Parent',
    sub: 'Nobody has to call the driver to ask where the bus is.',
    items: [
      { icon: 'chart', name: 'School transport desk', text: 'All buses, routes and students in one place.', points: ['Live map and route replay', 'Seats filled and free on each bus', 'Speeding and driver reports'] },
      { icon: 'route', name: 'Driver and attendant', text: 'The day’s trip, stop by stop.', points: ['Turn-by-turn directions', 'Student list for every stop', 'Attendance and SOS button'] },
      { icon: 'home', name: 'Parents', text: 'Less waiting on the roadside.', points: ['Live bus position and arrival time', 'Alert when the bus is near', 'Boarded and dropped messages'] },
    ],
  },
  blocks: [
    {
      art: 'parent', label: 'Parent app', title: 'Leave Home When the Bus Is Near',
      text: 'Parents choose how early they want to know, by distance or by minutes. They also hear when their child boards and gets down.',
      points: ['Arrival time that updates on the way', 'Delay and emergency alerts', 'Request a stop change, approved by the school'],
    },
    {
      art: 'attendance', label: 'Attendance', title: 'Know Who Is on Which Bus',
      text: 'The attendant marks each student at the door with a card, a QR code or a fingerprint. A child on the wrong bus shows up straight away.',
      points: ['RFID card, QR code or biometric', 'Record for each student and trip', 'Parents can check past attendance'],
    },
    {
      art: 'planner', label: 'Route planning', title: 'From an Excel List to Bus Routes',
      text: 'Upload students, buses and drivers in a spreadsheet. The planner groups nearby stops and suggests routes that fit your seats.',
      points: ['Stops grouped by area', 'Seats checked for every bus', 'Extra trips when a bus is in service'],
    },
  ],
  modules: [
    ['camera', 'Bus cameras', 'Road and cabin cameras with live view, where the device supports it.'],
    ['bell', 'Driving alerts', 'Speeding, idling and harsh driving, with limits you set.'],
    ['shield', 'Driver assistance', 'Warnings for lane drift, pedestrians and blind spots on supported cameras.'],
    ['fuel', 'Fuel monitoring', 'Tank level, refills and sudden drops for each bus.'],
    ['tyre', 'Tyre care', 'Pressure and temperature with sensors, plus replacement reminders.'],
    ['wrench', 'Papers and servicing', 'Reminders for servicing, insurance and driver licences.'],
  ],
  audience: {
    title: 'Who It Is For',
    items: [
      ['school', 'Schools', 'Your own buses or buses run by a contractor.'],
      ['gov', 'Colleges and coaching', 'Student transport across several campuses.'],
      ['truck', 'Bus operators', 'One system for all the schools you serve.'],
      ['factory', 'Staff transport', 'The same tools for factory and office buses.'],
    ],
  },
  check: {
    title: 'School Bus Safety Checklist',
    sub: 'Tick what every bus already has. We will list the gaps.',
    items: [
      ['Working GPS that parents can follow on a phone', 'High Court guidelines, 2024'],
      ['Working CCTV inside the bus', 'High Court guidelines, 2024'],
      ['Speed governor fitted', 'High Court guidelines, 2024'],
      ['No bus older than 12 years', 'High Court guidelines, 2024'],
      ['Female attendant on trips with girls', 'Collector’s guidelines, 2026'],
      ['Boarding and drop recorded for each child', 'Good practice'],
    ],
    lead: 'School bus safety checklist. We still need:',
    done: 'Your buses cover the main points. We can still show you the parent app.',
  },
  steps: [
    ['Share your list', 'Send your buses, stops and students in a spreadsheet.'],
    ['Fit the buses', 'We install the devices when buses are parked, so trips are not disturbed.'],
    ['Trial one route', 'Drivers, attendants and parents of one route use it first.'],
    ['Add every bus', 'We train your transport desk and bring the other routes on board.'],
  ],
  tender: {
    title: 'New Session Starting Soon?',
    text: 'Share your bus count and routes now. We will plan the fitting dates around your holidays and exams.',
    cta: 'Plan my school’s setup',
    message: 'We want school bus tracking ready before the new session.',
  },
  faqs: [
    { q: 'Is GPS compulsory in school buses in Madhya Pradesh?', a: 'The Indore bench of the High Court issued guidelines on 4 December 2024 that ask for GPS and CCTV in school buses, with tracking for parents on a mobile phone. They stay in place until the state amends its motor vehicle rules. Your RTO can confirm the current position.' },
    { q: 'Do parents have to pay for the app?', a: 'That is the school’s choice. The school buys the system, and can include it in the transport fee or offer it free to parents.' },
    { q: 'Can parents see other children or other buses?', a: 'Access is set per student. A parent account is linked to its own child and the bus assigned to that child.' },
    { q: 'What happens when a child misses the bus?', a: 'The child is not marked as boarded at that stop, so the school and the parent can see it at once and act.' },
    { q: 'Our buses belong to a contractor. Can we still use it?', a: 'Yes. The devices go on the contractor’s buses, and the school gets the view of its own routes and students.' },
    { q: 'What does school bus tracking cost?', a: 'It depends on the number of buses, whether you need cameras, and the kind of attendance you choose. Share your bus count for a written quote.' },
  ],
  form: { title: 'Book a School Demo', sub: 'Tell us how many buses you run. We will show the school desk, driver app and parent app together.', org: 'School or company', vehicles: 'Number of buses' },
  blog: { to: '/blog/school-bus-gps-cctv-rules-madhya-pradesh', label: 'Read: School bus GPS and CCTV rules in MP' },
}
