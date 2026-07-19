import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { LeadForm } from "@/components/lead-form";
import { IconPin, IconClock } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Free Demo",
  description:
    "Get a free fleet demo, request a quote, or reach Trackdown directly by phone or WhatsApp. Indore-based, pan-India support.",
};

export default function ContactPage() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-14">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">Contact</span>
            <h1 className="font-display font-semibold text-3xl md:text-4xl mt-3 text-balance">
              Get a free fleet demo
            </h1>
            <p className="mt-4 text-mist leading-relaxed max-w-md">
              Tell us about your fleet and we&apos;ll recommend the right devices, confirm any AIS-140
              requirement, and quote a price — no obligation.
            </p>

            <div className="mt-8 flex items-center gap-3 border border-line-soft rounded-sm px-5 py-4 bg-black-raised">
              <IconClock className="w-5 h-5 text-signal shrink-0" />
              <span className="text-sm text-white/85">{site.responsePromise}</span>
            </div>

            <div className="mt-8 flex flex-col gap-4">
              <a href={site.phoneHref} className="flex items-center gap-3 text-white/90 hover:text-white">
                <span className="font-mono text-xs uppercase tracking-wide text-mist-dim w-20 shrink-0">Call</span>
                {site.phoneDisplay}
              </a>
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/90 hover:text-white">
                <span className="font-mono text-xs uppercase tracking-wide text-mist-dim w-20 shrink-0">WhatsApp</span>
                Chat with us
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-white/90 hover:text-white">
                <span className="font-mono text-xs uppercase tracking-wide text-mist-dim w-20 shrink-0">Email</span>
                {site.email}
              </a>
              <div className="flex items-start gap-3 text-white/90">
                <span className="font-mono text-xs uppercase tracking-wide text-mist-dim w-20 shrink-0 pt-0.5">Office</span>
                <span className="flex items-start gap-2">
                  <IconPin className="w-4 h-4 text-purple-strong mt-0.5 shrink-0" />
                  {site.addressLine}
                </span>
              </div>
            </div>

            <div className="mt-8 aspect-[4/3] sm:aspect-video rounded-sm border border-line radar-grid flex items-center justify-center">
              <span className="font-mono text-xs text-mist-dim uppercase tracking-widest">Map — Google Business Profile embed</span>
            </div>
          </div>

          <div className="border border-line rounded-sm p-7 md:p-9 bg-black-raised">
            <LeadForm source="contact-page" />
          </div>
        </div>
      </Container>
    </section>
  );
}
