import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageHero } from "@/components/page-hero";
import { FinalCta } from "@/components/final-cta";
import { ReviewsSection } from "@/components/reviews-section";
import { Button } from "@/components/ui/button";
import { IconTruck, IconBus, IconCar, IconDroplet, IconGauge, IconDoc } from "@/components/icons";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "How Trackdown's GPS tracking, dash-cams and fleet software help logistics fleets, school transport and rental operators run safer, more compliant fleets.",
};

const outcomes = [
  { icon: IconDroplet, title: "Fewer fuel discrepancies", copy: "Fuel-level monitoring flags unusual drops that point to theft or unauthorised detours." },
  { icon: IconGauge, title: "Safer driving patterns", copy: "Driver scorecards make harsh-braking and speeding visible, so coaching targets the right drivers." },
  { icon: IconDoc, title: "Faster compliance renewals", copy: "AIS-140 documentation prepared upfront means fewer surprises at RTO permit renewal." },
];

const slots = [
  {
    icon: IconTruck,
    industry: "Regional Trucking Fleet",
    size: "40–60 vehicles",
    challenge: "Needed AIS-140 compliance across a multi-state route network and visibility into fuel costs.",
  },
  {
    icon: IconBus,
    industry: "School Transport Operator",
    size: "15–25 buses",
    challenge: "Parents and administrators wanted live visibility into pickup/drop-off timing and route safety.",
  },
  {
    icon: IconCar,
    industry: "Cab & Rental Fleet",
    size: "20–35 vehicles",
    challenge: "Recovering vehicles that overstayed rental boundaries, plus dispute evidence for damage claims.",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="What Trackdown is built to fix on a real fleet"
        subtitle="We're building out named, verified case studies as fleets go live on the platform. Here's what the deployments we're onboarding look like today."
      >
        <Button href="/contact" size="lg">Get a demo for your fleet type</Button>
      </PageHero>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="What to expect" title="Results the platform is designed to drive" />
          <div className="mt-10 grid sm:grid-cols-3 gap-6">
            {outcomes.map((o) => (
              <div key={o.title} className="border border-line-soft rounded-sm p-6 bg-black-raised">
                <o.icon className="w-7 h-7 text-purple-strong" />
                <h3 className="font-display font-semibold text-base mt-4">{o.title}</h3>
                <p className="mt-2 text-sm text-mist leading-relaxed">{o.copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="In progress" title="Deployments we're currently onboarding" />
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {slots.map((s) => (
              <div key={s.industry} className="border border-line rounded-sm p-7 bg-black-raised flex flex-col">
                <s.icon className="w-8 h-8 text-purple-strong" />
                <h3 className="font-display font-semibold text-base mt-4">{s.industry}</h3>
                <span className="font-mono text-[11px] uppercase tracking-wide text-signal mt-1">{s.size}</span>
                <p className="mt-3 text-sm text-mist leading-relaxed flex-1">{s.challenge}</p>
                <span className="mt-5 font-mono text-[11px] uppercase tracking-wide text-mist-dim border-t border-line-soft pt-4">
                  Full write-up coming soon
                </span>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-mist max-w-2xl">
            Want a reference call with a fleet operator similar to yours before you decide? Ask during
            your demo — we&apos;ll connect you directly.
          </p>
        </Container>
      </section>

      <ReviewsSection />

      <FinalCta
        title="Be one of our first published case studies"
        subtitle="Early fleet partners get priority support and a featured spot here once results are in."
      />
    </>
  );
}
