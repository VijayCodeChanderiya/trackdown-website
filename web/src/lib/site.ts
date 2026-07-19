export const site = {
  name: "Trackdown",
  legalNote: "Trackdown Tracking Solutions",
  founder: "Vijay Chanderiya",
  city: "Indore",
  state: "Madhya Pradesh",
  addressLine: "304 B/S-1, Scheme No. 78, Aranya Nagar, Indore - 452010 (M.P.)",
  phoneDisplay: "+91 79990 20688",
  phoneHref: "tel:+917999020688",
  whatsappHref: "https://wa.me/917999020688?text=Hi%20Trackdown%2C%20I%27d%20like%20a%20free%20fleet%20demo.",
  email: "trackdown.in@gmail.com",
  responsePromise: "We respond within 2 business hours",
};

export type NavLink = { label: string; href: string; description?: string };

export const productLinks: NavLink[] = [
  { label: "GPS Vehicle Trackers", href: "/products/gps-trackers", description: "AIS-140 certified VLTD, OBD & asset trackers" },
  { label: "Dash Cams", href: "/products/dash-cams", description: "Single & dual-channel, AI driver monitoring" },
  { label: "Fleet Management Software", href: "/products/fleet-software", description: "Live map, alerts, driver scorecards, reports" },
];

export const solutionLinks: NavLink[] = [
  { label: "Logistics & Trucking", href: "/solutions#logistics-trucking" },
  { label: "School & Staff Transport", href: "/solutions#school-transport" },
  { label: "Field Sales & Service", href: "/solutions#field-sales" },
  { label: "Rental & Taxi Fleets", href: "/solutions#rental-taxi" },
  { label: "Construction & Heavy Equipment", href: "/solutions#construction" },
  { label: "Personal Vehicle Security", href: "/solutions#personal-security" },
];

export const primaryNav: NavLink[] = [
  { label: "AIS-140 Compliance", href: "/ais-140-compliance" },
  { label: "Pricing", href: "/pricing" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "News", href: "/news" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Become a Dealer", href: "/partners" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Products",
    links: productLinks,
  },
  {
    title: "Solutions",
    links: [{ label: "All Solutions", href: "/solutions" }, ...solutionLinks],
  },
  {
    title: "Trust",
    links: [
      { label: "AIS-140 & Compliance", href: "/ais-140-compliance" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "News", href: "/news" },
      { label: "Pricing", href: "/pricing" },
      { label: "Support & Downloads", href: "/support" },
    ],
  },
];
