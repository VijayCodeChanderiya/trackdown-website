import { useEffect } from 'react'
import SEO from '../components/SEO'
import Hero from '../components/home/Hero'
import { NumbersStrip, Spotlight, Capabilities, Industries, WhyUs, Process, Platform } from '../components/home/Sections'
import TripStory from '../components/home/TripStory'
import SolutionLab from '../components/SolutionLab'
import Testimonials from '../components/Testimonials'
import Pricing from '../components/Pricing'
import SolutionFinder from '../components/SolutionFinder'
import FAQ from '../components/FAQ'
import DemoForm from '../components/DemoForm'
import { localBusiness } from '../lib/schema'
import '../components/home/Home.css'

const SCHEMAS = [
  localBusiness,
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
        title="GPS Vehicle Tracking System in India | Trackdown Indore"
        description="GPS vehicle tracking, fuel and temperature alerts, smart waste management and school bus tracking for India, from Indore. Book a free demo."
        path="/"
        schemas={SCHEMAS}
      />
      <main>
        <Hero />
        <NumbersStrip />
        <Spotlight />
        <Capabilities />
        <TripStory />
        <SolutionLab />
        <Industries />
        <WhyUs />
        <Process />
        <Platform />
        <Testimonials />
        <Pricing />
        <SolutionFinder />
        <div className="section--alt"><FAQ /></div>
        <div id="demo"><DemoForm /></div>
      </main>
    </>
  )
}
