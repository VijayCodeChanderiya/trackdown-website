import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageHero } from "@/components/page-hero";
import { FinalCta } from "@/components/final-cta";
import { SpecTable } from "@/components/spec-table";
import { FeatureGrid } from "@/components/feature-grid";
import { Button } from "@/components/ui/button";
import {
  IconShield, IconGeofence, IconSiren, IconGauge, IconBattery, IconPin, IconBolt,
} from "@/components/icons";
import { TrackerGlyph } from "@/components/illustrations/device-glyphs";
import { db } from "@/lib/db";

export const metadata: Metadata = {
  title: "AIS-140 Certified GPS Vehicle Trackers",
  description:
    "AIS-140 certified VLTDs, OBD plug-in, hardwired and bike/asset GPS trackers from Trackdown. Live location, geofencing, ignition alerts and SOS — compare devices and find the right fit.",
};

const columns = ["AIS-140 VLTD", "OBD Plug-in", "Hardwired", "Asset / Bike"];
const rows: [string, ...string[]][] = [
  ["AIS-140 certified", "Yes", "No", "No", "No"],
  ["Install type", "Wired, professional", "Plug-in, self-install", "Wired, professional", "Compact, adhesive/bolt-on"],
  ["Best for", "Trucks, buses, cabs", "Cars, light vehicles", "Bikes, high-theft risk", "Assets, trailers, equipment"],
  ["Engine immobilise", "Yes", "No", "Yes", "Optional"],
  ["Battery backup", "Yes, tamper alert", "Vehicle-powered", "Yes, tamper alert", "Internal, 15–45 days standby"],
  ["Update interval", "10–30 sec", "10–30 sec", "10–30 sec", "1–5 min (battery-optimised)"],
];

const features = [
  { icon: IconPin, title: "Live location", copy: "Real-time position on the map with route history and playback." },
  { icon: IconGeofence, title: "Geofencing", copy: "Draw zones and get alerted the moment a vehicle enters or exits." },
  { icon: IconBolt, title: "Ignition & engine-cut alerts", copy: "Know the moment a vehicle starts, stops, or remotely immobilise it." },
  { icon: IconGauge, title: "Speed & harsh-braking alerts", copy: "Catch risky driving before it becomes an accident or a claim." },
  { icon: IconSiren, title: "SOS panic button", copy: "One-press emergency alert sent straight to your dispatch team." },
  { icon: IconBattery, title: "Tamper & battery alerts", copy: "Get notified instantly if a device is disconnected or tampered with." },
];

const decisionRows: [string, ...string[]][] = [
  ["Truck / bus / cab fleet in a mandated state", "AIS-140 VLTD"],
  ["Personal car, want it installed today", "OBD Plug-in Tracker"],
  ["Two-wheeler, high theft-risk area", "Hardwired Tracker"],
  ["Trailer, container or heavy equipment", "Asset / Bike Tracker"],
];

export default async function GpsTrackersPage() {
  const devices = await db.product.findMany({
    where: { category: "TRACKER", published: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <>
      <PageHero
        eyebrow="Product · GPS Vehicle Trackers"
        title="AIS-140 certified trackers for every vehicle type"
        subtitle="From mandated commercial VLTDs to a five-minute plug-in for your personal car — every Trackdown tracker feeds the same live dashboard."
      >
        <Button href="/contact" size="lg">Check price & compliance fit</Button>
        <Button href="/ais-140-compliance" size="lg" variant="outline">AIS-140 requirements</Button>
      </PageHero>

      <section className="py-14 border-b border-line">
        <Container>
          <div className="border border-line rounded-sm bg-black-raised flex justify-center py-10">
            <TrackerGlyph className="w-56 h-56" />
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="Device line-up" title="Tracker types, one platform" />
          {devices.length > 0 ? (
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {devices.map((d) => (
                <Link
                  key={d.id}
                  href={`/products/gps-trackers/${d.slug}`}
                  className="border border-line rounded-sm p-6 bg-black-raised flex flex-col hover:border-purple-strong transition-colors"
                >
                  <IconShield className="w-7 h-7 text-purple-strong" />
                  <h3 className="font-display font-semibold text-base mt-4">{d.name}</h3>
                  <span className="font-mono text-[11px] uppercase tracking-wide text-signal mt-1">{d.tagline}</span>
                  <p className="mt-3 text-sm text-mist leading-relaxed flex-1">{d.description}</p>
                  <span className="mt-3 font-mono text-xs text-mist-dim">{d.priceLabel}</span>
                </Link>
              ))}
            </div>
          ) : null}
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="Compare" title="Spec comparison" />
          <div className="mt-8">
            <SpecTable columns={columns} rows={rows} />
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="Every device includes" title="Security features that matter on the road" />
          <div className="mt-10">
            <FeatureGrid features={features} />
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="Which tracker do I need?" title="Match your vehicle to the right device" />
          <div className="mt-8">
            <SpecTable columns={["Recommended device"]} rows={decisionRows} />
          </div>
          <p className="mt-6 text-sm text-mist max-w-2xl">
            Not sure which fits your fleet? Tell us your vehicle types and compliance requirements and
            we&apos;ll recommend the exact device mix — no guesswork.
          </p>
        </Container>
      </section>

      <FinalCta
        title="Get a device recommendation for your fleet"
        subtitle="Share your vehicle types and city — we'll tell you exactly which trackers you need and whether AIS-140 applies."
      />
    </>
  );
}
