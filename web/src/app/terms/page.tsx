// Draft boilerplate — have this reviewed by counsel before launch, including
// device warranty terms, AMC cancellation terms, and liability limits specific
// to the actual hardware/software contracts Trackdown issues.
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of Trackdown's website, devices and fleet management software.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Service" subtitle="Last updated: draft — pending legal review." />
      <section className="py-16">
        <Container className="max-w-[720px]">
          <div className="flex flex-col gap-8 text-mist leading-relaxed">
            <Section title="1. Acceptance of terms">
              <p>By using this website or any Trackdown device or software service, you agree to these terms. If you are agreeing on behalf of a company or fleet, you confirm you have authority to bind that organisation.</p>
            </Section>
            <Section title="2. The service">
              <p>Trackdown provides GPS tracking devices, dash-cams, and fleet management software as described on this site and in your order/quote. Feature availability depends on your selected plan.</p>
            </Section>
            <Section title="3. Devices & installation">
              <p>Devices must be installed by Trackdown or an authorised installer to remain under warranty and to support AIS-140 certification claims where applicable. Tampering with or removing a device may affect service accuracy and compliance status.</p>
            </Section>
            <Section title="4. Fees & AMC">
              <p>Fees are as agreed in your quote or order. Annual Maintenance Contract terms, including renewal pricing, are disclosed at the time of your initial order.</p>
            </Section>
            <Section title="5. Acceptable use">
              <p>You agree not to use the service to track a vehicle or individual without appropriate legal right or consent to do so, and to comply with applicable law, including AIS-140 and related regulations where relevant to your vehicle category.</p>
            </Section>
            <Section title="6. Limitation of liability">
              <p>Trackdown provides tools to support fleet safety and compliance, but does not guarantee prevention of theft, accidents, or compliance outcomes. To the extent permitted by law, Trackdown&apos;s liability is limited to the fees paid for the service in the preceding 12 months.</p>
            </Section>
            <Section title="7. Governing law">
              <p>These terms are governed by the laws of India, with courts in {site.city}, {site.state} having jurisdiction.</p>
            </Section>
            <Section title="8. Contact">
              <p>Questions about these terms can be sent to <a href={`mailto:${site.email}`} className="text-purple-ink underline underline-offset-2">{site.email}</a>.</p>
            </Section>
          </div>
        </Container>
      </section>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display font-semibold text-lg text-white mb-2">{title}</h2>
      {children}
    </div>
  );
}
