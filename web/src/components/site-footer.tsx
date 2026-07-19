import Link from "next/link";
import { LogoMark } from "@/components/logo-mark";
import { footerColumns, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-black-raised">
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 text-white">
              <LogoMark className="w-6 h-6 text-purple-strong" />
              <span className="font-display font-semibold text-base tracking-wide">
                TRACK<span className="text-purple-strong">DOWN</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-mist leading-relaxed max-w-[30ch]">
              AIS-140 certified GPS tracking, dash-cams and fleet management software. Founded by {site.founder}, based in {site.addressLine}.
            </p>
            <div className="mt-5 flex flex-col gap-1.5 font-mono text-xs text-mist-dim">
              <a href={site.phoneHref} className="hover:text-signal">{site.phoneDisplay}</a>
              <a href={`mailto:${site.email}`} className="hover:text-signal">{site.email}</a>
            </div>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-mist-dim">{col.title}</span>
              <ul className="mt-3 flex flex-col gap-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-mist hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-line-soft flex flex-col md:flex-row gap-3 justify-between text-xs font-mono text-mist-dim">
          <span>© {new Date().getFullYear()} {site.legalNote}. All rights reserved.</span>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
            <Link href="/support" className="hover:text-white">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
