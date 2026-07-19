import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/page-hero";
import { FinalCta } from "@/components/final-cta";
import { FaqAccordion, type Faq } from "@/components/faq-accordion";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers on AIS-140 compliance, installation, pricing, data privacy and support for Trackdown's GPS trackers, dash-cams and fleet management software.",
};

const groups: { title: string; items: Faq[] }[] = [
  {
    title: "Compliance",
    items: [
      {
        q: "Do I need an AIS-140 certified tracker for my vehicle?",
        a: "If you operate a public service vehicle — buses, taxis/cabs, school transport, or in some states goods carriers — most states require a certified VLTD for permit or fitness certificate renewal. Personal vehicles are not mandated. See our AIS-140 & Compliance page or ask us to confirm for your specific vehicle and state.",
      },
      {
        q: "Can Trackdown help with the RTO paperwork, not just the device?",
        a: "Yes — we prepare the fitment documentation your RTO requires alongside the certified install, so you're not left to interpret it yourself.",
      },
    ],
  },
  {
    title: "Installation",
    items: [
      {
        q: "How long does installation take?",
        a: "Most single-vehicle installs (OBD plug-in or hardwired) are completed same-day. Multi-vehicle fleets get a scheduled rollout so operations aren't disrupted.",
      },
      {
        q: "Do I need to bring my vehicle somewhere, or do you come to us?",
        a: "Both options exist — we install at your location or a partner garage near you, whichever is faster for your fleet.",
      },
    ],
  },
  {
    title: "Pricing",
    items: [
      {
        q: "Why isn't exact pricing listed on the site?",
        a: "Software pricing is per-vehicle and scales with fleet size and contract length, and hardware pricing depends on device type — so a quote reflects your actual fleet rather than a generic rate card. Request a quote and you'll get real numbers, fast.",
      },
      {
        q: "Are there hidden renewal or AMC fees?",
        a: "No — your Annual Maintenance Contract price is quoted upfront with your initial order, covering device health monitoring, firmware updates and priority support.",
      },
    ],
  },
  {
    title: "Data & Privacy",
    items: [
      {
        q: "Who can see my vehicle's location data?",
        a: "Only accounts you authorise on your fleet dashboard — role-based access means dispatchers, drivers and finance users each see only what they need. See our Privacy Policy for full details on data handling.",
      },
      {
        q: "Is dash-cam footage stored securely?",
        a: "Flagged event clips are uploaded to encrypted cloud storage and accessible only from your authenticated dashboard or app account.",
      },
    ],
  },
  {
    title: "Support",
    items: [
      {
        q: "What's your response time if something goes wrong?",
        a: `${site.responsePromise}, with priority handling for Enterprise accounts. Reach us by phone, WhatsApp, or the dashboard support panel.`,
      },
      {
        q: "What if a device stops reporting?",
        a: "Our platform flags offline or tampered devices automatically, and our support team follows up — you don't have to notice the gap yourself.",
      },
    ],
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: groups.flatMap((g) =>
    g.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    }))
  ),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Answers, grouped by what you're actually asking"
        subtitle="Compliance, installation, pricing, data privacy and support — still have a question? WhatsApp us and we'll answer directly."
      />

      <section className="py-20">
        <Container>
          <div className="flex flex-col gap-16">
            {groups.map((g) => (
              <div key={g.title}>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-signal">{g.title}</span>
                <div className="mt-6">
                  <FaqAccordion items={g.items} />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <FinalCta title="Still have a question?" subtitle="WhatsApp or call us — we typically reply within 2 business hours." />
    </>
  );
}
