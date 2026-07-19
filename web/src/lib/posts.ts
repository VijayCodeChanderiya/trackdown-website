// Seed-only now — /blog reads from the database (see src/app/blog/*) so
// posts can be managed from /admin without a redeploy. This file exists to
// seed that first batch of content; prisma/seed.ts is its only importer.
export type Post = {
  slug: string;
  title: string;
  description: string;
  tag: string;
  readTime: string;
  body: { heading?: string; paragraphs: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "ais-140-explained",
    title: "AIS-140 Explained: What Every Fleet Owner Needs to Know",
    description:
      "A plain-language guide to AIS-140 — what it is, which vehicles need a certified VLTD, and what happens if you don't comply.",
    tag: "Compliance",
    readTime: "6 min read",
    body: [
      {
        paragraphs: [
          "If you operate buses, cabs, or goods vehicles in India, you've likely run into the term AIS-140 — usually at the worst possible time, like at permit renewal. Here's what it actually means, in plain language.",
        ],
      },
      {
        heading: "What is AIS-140?",
        paragraphs: [
          "AIS-140 is a standard specified by ARAI (Automotive Research Association of India) that defines the technical requirements for a Vehicle Location Tracking Device (VLTD) and an emergency panic-button system. It covers things like how accurately the device must report location, how it detects tampering, and how an emergency alert reaches the right people.",
          "It was introduced as part of a nationwide passenger-safety initiative, and state transport departments have progressively made certified VLTD fitment a condition for registering or renewing permits on mandated vehicle categories.",
        ],
      },
      {
        heading: "Which vehicles need it?",
        paragraphs: [
          "In most states, this applies to public service vehicles — buses, taxis and cabs, school and staff transport — and in a growing number of states, goods carriers as well. The exact scope and enforcement timeline is set at the state level, so the honest answer is: it depends on where your vehicle is registered and what category it falls under.",
          "Personal, non-commercial vehicles are not covered by the mandate.",
        ],
      },
      {
        heading: "What happens if you don't comply?",
        paragraphs: [
          "In mandated states, RTOs treat certified VLTD fitment as a documented pre-requisite for permit issue, permit renewal, and fitness certificate renewal on the vehicle categories it covers. That means a non-compliant vehicle risks delays exactly when you need paperwork cleared quickly — a bad time to discover a gap.",
        ],
      },
      {
        heading: "How to actually get compliant",
        paragraphs: [
          "Three things need to happen: you need a genuinely certified device (not just one marketed as 'AIS-140 compatible'), it needs to be installed correctly, and you need the fitment documentation your RTO will ask for. Skipping any one of these can leave you technically non-compliant even with a device installed.",
          "This is exactly the gap Trackdown's compliance service closes — we confirm your requirement, install a certified VLTD, and prepare the RTO documentation as one process, not three separate headaches.",
        ],
      },
    ],
  },
  {
    slug: "ais-140-mandatory-states-2026",
    title: "AIS-140 Mandatory States & Vehicle Categories: What's Changing",
    description: "Which states currently enforce AIS-140, and how the rollout is expanding to new vehicle categories.",
    tag: "Compliance",
    readTime: "5 min read",
    body: [
      {
        paragraphs: [
          "AIS-140 didn't roll out everywhere on the same day, for the same vehicles. It's been a state-by-state process, and it's still moving — new categories get added, enforcement gets stricter as RTOs tighten permit checks, and rules that were loosely enforced in one state can be strictly enforced in the neighbouring one. If you operate across state lines, that inconsistency is the actual problem, not the standard itself.",
        ],
      },
      {
        heading: "Why coverage isn't uniform",
        paragraphs: [
          "AIS-140 is a national technical standard, but enforcement is a state transport department matter — each state decides when and how strictly to require certified VLTD fitment as a condition of permits and fitness certificates. That's why you'll hear different answers depending on who you ask and where their fleet operates.",
          "The pattern so far has generally moved from a narrower starting point — public buses and cabs — outward to cover more categories, including staff transport and, in several states, goods carriers above certain weight classes. Expect that direction of travel to continue rather than reverse.",
        ],
      },
      {
        heading: "What tends to trigger a compliance check",
        paragraphs: [
          "In practice, most fleet owners discover a gap at one of three moments: registering a new vehicle, renewing a permit, or renewing a fitness certificate. RTOs increasingly treat VLTD fitment as a checklist item at these touchpoints rather than something enforced through roadside checks — which means the risk isn't a fine on the highway, it's a stalled renewal at the counter.",
        ],
      },
      {
        heading: "What this means if you run a multi-state fleet",
        paragraphs: [
          "Don't assume the rules that applied when you registered a vehicle two years ago still describe the full picture, and don't assume what's true in one state is true in the state next door. If your fleet crosses state lines or you're planning to register new vehicles, the only reliable move is to check current requirements per vehicle category and registration state before you're standing at the RTO counter.",
          "That's a standing offer, not a one-time thing — tell us your fleet's vehicle types and registration states and we'll confirm current requirements for each, and flag it if something changes.",
        ],
      },
    ],
  },
  {
    slug: "gps-tracker-vs-dash-cam",
    title: "GPS Tracker vs Dash-Cam: Do You Need Both?",
    description: "What each device actually protects against, and where they overlap.",
    tag: "Buyer's Guide",
    readTime: "5 min read",
    body: [
      {
        paragraphs: [
          "Short answer: they solve different problems, and the overlap is smaller than it looks. If you're weighing one against the other to save money, it helps to be clear on what each one actually does — and doesn't.",
        ],
      },
      {
        heading: "What a GPS tracker answers",
        paragraphs: [
          "A tracker answers where and when: where a vehicle is right now, where it's been, whether it left a zone it shouldn't have, whether it's moving faster than it should, and whether the engine started when no one was supposed to be driving. It's the system of record for location and movement — the foundation for compliance (AIS-140), route efficiency, fuel monitoring, and recovery if a vehicle is stolen.",
          "What it can't tell you is what happened in the cabin, or what was actually on the road in front of the vehicle at the moment of an incident.",
        ],
      },
      {
        heading: "What a dash-cam answers",
        paragraphs: [
          "A dash-cam answers what happened: the actual footage of a near-miss, a collision, a dispute with another driver, or — with a cabin-facing channel — what a driver or passenger was doing at a given moment. It's evidence, not just data. When an insurance claim or a liability dispute comes down to conflicting accounts, footage settles it in a way a location log alone can't.",
          "What it can't tell you on its own is the vehicle's full route history or whether it's still within its approved operating zone.",
        ],
      },
      {
        heading: "Where they genuinely overlap — and why that's the point",
        paragraphs: [
          "The overlap isn't redundancy, it's correlation. A tracker flags a harsh-braking event; a dash-cam shows you why it happened. A tracker shows a vehicle went somewhere it shouldn't have; a dash-cam shows what the driver was doing when it did. Run separately, each is useful. Run together on one platform, an alert and its explanation arrive as a single event instead of two systems you have to cross-reference by hand.",
        ],
      },
      {
        heading: "So which do you actually need?",
        paragraphs: [
          "If you're mandated under AIS-140, the tracker isn't optional — start there. If your fleet carries passengers, handles high-value cargo, or you've dealt with insurance disputes or driver-behaviour complaints before, the dash-cam earns its cost quickly. Most fleets that start with just a tracker end up adding dash-cams within the first year, for exactly the reasons above — which is why we bundle them rather than sell them as two separate decisions.",
        ],
      },
    ],
  },
  {
    slug: "reduce-fleet-fuel-cost-gps-tracking",
    title: "How Fleet Tracking Actually Reduces Fuel Cost",
    description: "The concrete mechanisms — route efficiency, idling, theft detection, driver behaviour — that turn tracking data into lower fuel spend.",
    tag: "Fleet Operations",
    readTime: "6 min read",
    body: [
      {
        paragraphs: [
          "\"GPS tracking reduces fuel cost\" gets said a lot without much explanation of how. It's not magic — fuel savings come from a small number of specific mechanisms, and knowing which ones apply to your fleet tells you what to actually expect.",
        ],
      },
      {
        heading: "1. Cutting unnecessary idling",
        paragraphs: [
          "Idling burns fuel for zero distance travelled, and it's invisible without data — a driver waiting at a site with the engine running for 40 minutes looks the same as one doing a two-minute stop, unless you can see engine-on time against actual movement. Once idle time is visible per vehicle and per driver, it becomes something you can actually manage and coach against, rather than a cost that's baked into 'that's just how it is.'",
        ],
      },
      {
        heading: "2. Catching route and detour inefficiency",
        paragraphs: [
          "Route history shows the gap between the route a vehicle was supposed to take and the one it actually took. Small detours — a longer way to a regular stop, an unnecessary loop, a driver's personal preference for a slower road — don't look dramatic on any single trip, but they compound daily across a fleet. Seeing the pattern is what makes it fixable.",
        ],
      },
      {
        heading: "3. Flagging fuel-level anomalies",
        paragraphs: [
          "Fuel monitoring tracks tank level over time, not just location. A sudden drop with no matching distance travelled is either a mechanical issue or fuel theft/pilferage — both worth catching immediately rather than noticing at month-end reconciliation, by which point it's happened repeatedly.",
        ],
      },
      {
        heading: "4. Coaching out harsh driving",
        paragraphs: [
          "Harsh acceleration and harsh braking both waste fuel compared to smooth driving at the same average speed — it's basic physics, not a judgment call. Driver scorecards make this visible per driver instead of per fleet, which is what actually makes coaching targeted and effective instead of a generic 'drive better' memo.",
        ],
      },
      {
        heading: "What kind of impact should you expect?",
        paragraphs: [
          "This varies enough by fleet type, route structure, and how much idling/detour waste currently goes unmanaged that a single fleet-wide percentage isn't an honest answer — a fleet with disciplined dispatch and minimal idling already has less to recover than one seeing all four issues above for the first time. What's consistent is the direction: once idling, routing, fuel-level anomalies and driving behaviour are visible instead of invisible, they become manageable, and manageable costs go down. If you want a realistic estimate for your specific fleet, tell us your vehicle count and typical routes and we'll walk through where the mechanisms above are most likely to apply.",
        ],
      },
    ],
  },
  {
    slug: "school-bus-safety-technology-checklist",
    title: "School Bus Safety Technology: What Every Institution Should Ask For",
    description: "A checklist for school administrators evaluating a bus-tracking vendor — beyond just 'do you have GPS.'",
    tag: "School Transport",
    readTime: "5 min read",
    body: [
      {
        paragraphs: [
          "Every vendor will tell you their buses have GPS. That's the easy part — and the least useful question to ask. Here's what actually separates adequate school transport tracking from the kind that holds up when a parent, a principal, or a regulator asks a hard question.",
        ],
      },
      {
        heading: "Is the device actually AIS-140 certified?",
        paragraphs: [
          "School and staff transport typically falls under states' AIS-140 mandate for public/institutional service vehicles. Ask for the certification documentation directly, not just a claim of compliance — and ask who prepares the RTO paperwork, because a certified device without the matching documentation still leaves you exposed at permit renewal.",
        ],
      },
      {
        heading: "Can parents and administrators both see what they need — and nothing more?",
        paragraphs: [
          "A transport in-charge needs full route history, alerts, and driver behaviour data. A parent needs to know their child's bus is on time and safe — not access to the whole fleet's operational data. Ask whether the platform actually separates these views, or whether 'parent visibility' is just a marketing line with no real access control behind it.",
        ],
      },
      {
        heading: "What triggers an alert, and who receives it?",
        paragraphs: [
          "Route geofencing should flag a bus leaving its approved route, not just arriving late. Speed alerts should go to the transport in-charge in real time, not show up in a report the next day. Ask for the specific list of alert types and exactly who they're sent to — vague answers here usually mean the alerting is more limited than the sales pitch suggests.",
        ],
      },
      {
        heading: "Is there a cabin-facing view, and what's the retention policy?",
        paragraphs: [
          "A cabin-facing dash-cam adds a layer of accountability that a location dot on a map can't — for driver conduct, and for resolving disputes if something is alleged to have happened on board. If you go this route, get specifics on footage retention and who can access it; this is exactly the kind of data handling that should be written down, not assumed.",
        ],
      },
      {
        heading: "What happens when a device goes offline?",
        paragraphs: [
          "Devices lose signal, get tampered with, or fail. The real question is what the system does about it — does it flag the gap immediately, or does no one notice until someone asks 'where's the bus' and gets no answer? Ask specifically how offline devices are detected and escalated, because this is the scenario where tracking either earns its purpose or quietly fails at the one moment it mattered.",
        ],
      },
      {
        heading: "Putting it together",
        paragraphs: [
          "None of this is exotic — it's just specific. A vendor who can answer all five questions concretely, with documentation rather than reassurance, is one worth trusting with student safety. If you're evaluating options for your institution, ask us these same five questions — we'd rather answer them upfront than have you find the gaps later.",
        ],
      },
    ],
  },
  {
    slug: "choosing-fleet-management-software-india",
    title: "How to Choose Fleet Management Software in India — A Checklist",
    description: "The questions to ask before signing a contract with any fleet software vendor, so you're not locked into the wrong one.",
    tag: "Buyer's Guide",
    readTime: "6 min read",
    body: [
      {
        paragraphs: [
          "Most fleet software demos look similar — a map, some markers, a features list. The differences that actually matter show up later: at renewal, when you need support urgently, or when you try to get your own data out. Here's what to check before you sign, not after.",
        ],
      },
      {
        heading: "Does it actually handle AIS-140, or just tracking in general?",
        paragraphs: [
          "If any part of your fleet is under the AIS-140 mandate, generic tracking software isn't enough — you need certified hardware and a vendor who handles the compliance documentation, not just the dashboard. Ask directly: is the device certified, and do you prepare RTO paperwork, or is that on us?",
        ],
      },
      {
        heading: "Is pricing per-vehicle and transparent, or bundled and vague?",
        paragraphs: [
          "Per-vehicle pricing scales honestly as your fleet grows or shrinks. Watch for vendors who won't give you a clear per-vehicle number, or who bundle hardware and software costs together in a way that makes it hard to know what you're actually paying for each. Also ask specifically about AMC/renewal pricing upfront — not at renewal time, when you have the least leverage to negotiate.",
        ],
      },
      {
        heading: "Can you actually get your data out?",
        paragraphs: [
          "Route history, driver scorecards, fuel reports — ask whether these export cleanly (PDF/Excel at minimum, API access if you need to integrate with other systems), or whether they're locked inside a dashboard you'd lose access to if you ever switched vendors. Data portability is a good proxy for how a vendor thinks about the relationship generally.",
        ],
      },
      {
        heading: "What's the actual support response time — in writing?",
        paragraphs: [
          "\"We offer great support\" means nothing without a number attached. Ask for a specific response-time commitment, and ask what channel it applies to (phone, WhatsApp, ticket system) — then ask what happens for Enterprise or high-priority issues versus routine ones. A vendor who won't commit to a number in writing is telling you something.",
        ],
      },
      {
        heading: "How does installation actually work for your fleet?",
        paragraphs: [
          "For a fleet of any real size, installation isn't a one-time event — it's a rollout that needs to not disrupt operations. Ask how installs are scheduled, whether they come to your vehicles or you bring vehicles to them, and what the realistic timeline is for your fleet size specifically, not a generic 'a few days' answer.",
        ],
      },
      {
        heading: "Does the software talk to your dash-cams, or run as a separate system?",
        paragraphs: [
          "If you use or plan to use dash-cams, check whether they're integrated into the same platform as your tracking data, or run through a completely separate app. Two disconnected systems mean cross-referencing an alert with its footage manually — which, in practice, means it rarely gets done.",
        ],
      },
      {
        heading: "Use this as your actual checklist",
        paragraphs: [
          "Print these six questions and ask every vendor you're evaluating, including us. A straight, specific answer to each is a better signal than any feature list or demo polish — and a vendor who dodges one of them is telling you where the gap is.",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function isPublished(post: Post) {
  return post.body.length > 0;
}
