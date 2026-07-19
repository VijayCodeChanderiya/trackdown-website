import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaqAccordion } from "@/components/faq-accordion";
import { ReviewsSection } from "@/components/reviews-section";
import { FinalCta } from "@/components/final-cta";
import { IconPin, IconCam, IconGrid, IconShield, IconBolt, IconClock, IconArrow } from "@/components/icons";
import { RadarScene } from "@/components/illustrations/radar-scene";
import { RouteMap } from "@/components/illustrations/route-map";
import { site, solutionLinks } from "@/lib/site";

const products = [
  {
    href: "/products/gps-trackers",
    icon: IconPin,
    title: "GPS Vehicle Trackers",
    copy: "AIS-140 certified VLTDs, OBD plug-ins, hardwired and asset/bike trackers — live location, geofencing, ignition and SOS alerts.",
  },
  {
    href: "/products/dash-cams",
    icon: IconCam,
    title: "Dash Cams",
    copy: "Single and dual-channel dash-cams with AI driver monitoring, linked to fleet events for insurance and dispute evidence.",
  },
  {
    href: "/products/fleet-software",
    icon: IconGrid,
    title: "Fleet Management Software",
    copy: "One dashboard for live maps, driver scorecards, fuel monitoring, maintenance reminders and exportable reports.",
  },
];

const trustStats = [
  { icon: IconShield, label: "AIS-140 certified devices" },
  { icon: IconPin, label: "Indore-based install network" },
  { icon: IconBolt, label: "Live tracking, 24×7" },
  { icon: IconClock, label: site.responsePromise },
];

const steps = [
  { n: "01", title: "Consult", copy: "Tell us your fleet size, vehicle types and compliance needs — we recommend the right devices." },
  { n: "02", title: "Install", copy: "Our install network fits trackers and dash-cams at your location or a partner garage near you." },
  { n: "03", title: "Activate & train", copy: "We activate the platform and walk your dispatchers and drivers through the dashboard and app." },
  { n: "04", title: "Ongoing support", copy: "AMC, firmware updates and a support line that responds fast — not a ticket queue." },
];

const homeFaqs = [
  {
    q: "Is Trackdown's GPS tracker AIS-140 certified?",
    a: "Yes — our commercial vehicle trackers are certified Vehicle Location Tracking Devices (VLTDs) meeting the AIS-140 standard required for public transport, school buses, cabs and goods carriers in mandated states. See our AIS-140 & Compliance page for details and documentation.",
  },
  {
    q: "Do you serve individual vehicle owners, not just fleets?",
    a: "Yes. Alongside fleet accounts, we offer single-device plans for personal cars and bikes — focused on anti-theft alerts, geofencing and engine immobilisation.",
  },
  {
    q: "How fast can a tracker be installed?",
    a: "Most single-vehicle installs are completed same-day. For multi-vehicle fleets we schedule a rollout plan so operations aren't disrupted.",
  },
  {
    q: "Can I try the dashboard before buying?",
    a: "Yes — request a free demo and we'll walk you through the live dashboard with sample fleet data before you commit to anything.",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 radar-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        <div className="absolute top-[-140px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-purple-deep/50 blur-[140px]" />
        <RadarScene className="hidden lg:block absolute top-1/2 -translate-y-1/2 right-[-140px] w-[640px] h-[640px] opacity-70 [mask-image:radial-gradient(circle,black_55%,transparent_78%)] pointer-events-none" />
        <Container className="relative pt-20 pb-16 md:pt-28 md:pb-24">
          <div className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">
              GPS Tracking · Fleet Management · Dash-Cams
            </span>
            <h1 className="text-balance font-display font-semibold text-4xl md:text-6xl mt-5 leading-[1.08]">
              See every vehicle. Stop every risk.
            </h1>
            <p className="mt-6 text-lg text-mist max-w-2xl leading-relaxed">
              Trackdown builds AIS-140 certified GPS trackers, dash-cams and fleet management
              software for trucks, school buses, rental fleets and personal vehicles — engineered
              and supported out of Indore, for fleets anywhere in India.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="/contact" size="lg">Get a Free Fleet Demo</Button>
              <Button href="/ais-140-compliance" size="lg" variant="outline">Check AIS-140 Compliance</Button>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-line border border-line rounded-sm overflow-hidden">
            {trustStats.map(({ icon: Icon, label }) => (
              <div key={label} className="bg-black-raised px-5 py-5 flex items-center gap-3">
                <Icon className="w-5 h-5 text-purple-strong shrink-0" />
                <span className="text-xs md:text-[13px] text-mist leading-snug">{label}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24 border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="What we build"
            title="Hardware and software that work as one system"
            subtitle="Every tracker, dash-cam and dashboard we sell talks to the same platform — so an alert, a video clip and a location always tell the same story."
          />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {products.map(({ href, icon: Icon, title, copy }) => (
              <Link
                key={href}
                href={href}
                className="group border border-line rounded-sm p-7 bg-black-raised hover:border-purple transition-colors flex flex-col"
              >
                <Icon className="w-9 h-9 text-purple-strong" />
                <h3 className="font-display font-semibold text-lg mt-5">{title}</h3>
                <p className="mt-3 text-sm text-mist leading-relaxed flex-1">{copy}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-display uppercase tracking-wide text-purple-ink">
                  Explore
                  <IconArrow className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24 border-b border-line">
        <Container>
          <SectionHeading
            eyebrow="Solutions by industry"
            title="Built for how your fleet actually runs"
            subtitle="Logistics, school transport, field service, rentals, construction, or a single personal vehicle — the setup and alerts are tuned to what you're protecting."
          />
          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4">
            {solutionLinks.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="border border-line-soft rounded-sm px-5 py-4 text-sm font-sans text-white/90 hover:border-purple hover:text-white transition-colors"
              >
                {s.label}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative py-20 border-b border-line overflow-hidden">
        <div className="absolute inset-0 bg-purple-deep/25" />
        <Container className="relative">
          <div className="grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">AIS-140 mandate</span>
              <h2 className="font-display font-semibold text-2xl md:text-3xl mt-3 max-w-xl text-balance">
                Commercial vehicles in mandated states must run a certified VLTD. We handle the compliance end-to-end.
              </h2>
              <p className="mt-4 text-mist max-w-xl">
                From choosing the right certified device to RTO paperwork support — we make sure your
                fleet meets AIS-140 without slowing your operations down.
              </p>
            </div>
            <Button href="/ais-140-compliance" size="lg" variant="signal" className="shrink-0">
              Check compliance
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24 border-b border-line">
        <Container>
          <SectionHeading eyebrow="How it works" title="From consult to live tracking in four steps" />
          <RouteMap className="mt-10 w-full max-w-2xl h-auto opacity-90" />
          <div className="mt-12 grid md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={step.n} className="relative pl-0">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-purple-strong text-sm">{step.n}</span>
                  <div className="h-px flex-1 bg-line-soft hidden md:block" />
                </div>
                <h3 className="font-display font-semibold text-base mt-4">{step.title}</h3>
                <p className="mt-2 text-sm text-mist leading-relaxed">{step.copy}</p>
                {i < steps.length - 1 ? (
                  <IconArrow className="hidden md:block absolute top-[2px] right-[-28px] w-4 h-4 text-line" />
                ) : null}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24 border-b border-line">
        <Container>
          <div className="grid md:grid-cols-[1fr_1.2fr] gap-12 items-start">
            <SectionHeading
              eyebrow="Founder-led, Indore-built"
              title="Started by Vijay Chanderiya to make fleet security accessible, not just enterprise-priced"
            />
            <div className="text-mist leading-relaxed space-y-4">
              <p>
                Trackdown was founded in Indore by Vijay Chanderiya to bring certified, reliable
                vehicle tracking and fleet security to companies and individuals who were priced out
                or underserved by enterprise-only providers — from single-vehicle owners to
                multi-city transport fleets.
              </p>
              <p>
                The team designs and supports every device and software release locally, which means
                faster support response and custom solutions built for how Indian fleets actually
                operate — not adapted from a foreign product line.
              </p>
              <Link href="/about" className="inline-flex items-center gap-1.5 text-purple-ink font-display text-sm uppercase tracking-wide">
                Read our story <IconArrow className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <ReviewsSection />

      <section className="py-20 md:py-24 border-b border-line">
        <Container>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <SectionHeading eyebrow="Common questions" title="Before you reach out" />
            <Link href="/faq" className="text-purple-ink text-sm font-display uppercase tracking-wide inline-flex items-center gap-1.5 shrink-0">
              View full FAQ <IconArrow className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="mt-10">
            <FaqAccordion items={homeFaqs} />
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
