import { contact } from '../data/site'

const BASE = 'https://trackdown.in'

export const ORG = { '@type': 'Organization', '@id': `${BASE}/#organization`, name: 'Trackdown', url: BASE }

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

export const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${BASE}/#organization`,
  name: 'Trackdown',
  url: BASE,
  image: `${BASE}/og-image.jpg`,
  description: 'GPS vehicle tracking, smart waste management and school bus tracking, from Indore.',
  telephone: '+91-79990-20688',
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
