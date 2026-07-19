import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageHero } from "@/components/page-hero";
import { FinalCta } from "@/components/final-cta";
import { Button } from "@/components/ui/button";
import { IconWrench, IconUsers, IconClock, IconPhoneApp, IconDoc } from "@/components/icons";

export const metadata: Metadata = {
  title: "How It Works — Installation & Onboarding",
  description:
    "From first consult to live tracking: how Trackdown installs GPS trackers and dash-cams, onboards your team, and supports your fleet ongoing.",
};

const steps = [
  {
    n: "01",
    icon: IconPhoneApp,
    title: "Consult",
    copy: "A short call to understand your fleet size, vehicle types, and whether AIS-140 applies. You get a device recommendation and quote — not a sales script.",
  },
  {
    n: "02",
    icon: IconWrench,
    title: "Install",
    copy: "Our install network fits trackers and dash-cams at your location or a partner garage. Single vehicles are typically done same-day; multi-vehicle fleets get a scheduled rollout plan.",
  },
  {
    n: "03",
    icon: IconUsers,
    title: "Activate & train",
    copy: "We activate your dashboard, load your vehicles, and walk dispatchers and drivers through the platform and mobile app so day one isn't a learning curve.",
  },
  {
    n: "04",
    icon: IconClock,
    title: "Ongoing support",
    copy: "AMC coverage, firmware updates, and a support line that answers — with renewal reminders so you're never caught non-compliant or unsupported.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="From first call to live tracking, without the runaround"
        subtitle="Here's exactly what happens after you reach out — no vague 'onboarding process,' just the four steps and what to expect at each."
      >
        <Button href="/contact" size="lg">Book an installation slot</Button>
      </PageHero>

      <section className="py-20 border-b border-line">
        <Container>
          <div className="grid md:grid-cols-2 gap-8">
            {steps.map((s) => (
              <div key={s.n} className="border border-line rounded-sm p-7 bg-black-raised flex gap-5">
                <div className="shrink-0">
                  <s.icon className="w-8 h-8 text-purple-strong" />
                  <span className="block font-mono text-xs text-mist-dim mt-2">{s.n}</span>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg">{s.title}</h3>
                  <p className="mt-2 text-sm text-mist leading-relaxed">{s.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <SectionHeading eyebrow="Install network" title="Indore-based, built to cover your fleet" />
            </div>
            <div className="md:col-span-2 text-mist leading-relaxed space-y-4">
              <p>
                Installation is handled by our trained network, based out of Indore and coordinated
                for fleets across Madhya Pradesh and other states we support. For multi-city fleets,
                we schedule installs at each vehicle&apos;s location so trucks and buses don&apos;t need to
                come off route.
              </p>
              <p>
                Tell us your fleet&apos;s locations when you request a demo and we&apos;ll confirm install
                coverage and timing before you commit.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <SectionHeading eyebrow="Onboarding" title="Training for dispatchers and drivers" />
            </div>
            <div className="md:col-span-2 text-mist leading-relaxed space-y-4">
              <p>
                A dashboard nobody knows how to use doesn&apos;t protect your fleet. After activation, we
                walk your dispatch team through alerts, geofences and reporting, and give drivers a
                short walkthrough of the mobile app and what triggers an SOS or alert.
              </p>
              <p>
                Enterprise accounts get a dedicated onboarding session and reference documentation for
                new hires.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="border border-line-soft rounded-sm p-8 bg-black-raised flex gap-5 items-start">
            <IconDoc className="w-8 h-8 text-purple-strong shrink-0" />
            <div>
              <h3 className="font-display font-semibold text-lg">Support SLA</h3>
              <p className="mt-2 text-sm text-mist leading-relaxed max-w-2xl">
                We respond within 2 business hours on support requests, with priority handling for
                Enterprise accounts. Reach us by phone, WhatsApp or the dashboard support panel —
                whichever&apos;s fastest for you.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <FinalCta
        title="Ready to book your install?"
        subtitle="Tell us your fleet size and location — we'll confirm timing and get you scheduled."
      />
    </>
  );
}
