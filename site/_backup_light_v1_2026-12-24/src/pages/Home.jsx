import { useEffect } from 'react'
import SEO from '../components/SEO'
import Hero from '../components/home/Hero'
import { NumbersStrip, Capabilities, Industries, WhyUs, Process, Tracked, Platform, Hardware } from '../components/home/Sections'
import Testimonials from '../components/Testimonials'
import Pricing from '../components/Pricing'
import SolutionFinder from '../components/SolutionFinder'
import FAQ from '../components/FAQ'
import DemoForm from '../components/DemoForm'
import '../components/home/Home.css'

const SCHEMAS = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Trackdown',
    url: 'https://trackdown.in',
    logo: 'https://trackdown.in/favicon.svg',
    description: 'GPS vehicle tracking and fleet management for Indian businesses.',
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
    offers: { '@type': 'Offer', priceCurrency: 'INR', price: '799', unitText: 'per vehicle per month' },
  },
]

export default function Home() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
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
        title="Trackdown | GPS Vehicle Tracking System in India | Fleet Management, Indore"
        description="Live GPS vehicle tracking, fuel monitoring and cold chain temperature alerts for Indian fleets. Free installation, month-to-month plans. Book a free demo."
        path="/"
        schemas={SCHEMAS}
      />
      <main>
        <Hero />
        <NumbersStrip />
        <Capabilities />
        <Industries />
        <WhyUs />
        <Process />
        <Tracked />
        <Platform />
        <Hardware />
        <Testimonials />
        <Pricing />
        <SolutionFinder />
        <div className="section--alt"><FAQ /></div>
        <div id="demo"><DemoForm /></div>
      </main>
    </>
  )
}
