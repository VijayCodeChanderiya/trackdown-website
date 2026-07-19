import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageHero } from "@/components/page-hero";
import { IconPhoneApp, IconDoc, IconShield, IconClock } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support & Downloads",
  description: "Download the Trackdown app, find user manuals, check warranty terms, and reach support.",
};

const downloads = [
  { icon: IconPhoneApp, title: "Trackdown mobile app", copy: "iOS and Android — live tracking, alerts and reports from your phone.", cta: "App store links coming soon" },
  { icon: IconDoc, title: "Device user manuals", copy: "Setup and troubleshooting guides for every tracker and dash-cam model.", cta: "PDF manuals coming soon" },
  { icon: IconShield, title: "Warranty terms", copy: "Standard hardware warranty coverage and claim process.", cta: "Full terms coming soon" },
];

export default function SupportPage() {
  return (
    <>
      <PageHero
        eyebrow="Support"
        title="Help, manuals and downloads"
        subtitle="Existing customers — this is your quick reference. New here? Head to Contact for a demo instead."
      />
      <section className="py-20 border-b border-line">
        <Container>
          <SectionHeading eyebrow="Resources" title="Everything after you're set up" />
          <div className="mt-10 grid sm:grid-cols-3 gap-6">
            {downloads.map((d) => (
              <div key={d.title} className="border border-line-soft rounded-sm p-6 bg-black-raised">
                <d.icon className="w-7 h-7 text-purple-strong" />
                <h3 className="font-display font-semibold text-base mt-4">{d.title}</h3>
                <p className="mt-2 text-sm text-mist leading-relaxed">{d.copy}</p>
                <span className="mt-4 inline-block font-mono text-[11px] text-mist-dim uppercase tracking-wide">{d.cta}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <section className="py-20">
        <Container>
          <div className="border border-line rounded-sm p-8 bg-black-raised flex flex-col sm:flex-row gap-6 sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <IconClock className="w-8 h-8 text-signal shrink-0" />
              <div>
                <h3 className="font-display font-semibold text-lg">Need help now?</h3>
                <p className="text-sm text-mist mt-1">{site.responsePromise} — call, WhatsApp, or email.</p>
              </div>
            </div>
            <div className="flex gap-6 font-mono text-sm">
              <a href={site.phoneHref} className="text-purple-ink">{site.phoneDisplay}</a>
              <a href={`mailto:${site.email}`} className="text-purple-ink">{site.email}</a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
