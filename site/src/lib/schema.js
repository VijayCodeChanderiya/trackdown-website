import { contact } from '../data/site'

const BASE = 'https://trackdown.in'

export const ORG = { '@type': 'Organization', '@id': `${BASE}/#organization`, name: 'Trackdown', url: BASE, logo: `${BASE}/icon-512.png` }

export const faqSchema = faqs => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

export const breadcrumb = (...trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...trail].map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: `${BASE}${path}`,
  })),
})

const point = (contactType, { phone }) => ({ '@type': 'ContactPoint', contactType, telephone: phone, areaServed: 'IN', availableLanguage: ['Hindi', 'English'] })

export const localBusiness = {
  '@context': 'https://schema.org',
  ...ORG,
  '@type': 'LocalBusiness',
  image: `${BASE}/og-image.jpg`,
  description: 'GPS devices, fuel monitoring, smart waste, school bus tracking and fleet software, from Indore.',
  parentOrganization: { '@type': 'Organization', name: 'Velox Enterprises' },
  telephone: contact.sales.phone,
  contactPoint: [point('sales', contact.sales), point('customer support', contact.support)],
  email: contact.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '304 B/S-1, Scheme No 78, Vijay Nagar',
    addressLocality: 'Indore',
    addressRegion: 'Madhya Pradesh',
    postalCode: '452010',
    addressCountry: 'IN',
  },
  areaServed: [{ '@type': 'State', name: 'Madhya Pradesh' }, { '@type': 'Country', name: 'India' }],
}
