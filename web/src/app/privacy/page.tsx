// Draft boilerplate — have this reviewed by counsel before launch. It needs
// real specifics once finalized: data retention windows, sub-processor names
// (cloud/SMS/maps providers actually used), and a grievance officer contact
// as required under India's DPDP Act.
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Trackdown collects, uses and protects your data, including vehicle location data.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" subtitle={`Last updated: draft — pending legal review. Applies to ${site.legalNote} and its Trackdown products and website.`} />
      <section className="py-16">
        <Container className="max-w-[720px]">
          <div className="prose-legal flex flex-col gap-8 text-mist leading-relaxed">
            <Section title="1. Information we collect">
              <p>We collect information you provide directly — name, phone number, email, company and fleet details — when you submit a form, request a demo, or contact support. If you become a customer, we collect vehicle location data, device telemetry, and (where dash-cams are installed) event-triggered video clips as part of delivering the tracking service.</p>
            </Section>
            <Section title="2. How we use it">
              <p>We use contact information to respond to enquiries, provide quotes, and deliver support. We use vehicle location and device data solely to operate the tracking and fleet management service for the account it belongs to, and to alert the account holder to configured events (geofence, ignition, tamper, SOS).</p>
            </Section>
            <Section title="3. Who can access location data">
              <p>Only users authorised on your fleet dashboard can view your vehicles&apos; location and event data. Trackdown staff access account data only to provide support or maintain the platform, and never share fleet location data with third parties for marketing purposes.</p>
            </Section>
            <Section title="4. Data storage & security">
              <p>Location data, device telemetry and dash-cam event clips are stored on encrypted cloud infrastructure. Access to production systems is restricted to authorised personnel.</p>
            </Section>
            <Section title="5. Cookies & analytics">
              <p>Our website uses cookies and similar technologies for analytics and to measure marketing campaign performance. You can control cookies through your browser settings.</p>
            </Section>
            <Section title="6. Your rights">
              <p>You can request access to, correction of, or deletion of your personal data by contacting us at <a href={`mailto:${site.email}`} className="text-purple-ink underline underline-offset-2">{site.email}</a>. Fleet/vehicle data tied to an active service contract is retained for the duration of that contract.</p>
            </Section>
            <Section title="7. Contact">
              <p>Questions about this policy can be sent to <a href={`mailto:${site.email}`} className="text-purple-ink underline underline-offset-2">{site.email}</a> or {site.addressLine}.</p>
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
