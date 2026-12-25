import { useEffect } from 'react'
import SEO from '../components/SEO'
import Hero from '../components/Hero'
import SolutionFinder from '../components/SolutionFinder'
import Features from '../components/Features'
import ROICalculator from '../components/ROICalculator'
import HowItWorks from '../components/HowItWorks'
import Pricing from '../components/Pricing'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import DemoForm from '../components/DemoForm'

const SCHEMAS = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Trackdown',
    url: 'https://trackdown.in',
    logo: 'https://trackdown.in/favicon.svg',
    description: 'India\'s leading GPS vehicle tracking and fleet management solution.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '304 B/S-1, Scheme No 78, Vijay Nagar',
      addressLocality: 'Indore',
      addressRegion: 'Madhya Pradesh',
      postalCode: '452010',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-79990-20688',
      contactType: 'sales',
      email: 'trackdown.in@gmail.com',
      availableLanguage: ['English', 'Hindi'],
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Trackdown GPS Fleet Management',
    operatingSystem: 'Web, iOS, Android',
    applicationCategory: 'BusinessApplication',
    description: 'Real-time GPS vehicle tracking and fleet management software for Indian businesses.',
    url: 'https://trackdown.in',
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: '799',
      unitText: 'per vehicle per month',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '312',
      bestRating: '5',
      worstRating: '1',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Trackdown',
    url: 'https://trackdown.in',
    description: 'India\'s most trusted GPS vehicle tracking and fleet management platform.',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://trackdown.in/?s={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  },
]

export default function Home() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!els.length) return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) }
      })
    }, { threshold: 0.1 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <SEO
        title="Trackdown | #1 GPS Vehicle Tracking System in India | Real-Time Fleet Management"
        description="Trackdown is India's most trusted GPS vehicle tracking solution. Monitor your fleet in real-time, reduce fuel costs by 30%, prevent theft & boost driver safety. Free installation. Book a demo today."
        path="/"
        schemas={SCHEMAS}
      />
      <main>
        <Hero />
        <SolutionFinder />
        <Features />
        <ROICalculator />
        <HowItWorks />
        <Pricing />
        <Testimonials />
        <FAQ />
        <DemoForm />
      </main>
    </>
  )
}
