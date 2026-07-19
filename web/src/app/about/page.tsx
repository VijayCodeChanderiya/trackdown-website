import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageHero } from "@/components/page-hero";
import { FinalCta } from "@/components/final-cta";
import { IconShield, IconPin, IconUsers, IconWrench } from "@/components/icons";
import { FounderMark } from "@/components/illustrations/founder-mark";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Trackdown was founded in Indore by Vijay Chanderiya to bring certified, reliable GPS tracking and fleet security to companies and individuals across India.",
};

const values = [
  { icon: IconShield, title: "Compliance without confusion", copy: "We treat AIS-140 as a service to get right for you, not fine print you have to decode yourself." },
  { icon: IconPin, title: "Local, not outsourced", copy: "Devices, dashboard and support are built and run out of Indore — decisions get made close to the customer." },
  { icon: IconUsers, title: "Priced for real fleets", copy: "From a single personal vehicle to a 200-truck fleet — security shouldn't be enterprise-only pricing." },
  { icon: IconWrench, title: "Support that answers", copy: "A response-time promise we hold ourselves to, not a ticket queue that goes quiet." },
];

const milestones = [
  { label: "Founded", copy: `${site.founder} starts Trackdown in Indore after seeing how underserved small and mid-size fleets were by enterprise-only tracking providers.` },
  { label: "Building the network", copy: "First certified AIS-140 devices and an installation network established across Madhya Pradesh." },
  { label: "Expanding", copy: "Fleet management software platform launched alongside dash-cam integration, extending support toward fleets across India." },
  { label: "Today", copy: "Serving logistics fleets, school transport, rental operators and individual vehicle owners with certified hardware and local support." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Trackdown"
        title={`Founded by ${site.founder} to make fleet security accessible`}
        subtitle="Trackdown exists because too many fleet owners were choosing between enterprise-only tracking providers and unreliable, uncertified imports. We built the option in between."
      />

      <section className="py-20 border-b border-line">
        <Container>
          <div className="grid md:grid-cols-[280px_1fr] gap-12">
            <FounderMark className="aspect-[4/5] w-full max-w-[280px]" />
            <div>
              <SectionHeading eyebrow="The founder" title="Why Trackdown started" />
              <div className="mt-6 text-mist leading-relaxed space-y-4">
                <p>
                  {`${site.founder} founded Trackdown in ${site.city} after seeing first-hand how fleet operators — transport companies, school administrators, rental fleets, and individual vehicle owners — were stuck between two bad options: expensive enterprise tracking platforms built for national conglomerates, or cheap, uncertified imports that couldn't meet AIS-140 requirements or hold up when it mattered.`}
                </p>
                <p>
                  Trackdown was built to be the option in between: certified, reliable hardware backed by
                  a real support team, priced and packaged for fleets of every size — from a single car
                  to a multi-city trucking operation.
                </p>
                <p>
                  The company is based and engineered in Indore, with an installation network built to
                  serve fleets across Madhya Pradesh and, as the network grows, pan-India.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="What we hold to" title="Values that shape how we build and support" />
          <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="border border-line-soft rounded-sm p-6 bg-black-raised">
                <v.icon className="w-7 h-7 text-purple-strong" />
                <h3 className="font-display font-semibold text-base mt-4">{v.title}</h3>
                <p className="mt-2 text-sm text-mist leading-relaxed">{v.copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="Milestones" title="From one founder's frustration to a fleet-security company" />
          <div className="mt-12 flex flex-col">
            {milestones.map((m, i) => (
              <div key={m.label} className="grid grid-cols-[100px_1fr] gap-6 pb-10 last:pb-0 relative">
                <div className="relative">
                  <span className="font-mono text-xs uppercase tracking-wide text-signal">{m.label}</span>
                </div>
                <div className={`pl-6 border-l ${i === milestones.length - 1 ? "border-transparent" : "border-line-soft"} pb-2`}>
                  <p className="text-mist leading-relaxed max-w-xl">{m.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="border border-line rounded-sm p-8 bg-black-raised flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
            <div>
              <h3 className="font-display font-semibold text-lg">Based in {site.addressLine}</h3>
              <p className="mt-2 text-sm text-mist max-w-xl">
                Serving fleets across Madhya Pradesh with an expanding pan-India install network.
                Get in touch to confirm coverage for your fleet&apos;s locations.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <FinalCta title="Talk to the team behind Trackdown" subtitle="Get a free demo and ask us anything about how we work." />
    </>
  );
}
