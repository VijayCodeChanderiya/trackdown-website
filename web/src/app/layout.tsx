import type { Metadata } from "next";
import { Chakra_Petch, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { PublicChrome } from "@/components/public-chrome";
import { site } from "@/lib/site";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  legalName: site.legalNote,
  founder: { "@type": "Person", name: site.founder },
  url: "https://www.trackdown.in",
  telephone: site.phoneDisplay,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.state,
    addressCountry: "IN",
  },
  areaServed: "IN",
  description:
    "AIS-140 certified GPS vehicle trackers, dash-cams and fleet management software for commercial fleets and personal vehicles.",
};

const chakra = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.trackdown.in"),
  title: {
    default: "Trackdown — AIS-140 GPS Tracking, Dash-Cams & Fleet Management | Indore",
    template: "%s | Trackdown",
  },
  description:
    "Trackdown builds AIS-140 certified GPS trackers, dash-cams and fleet management software for trucks, school buses, rentals and personal vehicles. Based in Indore, serving fleets across India.",
  keywords: [
    "AIS-140 certified GPS tracker",
    "fleet management software India",
    "GPS tracking company Indore",
    "vehicle tracking system",
    "dash cam for commercial vehicles India",
    "school bus tracking system",
    "VLTD device",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Trackdown",
    title: "Trackdown — AIS-140 GPS Tracking, Dash-Cams & Fleet Management",
    description:
      "AIS-140 certified GPS trackers, dash-cams and fleet management software for fleets of every size. Indore-based, pan-India support.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${chakra.variable} ${jakarta.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <PublicChrome>{children}</PublicChrome>
      </body>
    </html>
  );
}
