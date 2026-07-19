# Trackdown — Website Product Requirements Document

**Company:** Trackdown (Indore, Madhya Pradesh, India)
**Founder:** Vijay Chanderiya
**Category:** GPS vehicle tracking, fleet management software, dash-cams, custom fleet-security solutions
**Document owner:** Website workstream
**Status:** Draft v1.0 — for founder review
**Date:** 18 July 2026

---

## 1. Executive Summary

Trackdown builds GPS tracking hardware, fleet management software, dash-cams and
custom fleet-security solutions for companies and individuals who operate vehicle
fleets out of Indore and across India. The company does not yet have a website.

This PRD defines a **13–15 page** marketing and lead-generation website whose job is to:

1. Generate qualified inbound leads (demo requests, quote requests, dealer
   enquiries) from fleet owners, transport companies, schools, and individual
   vehicle owners.
2. Establish Trackdown as a credible, compliant (AIS-140), locally-rooted
   security and tracking technology company — not a generic import reseller.
3. Rank organically for the commercial-intent and compliance-driven searches
   this category runs on ("AIS-140 GPS tracker", "fleet management software
   India", "GPS tracker dealer Indore", etc.).
4. Feed every captured lead into Trackdown's CRM so no enquiry is lost.

This is a **product + service marketing site**, not the tracking platform
itself — the live map/dashboard product is a separate authenticated
application that this site links out to (a "Login" / "Track your fleet" entry
point), consistent with how Trackdown's future CRM (this repository) will
consume leads captured here.

---

## 2. Business Context & Target Personas

Trackdown sells into a market with one unusual dynamic: **India's AIS-140
mandate**. Commercial vehicles (public transport, school buses, cabs, goods
carriers in several states) are legally required to fit a certified Vehicle
Location Tracking Device (VLTD). That single regulation is both Trackdown's
biggest trust asset and its highest-intent SEO opportunity — buyers aren't
just shopping, many are searching because they *must* comply.

### Primary personas

| Persona | Who they are | What they need from the site |
|---|---|---|
| **Fleet / Transport Manager** | Runs 10–200+ trucks, buses, or cabs for a logistics or transport company | Proof of AIS-140 compliance, live tracking + driver behaviour + route/fuel data, a fast quote path |
| **School / Institution Transport In-charge** | Manages a school or college bus fleet | Student safety framing, parent-facing tracking, geofencing on routes, mandatory-compliance reassurance |
| **SME Fleet Owner** | Owns 2–20 delivery, service, or rental vehicles | Simple pricing, easy install, dash-cam for dispute/insurance evidence, WhatsApp-speed support |
| **Individual Vehicle Owner** | Car or two-wheeler owner buying for security | Anti-theft framing, geofence alerts, engine immobilise, one-device pricing |
| **Enterprise / Custom Buyer** | Banks (cash vans), construction, oil & gas, corporate fleets | Custom integration, API/data export, dedicated account manager, high-value asset protection |
| **Prospective Dealer/Partner** | Wants to resell Trackdown hardware in their city | Margin structure, territory availability, partner application path |

---

## 3. Objectives & Success Metrics

| Objective | Metric | 90-day target after launch |
|---|---|---|
| Generate leads | Demo/quote form submissions + WhatsApp clicks + call-tracking calls | Baseline in month 1, then track month-over-month growth |
| Qualify traffic, not just volume | Lead-to-qualified-lead rate (sales-reported) | ≥ 25% |
| Rank for compliance + commercial keywords | Top-10 rankings for 15 priority keywords (see §7) | 8 of 15 |
| Win local search | Google Business Profile visibility for "GPS tracker Indore" / "fleet management Indore" | Appear in local 3-pack |
| Keep the funnel fast | Core Web Vitals (LCP, INP, CLS) | All "Good" in Search Console |
| Reduce lead leakage | % of leads auto-synced to CRM within 1 minute | 100% |

---

## 4. Site Architecture (Sitemap)

15 pages, grouped into five functional clusters. Legal/utility pages are listed
but not counted toward the "content" page total.

```
COMPANY                    PRODUCTS                   SOLUTIONS
├─ Home                    ├─ GPS Vehicle Trackers     ├─ Solutions by Industry
├─ About Us / Our Story    ├─ Dash Cams                │  (hub page, jump links to:
└─ Become a Dealer         └─ Fleet Management          │   Logistics & Trucking,
                              Software (platform)        │   School & Staff Transport,
                                                          │   Field Sales & Service,
TRUST                       CONVERT                      │   Rental & Taxi Fleets,
├─ AIS-140 & Compliance     ├─ Pricing & Plans           │   Construction & Heavy
├─ Case Studies             ├─ Contact / Get a Demo      │   Equipment, Personal
└─ FAQ                      └─ (WhatsApp + Call widgets   │   Vehicle Security)
                                on every page)            └─ How It Works / Installation

RESOURCES                   UTILITY (footer, not counted in 13–15)
└─ Blog & Resources         ├─ Privacy Policy
                             ├─ Terms of Service
                             └─ Support & Downloads (app links, manuals)
```

**Primary nav (7 items):** Products ▾ · Solutions ▾ · AIS-140 Compliance ·
Pricing · Case Studies · Blog · Contact
**Persistent elements on every page:** sticky header with phone number +
WhatsApp icon, floating "Get a Free Demo" button, footer with Google Business
Profile / map embed for local SEO.

---

## 5. Page-by-Page Specification

Each entry: purpose, must-have sections, primary CTA, and SEO angle.

### 5.1 Home
- **Purpose:** Convert cold traffic in one scroll; route warm traffic to the right product/solution.
- **Sections:** Hero (headline + primary CTA + trust strip: "AIS-140 Certified · X+ vehicles tracked · Indore-based, pan-India support"), product overview (3 cards: Trackers / Dash-cams / Fleet Software), solutions-by-industry strip, AIS-140 compliance callout, how it works (3–4 steps), client logos / case study teaser, founder credibility line, FAQ teaser, final CTA band.
- **Primary CTA:** "Get a Free Fleet Demo"
- **SEO target:** `GPS tracking company Indore`, `fleet management solutions India`, brand queries.

### 5.2 About Us / Our Story
- **Purpose:** Build trust — Trackdown is a real, founder-led Indore company, not a drop-shipper.
- **Sections:** Vijay Chanderiya's founder story (why Trackdown was started, problem being solved), mission/values, timeline/milestones, team/installation network snapshot, certifications & partnerships, Indore office/service-area map.
- **Primary CTA:** "Talk to our team"
- **SEO target:** `Trackdown India`, `Vijay Chanderiya Trackdown`, `GPS tracking company Indore`.

### 5.3 GPS Vehicle Trackers (product)
- **Purpose:** Convert the AIS-140-driven buyer and the security-driven individual buyer.
- **Sections:** Device line-up (AIS-140 certified VLTD for commercial vehicles, OBD plug-in tracker, hardwired tracker, bike/asset tracker), spec comparison table, key features (live location, geofencing, ignition/engine-cut alerts, speed & harsh-braking alerts, SOS panic button, battery-backup tamper alert), certifications badge block, "which tracker do I need" mini-quiz or decision table.
- **Primary CTA:** "Check price & compliance fit"
- **SEO target:** `AIS-140 certified GPS tracker`, `VLTD device price`, `GPS tracker for trucks/cars`.

### 5.4 Dash Cams (product)
- **Purpose:** Sell the evidence/safety/insurance angle, often as an add-on to a tracker order.
- **Sections:** Model line-up (single-channel, dual-channel front+cabin, AI driver-monitoring variant if available), footage/cloud-storage options, integration with the fleet platform (linked events: harsh brake + video clip), use cases (insurance claims, driver coaching, passenger safety).
- **Primary CTA:** "Bundle with a tracker & save" / "Get a quote"
- **SEO target:** `dash cam for commercial vehicles India`, `AI dash cam fleet`, `dash cam with GPS tracking`.

### 5.5 Fleet Management Software (product)
- **Purpose:** Show the platform, not just the hardware — this is what justifies recurring revenue and differentiates from a pure-hardware competitor.
- **Sections:** Live map/dashboard screenshots, feature grid (route history, geofencing & alerts, driver scorecards, fuel monitoring, maintenance reminders, reports & exports, mobile app for owners, API for enterprise), integrations, "request a live walkthrough."
- **Primary CTA:** "See the dashboard live"
- **SEO target:** `fleet management software India`, `vehicle tracking software for logistics companies`.

### 5.6 Solutions by Industry (hub + sub-sections)
- **Purpose:** Let each persona self-identify in under 5 seconds.
- **Sections (jump-linked cards, each with its own short pitch + CTA):** Logistics & Trucking, School & Staff Transport, Field Sales & Service Fleets, Car/Bike Rental & Taxi Fleets, Construction & Heavy Equipment, Personal Vehicle Security.
- **Primary CTA:** persona-specific ("Protect your school buses", "Track your delivery fleet", …)
- **SEO target:** `school bus tracking system India`, `GPS tracking for logistics companies`, `fleet tracking for rental cars`.

### 5.7 AIS-140 & Compliance (trust/authority page)
- **Purpose:** Own this topic — it is Trackdown's single strongest SEO and trust asset.
- **Sections:** What AIS-140 is and who it applies to, penalties for non-compliance, how Trackdown's devices meet the standard (certification numbers/proof), installation & RTO paperwork support, state-wise rollout notes, FAQ.
- **Primary CTA:** "Check if your fleet needs AIS-140"
- **SEO target:** `AIS-140 rules explained`, `AIS-140 mandatory states`, `VLTD certified device list`.

### 5.8 How It Works / Installation & Onboarding
- **Purpose:** Remove the biggest objection — "is this complicated to install and use?"
- **Sections:** 4-step process (Consult → Install → Activate & train → Ongoing support), install network/coverage map, average install time, onboarding & training for drivers/dispatchers, support SLAs (phone/WhatsApp response time, AMC).
- **Primary CTA:** "Book an installation slot"
- **SEO target:** `GPS tracker installation India`, `fleet management onboarding`.

### 5.9 Pricing & Plans
- **Purpose:** Qualify leads before they call — reduce low-intent enquiries.
- **Sections:** Hardware pricing tiers (per device type), software subscription tiers (Basic / Business / Enterprise, feature comparison table), bundle offers (tracker + dash-cam), custom/enterprise "contact us" tier, transparent AMC/renewal pricing note.
- **Primary CTA:** "Get an exact quote for my fleet size"
- **SEO target:** `GPS tracker price India`, `fleet management software pricing`.

### 5.10 Case Studies / Client Stories
- **Purpose:** Third-party proof, segmented by persona so each visitor finds a mirror of themselves.
- **Sections:** 4–6 short case studies (industry, fleet size, problem, Trackdown solution, measurable result — e.g., "18% fuel cost reduction," "zero missed school pickups"), client logos, video testimonial slot (future).
- **Primary CTA:** "Get results like this for your fleet"
- **SEO target:** long-tail, supports trust rather than rankings directly.

### 5.11 Blog & Resources
- **Purpose:** Capture top-of-funnel, informational search demand and feed internal links to product/solution/compliance pages.
- **Initial content pillars:** AIS-140/compliance explainers, "how to reduce fleet fuel cost," "GPS tracker vs dash-cam — do you need both," "school bus safety technology," buyer's guides, state RTO/permit explainers.
- **Primary CTA:** contextual, links into relevant product/solution page.
- **SEO target:** the full informational long-tail cluster (see §7).

### 5.12 FAQ
- **Purpose:** Reduce support load and pick up FAQ-schema rich results.
- **Sections:** Grouped by topic — Compliance, Installation, Pricing, Data/Privacy, Support.
- **Primary CTA:** "Still have questions? WhatsApp us."

### 5.13 Contact / Get a Free Demo
- **Purpose:** The main conversion page; also the destination for every CTA site-wide.
- **Sections:** Lead form (name, phone, company, fleet size, vehicle type, city — kept short), click-to-WhatsApp, click-to-call with call tracking, office address + embedded map, response-time promise.
- **Primary CTA:** the form itself.
- **Note:** form submissions must POST to the CRM (this repository) via API/webhook — see §9.

### 5.14 Become a Dealer / Partner
- **Purpose:** Open a B2B channel-sales motion separate from end-customer leads.
- **Sections:** Why partner with Trackdown, margin/territory model, support provided to dealers, partner application form.
- **Primary CTA:** "Apply to become a dealer"
- **SEO target:** `GPS tracker dealership India`, `become GPS tracking dealer`.

### 5.15 Support & Downloads (utility)
- **Sections:** Mobile app store links, user manuals/PDF downloads, warranty terms, support contact.

**Footer utility pages (not counted in the 13–15):** Privacy Policy, Terms of
Service — required for Google Ads/Business Profile compliance and to state
GPS/location data handling practices, which matters to security-conscious
buyers.

---

## 6. Lead Capture & Conversion Strategy

- **Multiple lead paths by intent:** short quote form (low friction, used on Pricing/product pages), fuller demo-request form (Contact page), one-click WhatsApp (dominant channel for Indian SMB/B2B enquiries — must be on every page, not buried in footer), click-to-call with call tracking number so phone leads are measurable.
- **Progressive qualification:** every form asks fleet size + vehicle type + city — enough for sales to triage without adding friction that kills conversion.
- **Response-time promise:** state it on the page ("We respond within 2 business hours") — in this category, speed of response is a competitive differentiator.
- **CRM sync:** every submission (form, WhatsApp click event, call) should push to Trackdown's CRM in real time, tagged with source page and campaign/UTM, so nothing is manually re-entered and follow-up SLAs can be tracked.
- **Retargeting:** install Meta Pixel + Google Ads tag from day one — fleet-buying decisions are rarely made on the first visit.

---

## 7. SEO Strategy

### 7.1 Keyword clusters

| Cluster | Intent | Example terms | Primary landing page |
|---|---|---|---|
| Compliance | High commercial intent | AIS-140 certified GPS tracker, VLTD device price, mandatory GPS tracking India | AIS-140 & Compliance |
| Category/commercial | High commercial intent | GPS tracking device for trucks, fleet management software India, dash cam for commercial vehicles | Product pages |
| Local | High commercial intent, local pack | GPS tracker dealer Indore, fleet management company Indore, vehicle tracking Madhya Pradesh | Home, Contact, GBP |
| Persona/use-case | Mid intent | school bus tracking system India, GPS tracking for logistics companies, fleet tracking for rental cars | Solutions pages |
| Informational | Top of funnel | how does GPS tracking reduce fuel cost, AIS-140 rules explained, GPS tracker vs dash cam | Blog |
| Brand | Navigational | Trackdown GPS, Trackdown India, Vijay Chanderiya Trackdown | Home, About |

### 7.2 Technical SEO
- Server-side rendered or statically generated pages (no client-side-only rendering of primary content) so product/compliance pages are fully crawlable.
- `sitemap.xml` + `robots.txt`, canonical tags on every page, clean URL slugs matching the sitemap above.
- Structured data: `Organization`/`LocalBusiness`, `Product` (trackers, dash-cams), `FAQPage`, `BreadcrumbList`, `AggregateRating`/`Review` once testimonials exist.
- Core Web Vitals budget: LCP < 2.5s, INP < 200ms, CLS < 0.1 — mobile-first, since most category research in India happens on phones.
- Image alt text and file names carry keywords naturally (device shots, dashboard screenshots) — never keyword-stuffed.
- Internal linking discipline: every blog post links to at least one product/solution/compliance page; every solution page links back to relevant products.

### 7.3 Local SEO
- Google Business Profile fully built out (category: GPS tracking service / Vehicle tracking service), with service area covering Indore + supported cities, posts, and Q&A monitored.
- NAP (Name, Address, Phone) consistency across site footer, GBP, and directory listings.
- Location-anchored content on Home/Contact ("GPS tracking & fleet management, based in Indore, serving fleets across Madhya Pradesh and pan-India").

### 7.4 Content plan (first 90 days)
1. AIS-140 explainer (pillar page, feeds Compliance page)
2. "AIS-140 mandatory states & vehicle categories 2026" (timely, high-intent)
3. "GPS tracker vs dash-cam — do you need both?"
4. "How fleet tracking reduces fuel cost — real numbers"
5. "School bus safety technology: what every institution should ask for"
6. "How to choose a fleet management software in India — checklist"

---

## 8. Design & UX Guidelines

- **Brand mood:** secure, technical, trustworthy, modern-industrial — not generic corporate SaaS, not a cheap import-reseller look. Visuals should feel closer to "engineering/security company" than "startup app."
- **Imagery:** real fleet vehicles, Indore/India roads, actual device product photography, live dashboard/map UI screenshots. Avoid generic stock-office photography — this category's buyers trust specificity, not polish.
- **Trust signals placed above the fold where relevant:** AIS-140 certification badge, "X+ vehicles tracked," years in operation, install network coverage, response-time promise.
- **Mobile-first:** majority of first research touches in this category happen on mobile in India; forms, click-to-call, and click-to-WhatsApp must be thumb-reachable on every page.
- **Accessibility:** WCAG AA color contrast, keyboard-navigable forms and nav, real alt text (not filler), visible focus states.
- **Performance budget:** treat page weight and Core Web Vitals as a design constraint, not an afterthought — hero imagery and dashboard screenshots must be served responsively/compressed.
- **Language:** launch in English; plan a Hindi toggle for Solutions/Compliance/Pricing pages in a later phase, since regional-language content materially widens reach for this buyer base.

---

## 9. Technical Requirements & Stack Recommendation

Two viable tracks — recommendation depends on how soon Trackdown wants the
site's leads and (eventually) a customer-facing tracking portal to integrate
with this CRM repository.

| | Track A — Fast launch | Track B — Scalable custom (recommended) |
|---|---|---|
| Stack | WordPress + a performance-focused theme + Yoast/RankMath SEO | Next.js (React) + headless CMS (e.g. Sanity/Strapi) |
| Best for | Getting live fast, founder self-edits blog/content without a developer | Best Core Web Vitals, cleanest path to later integrate a live customer login/tracking portal, easiest to wire directly into the CRM in this repo |
| Hosting | Managed WordPress host with CDN, India-region edge | Vercel/Netlify or similar, India-region edge |
| Trade-off | Slightly weaker performance ceiling, more plugin maintenance | Higher upfront build cost/time, needs a developer for content-model changes |

**Recommendation:** Track B, given Trackdown's roadmap includes a fleet
dashboard/portal and this CRM repository — a headless, API-first site avoids
rebuilding lead-capture plumbing twice.

**Lead delivery:** all forms (Contact, Pricing quote, Dealer application)
submit to a single lead-intake API endpoint, which writes into the CRM in
this repository (`vc_base_CRM`) as the system of record, tagged with source
page, UTM parameters, and persona. WhatsApp click events and call-tracking
numbers should log the same way so sales sees one unified lead list.

**Analytics stack:** GA4 + Google Search Console + Google Tag Manager +
Meta Pixel + a call-tracking number (e.g. via a virtual number provider) +
GBP Insights.

---

## 10. Content & Asset Checklist (needed from Trackdown)

- [ ] Founder bio, photo, and origin story (About page)
- [ ] Product photography — all tracker models, dash-cam models
- [ ] Dashboard/live-map screenshots or a demo account for screenshotting
- [ ] AIS-140 certification documents/numbers (for the Compliance page)
- [ ] Pricing sheets (hardware + subscription tiers, current as of launch)
- [ ] 4–6 client references willing to be named in case studies (industry, fleet size, result)
- [ ] Company registration details, GST, and legal entity name (for footer/Terms/Privacy)
- [ ] Service-area list (cities/states currently supported for install + AMC)
- [ ] Logo, brand colors if any exist already, any existing marketing materials
- [ ] Support contact numbers/WhatsApp Business number, official email

---

## 11. Analytics & Tracking Plan

| What | Tool | Why |
|---|---|---|
| Traffic & behaviour | GA4 | funnel and channel reporting |
| Search performance | Google Search Console | keyword/ranking/indexing health |
| Tag management | Google Tag Manager | manage pixels without redeploys |
| Ad retargeting | Meta Pixel, Google Ads tag | remarketing to non-converting visitors |
| Call attribution | Call-tracking number per major channel | tie phone leads to source |
| Local visibility | GBP Insights | track local-pack performance |
| Lead source of truth | CRM (this repo) | every lead, tagged by page/campaign |

---

## 12. Phased Delivery Plan

| Phase | Scope | Approx. duration |
|---|---|---|
| **0 — Foundation** | Finalize this PRD, collect assets (§10), confirm stack (§9), wireframes for Home/Product/Contact | 1–2 weeks |
| **1 — Core build** | Home, About, 3 product pages, Pricing, Contact, AIS-140 Compliance | 3–4 weeks |
| **2 — Conversion & trust** | Solutions hub + 6 sub-sections, Case Studies, FAQ, Dealer page, lead-CRM integration, analytics | 2–3 weeks |
| **3 — SEO & content** | Blog setup + first 6 posts, schema markup, GBP optimization, sitemap/technical SEO pass | 2 weeks (overlaps Phase 2) |
| **4 — QA & launch** | Cross-device QA, Core Web Vitals pass, accessibility pass, redirects/legal pages, go-live | 1 week |

---

## 13. Open Questions for Vijay

1. Which cities/states does Trackdown currently install and support in — does the site need a service-area page beyond Indore?
2. Are there existing brand assets (logo, colors, tagline) to build from, or is brand identity part of this scope?
3. Do you have 4+ existing clients willing to be named in case studies at launch, or should Phase 2 launch without them and add later?
4. Should Pricing show real numbers publicly, or use "starting from" ranges with a quote gate — competitors' pricing transparency in this category varies widely by region.
5. Is a Hindi-language version needed at launch or can it follow in a later phase?
6. Confirm: should this repository (`vc_base_CRM`) be the lead destination from day one, or is there an interim CRM/spreadsheet to integrate against first?
