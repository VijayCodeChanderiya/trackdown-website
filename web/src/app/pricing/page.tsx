import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageHero } from "@/components/page-hero";
import { FinalCta } from "@/components/final-cta";
import { Button } from "@/components/ui/button";
import { IconCheck, IconPin, IconCam, IconGrid, IconShield } from "@/components/icons";

export const metadata: Metadata = {
  title: "Pricing & Plans",
  description:
    "Trackdown pricing for GPS trackers, dash-cams and fleet management software — Basic, Business and Enterprise plans, hardware bundles, and transparent AMC renewal.",
};

type Tier = {
  name: string;
  tagline: string;
  price: string;
  cta: { label: string; href: string };
  featured?: boolean;
  features: string[];
};

const tiers: Tier[] = [
  {
    name: "Basic",
    tagline: "Single vehicles & small fleets",
    price: "Request pricing",
    cta: { label: "Get a quote", href: "/contact" },
    features: [
      "Live location & route history",
      "Geofencing (up to 3 zones/vehicle)",
      "Ignition & SOS alerts",
      "Mobile app access",
      "Email/SMS alerts",
    ],
  },
  {
    name: "Business",
    tagline: "Growing fleets that need control",
    price: "Request pricing",
    cta: { label: "Get a quote", href: "/contact" },
    featured: true,
    features: [
      "Everything in Basic",
      "Unlimited geofences",
      "Driver scorecards & behaviour alerts",
      "Fuel monitoring",
      "Maintenance reminders",
      "Scheduled reports (PDF/Excel)",
    ],
  },
  {
    name: "Enterprise",
    tagline: "Custom fleets & integrations",
    price: "Custom quote",
    cta: { label: "Talk to sales", href: "/contact" },
    features: [
      "Everything in Business",
      "API access",
      "Dash-cam event integration",
      "Dedicated account manager",
      "Custom SLA & onboarding",
    ],
  },
];

const hardware = [
  { icon: IconPin, name: "GPS Vehicle Trackers", copy: "AIS-140 VLTD, OBD, hardwired & asset trackers" },
  { icon: IconCam, name: "Dash Cams", copy: "Single, dual-channel & AI driver-monitoring models" },
  { icon: IconGrid, name: "Tracker + Dash-cam Bundle", copy: "Combined hardware quote, one install visit" },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Plans that scale from one vehicle to a full fleet"
        subtitle="Software plans below cover the platform. Hardware (trackers, dash-cams) is quoted separately based on device type and fleet size — see the breakdown further down."
      >
        <Button href="/contact" size="lg">Get an exact quote for my fleet</Button>
      </PageHero>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="Software plans" title="Per-vehicle, per-month — billed to fit your fleet" />
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {tiers.map((t) => (
              <div
                key={t.name}
                className={`rounded-sm p-7 flex flex-col border ${
                  t.featured ? "border-purple bg-gradient-to-b from-purple-deep/40 to-black-raised" : "border-line bg-black-raised"
                }`}
              >
                {t.featured ? (
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal mb-3">Most popular</span>
                ) : null}
                <h3 className="font-display font-semibold text-xl">{t.name}</h3>
                <p className="mt-1 text-sm text-mist">{t.tagline}</p>
                <div className="mt-6 font-display text-2xl text-white/90">{t.price}</div>
                <ul className="mt-6 flex flex-col gap-3 flex-1">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/85">
                      <IconCheck className="w-4 h-4 text-signal mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button href={t.cta.href} variant={t.featured ? "primary" : "outline"} className="mt-7">
                  {t.cta.label}
                </Button>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-mist-dim max-w-2xl">
            We quote per-vehicle software pricing on a call so it reflects your actual fleet size and
            contract length — no fixed public rate card, so you never overpay for a fleet of 3 using a
            rate card built for a fleet of 300.
          </p>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="Hardware" title="Devices, quoted to your fleet" />
          <div className="mt-10 grid sm:grid-cols-3 gap-5">
            {hardware.map((h) => (
              <div key={h.name} className="border border-line rounded-sm p-6 bg-black-raised">
                <h.icon className="w-7 h-7 text-purple-strong" />
                <h3 className="font-display font-semibold text-base mt-4">{h.name}</h3>
                <p className="mt-2 text-sm text-mist leading-relaxed">{h.copy}</p>
                <span className="mt-4 inline-block font-mono text-xs text-signal">Price on request</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="border border-line-soft rounded-sm p-8 bg-black-raised flex gap-5 items-start">
            <IconShield className="w-8 h-8 text-purple-strong shrink-0" />
            <div>
              <h3 className="font-display font-semibold text-lg">Transparent AMC & renewal</h3>
              <p className="mt-2 text-sm text-mist leading-relaxed max-w-2xl">
                Your Annual Maintenance Contract price is quoted upfront alongside your initial order —
                not sprung on you at renewal. It covers device health monitoring, firmware updates and
                priority support.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <FinalCta
        title="Get pricing sized to your fleet"
        subtitle="Share your vehicle count and device needs — we'll send an exact quote, not a generic rate card."
      />
    </>
  );
}
