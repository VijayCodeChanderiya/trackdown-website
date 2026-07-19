"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { LogoMark } from "@/components/logo-mark";
import { Button } from "@/components/ui/button";
import { primaryNav, productLinks, solutionLinks, site } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-black/85 backdrop-blur">
      <div className="hidden md:flex justify-end border-b border-line-soft">
        <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8 flex justify-between items-center py-1.5 text-xs font-mono text-mist-dim">
          <span className="text-signal">AIS-140 CERTIFIED · INDORE-BASED · PAN-INDIA SUPPORT</span>
          <div className="flex gap-5">
            <a href={site.phoneHref} className="hover:text-white">{site.phoneDisplay}</a>
            <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2.5 text-white">
          <LogoMark className="w-7 h-7 text-purple-strong" />
          <span className="font-display font-semibold text-lg tracking-wide">
            TRACK<span className="text-purple-strong">DOWN</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 font-display text-[13px] uppercase tracking-wide">
          <div className="relative group py-2">
            <button className="text-white/85 hover:text-white flex items-center gap-1">Products</button>
            <div className="absolute left-0 top-full pt-2 hidden group-hover:block group-focus-within:block">
              <div className="w-72 rounded-sm border border-line bg-black-raised p-2 shadow-xl shadow-black/50">
                {productLinks.map((l) => (
                  <Link key={l.href} href={l.href} className="block rounded-sm px-3 py-2.5 hover:bg-black-card">
                    <span className="block text-white normal-case font-sans font-semibold text-sm">{l.label}</span>
                    <span className="block text-mist-dim normal-case font-sans text-xs mt-0.5">{l.description}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="relative group py-2">
            <button className="text-white/85 hover:text-white flex items-center gap-1">Solutions</button>
            <div className="absolute left-0 top-full pt-2 hidden group-hover:block group-focus-within:block">
              <div className="w-72 rounded-sm border border-line bg-black-raised p-2 shadow-xl shadow-black/50">
                <Link href="/solutions" className="block rounded-sm px-3 py-2.5 hover:bg-black-card text-purple-ink normal-case font-sans font-semibold text-sm">
                  All Solutions →
                </Link>
                {solutionLinks.map((l) => (
                  <Link key={l.href} href={l.href} className="block rounded-sm px-3 py-2 hover:bg-black-card text-white/90 normal-case font-sans text-sm">
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {primaryNav.map((l) => (
            <Link key={l.href} href={l.href} className="text-white/85 hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button href="/contact" size="md" className="hidden md:inline-flex">
            Get a Free Demo
          </Button>
          <button
            className="lg:hidden text-white p-2 -mr-2"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="w-[22px] h-[22px]" strokeWidth={2} /> : <Menu className="w-[22px] h-[22px]" strokeWidth={2} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="lg:hidden border-t border-line bg-black px-6 pb-6 pt-2 max-h-[75vh] overflow-y-auto">
          <MobileGroup title="Products" links={productLinks} />
          <MobileGroup title="Solutions" links={[{ label: "All Solutions", href: "/solutions" }, ...solutionLinks]} />
          <div className="flex flex-col gap-1 py-3 border-t border-line-soft mt-2">
            {primaryNav.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 text-white/90 font-display uppercase text-sm">
                {l.label}
              </Link>
            ))}
          </div>
          <Button href="/contact" className="w-full mt-2">Get a Free Demo</Button>
        </div>
      ) : null}
    </header>
  );
}

function MobileGroup({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="py-3 border-t border-line-soft">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-mist-dim">{title}</span>
      <div className="flex flex-col mt-2">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="py-2 text-white/90 font-sans text-sm">
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
