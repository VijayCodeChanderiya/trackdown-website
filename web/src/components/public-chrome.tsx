"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyContactBar } from "@/components/sticky-contact-bar";

// The admin portal shares this root layout (fonts, <html>/<body>, JSON-LD)
// but needs none of the marketing chrome — it has its own shell. Kept as a
// single conditional wrapper here rather than moving every marketing page
// into a route group, since that would mean relocating ~20 page files for
// a cosmetic split that a pathname check solves in one place.
export function PublicChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <StickyContactBar />
    </>
  );
}
