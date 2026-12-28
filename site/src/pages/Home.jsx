import SEO from '../components/SEO'
import Hero from '../components/home/Hero'
import { Platform, Spotlight, Capabilities, Industries, WhyUs, Process } from '../components/home/Sections'
import TripStory from '../components/home/TripStory'
import SolutionLab from '../components/SolutionLab'
import Testimonials from '../components/Testimonials'
import Pricing from '../components/Pricing'
import SolutionFinder from '../components/SolutionFinder'
import FAQ from '../components/FAQ'
import DemoForm from '../components/DemoForm'
import { faqSchema, localBusiness } from '../lib/schema'

const SOFTWARE = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Trackdown',
  operatingSystem: 'Web, iOS, Android',
  applicationCategory: 'BusinessApplication',
  description: 'GPS vehicle tracking, fuel monitoring and fleet software for Indian fleets.',
  url: 'https://trackdown.in',
  offers: { '@type': 'Offer', priceCurrency: 'INR', price: '799', unitText: 'per vehicle per month' },
}

const FAQS = [
  { q: 'How does GPS vehicle tracking work?', a: 'We fit a small device in the vehicle. It finds its position from satellites and sends it over the mobile network. You see the vehicle on a map, on your phone or computer.' },
  { q: 'What does it cost?', a: 'The Starter plan is ₹999 a month per vehicle, for up to 5 vehicles. The Business plan is ₹799 a month per vehicle, for up to 50. For a bigger fleet we give you a written price. Prices are without GST.' },
  { q: 'How long does fitting take?', a: 'About an hour for each vehicle. We come to your yard and fix the date with you first, so the vehicle is free. A fuel or temperature sensor takes longer.' },
  { q: 'What happens where there is no network?', a: 'The device keeps saving the trip and sends it when the network is back. Until then the map shows “No signal”, with the last place and the time.' },
  { q: 'Can I get a message when a vehicle leaves a place?', a: 'Yes. Draw a line round your yard, a customer or a city on the map. You get a message each time a vehicle goes in or out.' },
  { q: 'Do I have to sign a long contract?', a: 'No. You pay by the month and can stop when you want.' },
]

export default function Home() {
  return (
    <>
      <SEO
        title="GPS Vehicle Tracking System in India | Trackdown Indore"
        description="Know where every vehicle is. GPS tracking, fuel and temperature alerts, smart waste and school bus tracking, from Indore. Get a free demo."
        path="/"
        schemas={[localBusiness, SOFTWARE, faqSchema(FAQS)]}
      />
      <main>
        <Hero />
        <Platform />
        <Spotlight />
        <Capabilities />
        <TripStory />
        <SolutionLab />
        <Industries />
        <WhyUs />
        <Process />
        <Testimonials />
        <Pricing />
        <SolutionFinder />
        <FAQ faqs={FAQS} />
        <DemoForm />
      </main>
    </>
  )
}
