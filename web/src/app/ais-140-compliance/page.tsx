import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageHero } from "@/components/page-hero";
import { FinalCta } from "@/components/final-cta";
import { FaqAccordion } from "@/components/faq-accordion";
import { Button } from "@/components/ui/button";
import { IconShield, IconDoc, IconBus, IconTruck, IconCar, IconClock } from "@/components/icons";

export const metadata: Metadata = {
  title: "AIS-140 & Compliance",
  description:
    "AIS-140 explained: who needs a certified Vehicle Location Tracking Device (VLTD), what happens if you don't comply, and how Trackdown handles certification and RTO paperwork for you.",
};

const whoNeedsIt = [
  { icon: IconBus, title: "School & staff buses", copy: "Passenger vehicles carrying students or employees for hire." },
  { icon: IconCar, title: "Taxis & cabs", copy: "App-based and traditional cabs registered as public service vehicles." },
  { icon: IconTruck, title: "Buses & goods carriers", copy: "State and private buses, and goods vehicles in states extending the mandate." },
];

const process = [
  { n: "01", title: "Compliance check", copy: "We confirm what your vehicle category requires in your state before you spend anything." },
  { n: "02", title: "Certified device fitment", copy: "AIS-140 certified VLTD installed by our trained network, matched to your vehicle type." },
  { n: "03", title: "RTO documentation", copy: "We prepare the fitment certificate and paperwork your RTO needs for permit/fitness renewal." },
  { n: "04", title: "Ongoing monitoring", copy: "Renewal reminders and device-health alerts so you never lapse out of compliance." },
];

const faqs = [
  {
    q: "What is AIS-140?",
    a: "AIS-140 is a standard specified by ARAI (Automotive Research Association of India) that defines requirements for Vehicle Location Tracking Devices (VLTD) and emergency panic-button systems fitted to public service vehicles, introduced as part of a nationwide passenger-safety initiative.",
  },
  {
    q: "Which vehicles are required to fit an AIS-140 device?",
    a: "In most states, public service vehicles — buses, taxis/cabs, school and staff transport, and in several states goods carriers — must fit a certified VLTD as a condition of registration, permit issue, or fitness certificate renewal. Requirements are set and enforced state-by-state, so the exact scope depends on where your vehicle is registered.",
  },
  {
    q: "What happens if my vehicle isn't compliant?",
    a: "Non-compliant vehicles risk delays or refusal at permit issue, permit renewal, or fitness certificate renewal by the RTO, since VLTD fitment is a documented pre-requisite in most mandated states. Requirements and enforcement vary by state — we'll confirm the current position for your registration state before you commit.",
  },
  {
    q: "Is Trackdown's tracker actually certified, or just 'compatible'?",
    a: "Our commercial-vehicle VLTD line is built to the AIS-140 specification. Certification documentation is available on request during your consultation so you can verify it before installation, and we keep it on file for your RTO submission.",
  },
  {
    q: "Do you handle the RTO paperwork, or just the device?",
    a: "Both. We install the certified device and prepare the fitment documentation your RTO requires — you're not left to interpret the paperwork yourself.",
  },
  {
    q: "I only have personal vehicles, not a commercial fleet — does this apply to me?",
    a: "No — AIS-140 applies to public service and commercial vehicle categories. Personal cars and bikes aren't mandated, though many owners still choose certified-grade trackers for the same build quality. See our Personal Vehicle Security solution instead.",
  },
];

export default function Ais140Page() {
  return (
    <>
      <PageHero
        eyebrow="Compliance"
        title="AIS-140, explained without the jargon"
        subtitle="If you run buses, cabs, or goods vehicles, this page tells you exactly what's required, what happens if you skip it, and how we handle it end-to-end."
      >
        <Button href="/contact" size="lg">Check if your fleet needs AIS-140</Button>
      </PageHero>

      <section className="py-20 border-b border-line">
        <Container>
          <div className="grid md:grid-cols-[1fr_1fr] gap-12">
            <SectionHeading
              eyebrow="What it is"
              title="A government-defined standard for public-vehicle tracking"
            />
            <div className="text-mist leading-relaxed space-y-4">
              <p>
                AIS-140 is a standard specified by ARAI that defines what a Vehicle Location Tracking
                Device (VLTD) and emergency panic-button system must do — accurate live location
                reporting, tamper detection, and a direct emergency alert path — before it can be
                certified for use in public service vehicles.
              </p>
              <p>
                It was introduced nationally as a passenger-safety measure, and state transport
                departments have progressively made certified VLTD fitment a condition for
                registering or renewing permits on mandated vehicle categories.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="Who needs it" title="Vehicle categories typically mandated" />
          <div className="mt-10 grid sm:grid-cols-3 gap-5">
            {whoNeedsIt.map((w) => (
              <div key={w.title} className="border border-line rounded-sm p-6 bg-black-raised">
                <w.icon className="w-7 h-7 text-purple-strong" />
                <h3 className="font-display font-semibold text-base mt-4">{w.title}</h3>
                <p className="mt-2 text-sm text-mist leading-relaxed">{w.copy}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-mist-dim max-w-2xl">
            Exact scope and enforcement date vary by state. Tell us your vehicle category and
            registration state and we&apos;ll confirm your current requirement before you spend anything.
          </p>
        </Container>
      </section>

      <section className="relative py-20 border-b border-line overflow-hidden">
        <div className="absolute inset-0 bg-purple-deep/20" />
        <Container className="relative">
          <div className="border border-alert/40 bg-alert/5 rounded-sm p-8 flex gap-5 items-start">
            <IconClock className="w-8 h-8 text-alert shrink-0" />
            <div>
              <h3 className="font-display font-semibold text-lg">What non-compliance actually costs you</h3>
              <p className="mt-2 text-mist leading-relaxed max-w-2xl">
                In mandated states, RTOs treat certified VLTD fitment as a documented pre-requisite for
                permit issue, permit renewal, and fitness certificate renewal on covered vehicle
                categories. A non-compliant vehicle risks delays right when you need papers cleared —
                not a cost you want to discover at renewal time.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="How we handle it" title="Compliance, end-to-end — not just a device sale" />
          <div className="mt-12 grid md:grid-cols-4 gap-8">
            {process.map((step) => (
              <div key={step.n}>
                <span className="font-mono text-purple-strong text-sm">{step.n}</span>
                <h3 className="font-display font-semibold text-base mt-4">{step.title}</h3>
                <p className="mt-2 text-sm text-mist leading-relaxed">{step.copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <div className="grid md:grid-cols-[auto_1fr] gap-8 items-center border border-line rounded-sm p-8 bg-black-raised">
            <IconShield className="w-14 h-14 text-signal" />
            <div>
              <h3 className="font-display font-semibold text-lg">Certification documentation, on request</h3>
              <p className="mt-2 text-sm text-mist leading-relaxed max-w-2xl">
                We provide AIS-140 certification documentation for our VLTD line during your
                consultation, and keep it on file to support your RTO submission — so you can verify
                compliance before you install, not after.
              </p>
              <div className="mt-4 flex items-center gap-2 text-sm text-white/85">
                <IconDoc className="w-4 h-4 text-purple-strong" />
                <span>Ask for certification documents on your call — see</span>
                <a href="/contact" className="text-purple-ink underline underline-offset-2">Contact</a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="Compliance FAQ" title="Straight answers" />
          <div className="mt-10">
            <FaqAccordion items={faqs} />
          </div>
        </Container>
      </section>

      <FinalCta
        title="Confirm your AIS-140 requirement, free"
        subtitle="Tell us your vehicle type and registration state — we'll tell you exactly what's required and quote certified devices."
      />
    </>
  );
}
