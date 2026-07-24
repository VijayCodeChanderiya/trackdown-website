import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageHero } from "@/components/page-hero";
import { FinalCta } from "@/components/final-cta";
import { SpecTable } from "@/components/spec-table";
import { FeatureGrid } from "@/components/feature-grid";
import { Button } from "@/components/ui/button";
import { IconCam, IconEye, IconCloud, IconSiren, IconGauge, IconShield } from "@/components/icons";
import { DashcamGlyph } from "@/components/illustrations/device-glyphs";
import { db } from "@/lib/db";

export const metadata: Metadata = {
  title: "Dash Cams for Fleets & Personal Vehicles",
  description:
    "Single and dual-channel dash-cams with AI driver monitoring from Trackdown — cloud storage, event-linked video clips, and insurance-ready footage for trucks, cabs and personal vehicles.",
};

const storageOptions: [string, ...string[]][] = [
  ["Onboard storage", "MicroSD, loop recording, event-locked clips retained"],
  ["Cloud backup", "Automatic upload of flagged events (harsh brake, collision, SOS)"],
  ["Retention", "Configurable by plan — see Pricing for cloud retention windows"],
  ["Access", "View and download clips from the fleet dashboard or mobile app"],
];

const features = [
  { icon: IconEye, title: "AI driver monitoring", copy: "Flags drowsiness, phone use and distraction, with an in-cab alert." },
  { icon: IconCloud, title: "Cloud-linked events", copy: "Harsh-brake or collision events auto-upload a video clip to the dashboard." },
  { icon: IconSiren, title: "Collision & impact detection", copy: "G-sensor locks and saves footage the moment an impact is detected." },
  { icon: IconGauge, title: "Speed-linked footage", copy: "Cross-reference GPS speed data with the exact video moment." },
  { icon: IconShield, title: "Insurance-ready evidence", copy: "Timestamped, tamper-proof footage for claims and dispute resolution." },
  { icon: IconCam, title: "Night vision", copy: "IR-assisted recording keeps footage usable after dark." },
];

export default async function DashCamsPage() {
  const models = await db.product.findMany({
    where: { category: "DASHCAM", published: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <>
      <PageHero
        eyebrow="Product · Dash Cams"
        title="Footage that backs up every alert your tracker sends"
        subtitle="Single-channel, dual-channel and AI driver-monitoring dash-cams — every clip links to the fleet dashboard, so a harsh-brake alert always comes with the video that explains it."
      >
        <Button href="/contact" size="lg">Bundle with a tracker & save</Button>
        <Button href="/pricing" size="lg" variant="outline">See bundle pricing</Button>
      </PageHero>

      <section className="py-14 border-b border-line">
        <Container>
          <div className="border border-line rounded-sm bg-black-raised flex justify-center py-10">
            <DashcamGlyph className="w-56 h-56" />
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="Model line-up" title="Choose the coverage your vehicles need" />
          {models.length > 0 ? (
            <div className="mt-10 grid sm:grid-cols-3 gap-5">
              {models.map((m) => (
                <Link
                  key={m.id}
                  href={`/products/dash-cams/${m.slug}`}
                  className="border border-line rounded-sm p-6 bg-black-raised flex flex-col hover:border-purple-strong transition-colors"
                >
                  <IconCam className="w-7 h-7 text-purple-strong" />
                  <h3 className="font-display font-semibold text-base mt-4">{m.name}</h3>
                  <span className="font-mono text-[11px] uppercase tracking-wide text-signal mt-1">{m.tagline}</span>
                  <p className="mt-3 text-sm text-mist leading-relaxed flex-1">{m.description}</p>
                  <span className="mt-3 font-mono text-xs text-mist-dim">{m.priceLabel}</span>
                </Link>
              ))}
            </div>
          ) : null}
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="Footage & storage" title="Where your video goes, and when" />
          <div className="mt-8">
            <SpecTable columns={["Details"]} rows={storageOptions} />
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="Built in" title="Every dash-cam includes" />
          <div className="mt-10">
            <FeatureGrid features={features} />
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border border-line-soft rounded-sm p-7 bg-black-raised">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-signal">Use case</span>
              <h3 className="font-display font-semibold text-lg mt-3">Insurance & dispute evidence</h3>
              <p className="mt-3 text-sm text-mist leading-relaxed">
                When an accident claim or a liability dispute comes down to &ldquo;what actually happened,&rdquo;
                timestamped dash-cam footage tied to GPS speed and location data settles it in minutes,
                not weeks.
              </p>
            </div>
            <div className="border border-line-soft rounded-sm p-7 bg-black-raised">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-signal">Use case</span>
              <h3 className="font-display font-semibold text-lg mt-3">Driver coaching & passenger safety</h3>
              <p className="mt-3 text-sm text-mist leading-relaxed">
                Cabin-facing footage and AI drowsiness alerts help fleet managers coach drivers
                proactively — and reassure parents and passengers that the ride is being watched over.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <FinalCta
        title="Bundle a dash-cam with your tracker"
        subtitle="Get a combined quote for GPS tracking and dash-cam coverage across your fleet."
      />
    </>
  );
}
