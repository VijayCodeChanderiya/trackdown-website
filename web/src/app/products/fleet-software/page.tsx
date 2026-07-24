import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageHero } from "@/components/page-hero";
import { FinalCta } from "@/components/final-cta";
import { FeatureGrid } from "@/components/feature-grid";
import { RadarScene } from "@/components/illustrations/radar-scene";
import { Button } from "@/components/ui/button";
import {
  IconGrid, IconGeofence, IconUsers, IconDroplet, IconWrench, IconDoc, IconPhoneApp, IconApi, IconPin,
} from "@/components/icons";
import { db } from "@/lib/db";

export const metadata: Metadata = {
  title: "Fleet Management Software & Live Tracking Dashboard",
  description:
    "The Trackdown platform: live map, geofencing, driver scorecards, fuel monitoring, maintenance reminders, reports and an API — the dashboard behind every tracker and dash-cam we sell.",
};

const features = [
  { icon: IconPin, title: "Live map & route history", copy: "Every vehicle on one map, plus full route playback for any date range." },
  { icon: IconGeofence, title: "Geofencing & alerts", copy: "Zone-based alerts, SMS/app/email notifications, and custom alert rules." },
  { icon: IconUsers, title: "Driver scorecards", copy: "Rank drivers on harsh-braking, speeding and idling to coach the right people." },
  { icon: IconDroplet, title: "Fuel monitoring", copy: "Track fuel level trends and flag suspected theft or unusual consumption." },
  { icon: IconWrench, title: "Maintenance reminders", copy: "Service and document-expiry alerts before they become a breakdown." },
  { icon: IconDoc, title: "Reports & exports", copy: "Scheduled PDF/Excel reports for ops, finance and compliance teams." },
  { icon: IconPhoneApp, title: "Owner mobile app", copy: "Check your fleet from your phone — iOS and Android." },
  { icon: IconApi, title: "API access", copy: "Pull live location and event data into your own systems (Enterprise plan)." },
];

export default async function FleetSoftwarePage() {
  const plans = await db.product.findMany({
    where: { category: "SOFTWARE", published: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <>
      <PageHero
        eyebrow="Product · Fleet Management Software"
        title="The dashboard behind every device we sell"
        subtitle="One platform for live tracking, driver behaviour, fuel, maintenance and reporting — this is what turns a GPS signal into a fleet you can actually manage."
      >
        <Button href="/contact" size="lg">See the dashboard live</Button>
        <Button href="/pricing" size="lg" variant="outline">Compare plans</Button>
      </PageHero>

      <section className="py-20 border-b border-line">
        <Container>
          <div className="border border-line rounded-sm bg-black-raised overflow-hidden">
            <div className="border-b border-line px-5 py-3 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-alert/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-signal/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-purple-strong/70" />
              <span className="ml-3 font-mono text-[11px] text-mist-dim">live.trackdown.in/fleet</span>
            </div>
            <div className="relative aspect-[16/8]">
              <RadarScene className="absolute inset-0" />
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-xs text-mist-dim uppercase tracking-widest">
                Live dashboard preview — request a demo to see real fleet data
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="Everything in one platform" title="Built for dispatchers, not just data" />
          <div className="mt-10">
            <FeatureGrid features={features} columns={4} />
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-line-soft rounded-sm p-6">
              <IconGrid className="w-7 h-7 text-purple-strong" />
              <h3 className="font-display font-semibold text-base mt-4">Works with every Trackdown device</h3>
              <p className="mt-2 text-sm text-mist leading-relaxed">
                GPS trackers and dash-cams report into the same platform, so a harsh-brake alert
                arrives with the location, the driver, and the video clip together.
              </p>
            </div>
            <div className="border border-line-soft rounded-sm p-6">
              <IconUsers className="w-7 h-7 text-purple-strong" />
              <h3 className="font-display font-semibold text-base mt-4">Role-based access</h3>
              <p className="mt-2 text-sm text-mist leading-relaxed">
                Give dispatchers, drivers and finance teams their own view — nobody sees more than
                they need.
              </p>
            </div>
            <div className="border border-line-soft rounded-sm p-6">
              <IconApi className="w-7 h-7 text-purple-strong" />
              <h3 className="font-display font-semibold text-base mt-4">Enterprise integration</h3>
              <p className="mt-2 text-sm text-mist leading-relaxed">
                API access to pipe live location and event data into your own ERP, dispatch or
                billing systems.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {plans.length > 0 ? (
        <section className="py-20 border-b border-line">
          <Container>
            <SectionHeading eyebrow="Software plans" title="Choose the plan that fits your fleet" />
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {plans.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/fleet-software/${p.slug}`}
                  className="border border-line rounded-sm p-6 bg-black-raised flex flex-col hover:border-purple-strong transition-colors"
                >
                  <IconGrid className="w-7 h-7 text-purple-strong" />
                  <h3 className="font-display font-semibold text-base mt-4">{p.name}</h3>
                  <span className="font-mono text-[11px] uppercase tracking-wide text-signal mt-1">{p.tagline}</span>
                  <p className="mt-3 text-sm text-mist leading-relaxed flex-1">{p.description}</p>
                  <span className="mt-3 font-mono text-xs text-mist-dim">{p.priceLabel}</span>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <FinalCta
        title="Walk through the dashboard with your own fleet in mind"
        subtitle="We'll show you live tracking, alerts and reporting using a sample fleet sized like yours."
      />
    </>
  );
}
