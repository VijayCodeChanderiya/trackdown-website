import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageHero } from "@/components/page-hero";
import { PartnerForm } from "@/components/partner-form";
import { IconGrid, IconWrench, IconUsers, IconShield } from "@/components/icons";

export const metadata: Metadata = {
  title: "Become a Dealer",
  description:
    "Partner with Trackdown to resell AIS-140 certified GPS trackers, dash-cams and fleet management software in your city. Apply for territory and margin details.",
};

const reasons = [
  { icon: IconShield, title: "Certified product, real demand", copy: "AIS-140 compliance creates recurring, mandate-driven demand — you're not selling a discretionary product." },
  { icon: IconGrid, title: "Full product line", copy: "Trackers, dash-cams and the software platform give you a complete pitch, not a single SKU." },
  { icon: IconWrench, title: "Install & training support", copy: "We train your technicians and support your first installs directly." },
  { icon: IconUsers, title: "Dedicated partner support", copy: "A direct line to our team — not a generic distributor support queue." },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partner Program"
        title="Resell Trackdown in your city"
        subtitle="We're expanding our dealer network across Madhya Pradesh and beyond. If you already reach fleet owners, transport companies, or vehicle dealerships, this is a product line worth adding."
      />

      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="Why partner with us" title="What you get as a Trackdown dealer" />
          <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {reasons.map((r) => (
              <div key={r.title} className="border border-line-soft rounded-sm p-6 bg-black-raised">
                <r.icon className="w-7 h-7 text-purple-strong" />
                <h3 className="font-display font-semibold text-base mt-4">{r.title}</h3>
                <p className="mt-2 text-sm text-mist leading-relaxed">{r.copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 border-b border-line">
        <Container>
          <div className="grid md:grid-cols-3 gap-8">
            <SectionHeading eyebrow="How it works" title="Margin & territory" />
            <div className="md:col-span-2 text-mist leading-relaxed space-y-4">
              <p>
                Margin structure and territory exclusivity are discussed directly on your application
                call — they depend on your city, existing customer reach, and expected volume. We
                keep territories focused so partners aren&apos;t competing against each other for the
                same leads.
              </p>
              <p>
                Apply below with your city and business background, and our partnerships team will
                follow up with specifics for your territory.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="max-w-2xl mx-auto border border-line rounded-sm p-7 md:p-9 bg-black-raised">
            <h2 className="font-display font-semibold text-xl text-center">Apply to become a dealer</h2>
            <div className="mt-8">
              <PartnerForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
