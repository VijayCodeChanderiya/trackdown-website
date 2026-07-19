import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/page-hero";
import { FinalCta } from "@/components/final-cta";
import { Button } from "@/components/ui/button";
import { IconCheck, IconTruck, IconBus, IconBriefcase, IconCar, IconCone, IconKey } from "@/components/icons";
import { type ComponentType } from "react";

export const metadata: Metadata = {
  title: "Solutions by Industry",
  description:
    "GPS tracking and fleet management tuned to how you operate — logistics & trucking, school transport, field sales, rental & taxi fleets, construction, and personal vehicle security.",
};

type Solution = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  eyebrow: string;
  title: string;
  pitch: string;
  points: string[];
  cta: string;
};

const solutions: Solution[] = [
  {
    id: "logistics-trucking",
    icon: IconTruck,
    eyebrow: "Logistics & Trucking",
    title: "Know where every truck is, and prove it's compliant",
    pitch:
      "For transport companies running 10 to 200+ trucks, Trackdown combines AIS-140 certified tracking with route history, fuel monitoring and driver scorecards — so compliance and cost control run off the same dashboard.",
    points: [
      "AIS-140 certified VLTD for mandated commercial vehicles",
      "Route history, ETAs and geofenced depot/customer zones",
      "Fuel-level monitoring to flag theft or unusual consumption",
      "Driver scorecards on speeding, harsh-braking and idling",
    ],
    cta: "Protect your trucking fleet",
  },
  {
    id: "school-transport",
    icon: IconBus,
    eyebrow: "School & Staff Transport",
    title: "Give parents and administrators live peace of mind",
    pitch:
      "School and institutional transport carries the highest safety expectations on the road. Live bus tracking, route geofencing and speed alerts mean you can answer 'where is the bus?' before anyone has to ask.",
    points: [
      "AIS-140 compliant tracking for school & staff buses",
      "Route geofencing with pickup/drop-off zone alerts",
      "Speed and harsh-driving alerts sent to transport in-charge",
      "Optional cabin dash-cam for passenger safety oversight",
    ],
    cta: "Protect your school buses",
  },
  {
    id: "field-sales",
    icon: IconBriefcase,
    eyebrow: "Field Sales & Service",
    title: "Verify visits and stop unauthorised vehicle use",
    pitch:
      "For field sales and service fleets, the vehicle is the job. Confirm reps are where they say, optimise routes between visits, and get an honest picture of vehicle usage outside work hours.",
    points: [
      "Live location and visit-history for every field vehicle",
      "Geofenced customer sites with arrival/departure logs",
      "After-hours usage alerts to catch unauthorised trips",
      "Route history exportable for client or audit reporting",
    ],
    cta: "Track your field team",
  },
  {
    id: "rental-taxi",
    icon: IconCar,
    eyebrow: "Rental & Taxi Fleets",
    title: "Protect the asset, and the passenger",
    pitch:
      "Rental and cab fleets carry both an asset-protection problem and a passenger-safety expectation. Geofenced usage boundaries, driver-behaviour monitoring and dash-cam evidence cover both at once.",
    points: [
      "Geofence boundaries with instant out-of-zone alerts",
      "Engine immobilisation for recovery of overdue or stolen vehicles",
      "Driver behaviour monitoring for aggregator compliance",
      "Dual-channel dash-cam for passenger-safety and dispute evidence",
    ],
    cta: "Secure your rental fleet",
  },
  {
    id: "construction",
    icon: IconCone,
    eyebrow: "Construction & Heavy Equipment",
    title: "Stop theft of machinery that doesn't run on a road",
    pitch:
      "Heavy equipment and site vehicles go missing quietly — often noticed days later. Asset trackers with long-life battery backup and site geofencing catch movement the moment it happens.",
    points: [
      "Battery-backed asset trackers for machinery without ignition power",
      "Site geofencing with after-hours movement alerts",
      "Maintenance and service-interval reminders by usage hours",
      "Multi-site visibility from a single dashboard",
    ],
    cta: "Track your equipment",
  },
  {
    id: "personal-security",
    icon: IconKey,
    eyebrow: "Personal Vehicle Security",
    title: "Anti-theft protection for your own car or bike",
    pitch:
      "Not every customer runs a fleet. Individual owners get the same certified hardware in a simple single-device plan — built around theft prevention, not fleet operations.",
    points: [
      "Real-time location with theft and towing alerts",
      "Remote engine immobilisation from the mobile app",
      "Geofence alerts if the vehicle leaves an expected area",
      "Simple, transparent single-device pricing",
    ],
    cta: "Protect your vehicle",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Built for how your fleet actually runs"
        subtitle="Every industry watches for different risks. Pick the one closest to you — the hardware is the same, the setup is not."
      />

      {solutions.map((s) => (
        <section key={s.id} id={s.id} className="scroll-mt-20 py-20 border-b border-line">
          <Container>
            <div className="grid md:grid-cols-[1fr_1fr] gap-10 items-start">
              <div>
                <s.icon className="w-9 h-9 text-purple-strong" />
                <span className="block font-mono text-xs uppercase tracking-[0.16em] text-signal mt-4">{s.eyebrow}</span>
                <h2 className="font-display font-semibold text-2xl md:text-3xl mt-3 text-balance">{s.title}</h2>
                <p className="mt-4 text-mist leading-relaxed max-w-lg">{s.pitch}</p>
                <Button href="/contact" className="mt-7">{s.cta}</Button>
              </div>
              <ul className="flex flex-col gap-3 md:pt-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 border border-line-soft rounded-sm px-4 py-3.5 bg-black-raised">
                    <IconCheck className="w-4 h-4 text-signal mt-0.5 shrink-0" />
                    <span className="text-sm text-white/85">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      ))}

      <FinalCta
        title="Tell us which world you operate in"
        subtitle="Fleet size, vehicle types, and what you're trying to prevent — we'll recommend the exact setup."
      />
    </>
  );
}
