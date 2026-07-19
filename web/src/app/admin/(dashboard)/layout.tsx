import Link from "next/link";
import { verifySession } from "@/lib/dal";
import { LogoMark } from "@/components/logo-mark";
import { SignOutButton } from "@/components/admin/sign-out-button";
import { LayoutDashboard, FileText, Package, Star, Newspaper, ExternalLink } from "lucide-react";

// Admin pages are per-session and gate on auth via redirect() — they must
// never be static/cached, or a page with no dynamic-data calls of its own
// gets prerendered once at build time with no session, and that cached
// shell/redirect gets served back afterwards regardless of the real
// session state.
export const dynamic = "force-dynamic";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/blog", label: "Blog Posts", icon: FileText },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/news", label: "News", icon: Newspaper },
];

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await verifySession();

  return (
    <div className="min-h-screen flex bg-black text-white">
      <aside className="w-60 shrink-0 border-r border-line flex flex-col">
        <Link href="/admin" className="flex items-center gap-2 px-6 h-16 border-b border-line">
          <LogoMark className="w-6 h-6 text-purple-strong" />
          <span className="font-display font-semibold text-base tracking-wide">
            TRACK<span className="text-purple-strong">DOWN</span>
          </span>
        </Link>

        <nav className="flex-1 px-3 py-5 flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm text-white/80 hover:text-white hover:bg-black-raised transition-colors"
            >
              <item.icon className="w-4 h-4 text-purple-strong" strokeWidth={1.8} />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-3 border-t border-line flex flex-col gap-1">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm text-mist hover:text-white hover:bg-black-raised transition-colors"
          >
            <ExternalLink className="w-4 h-4" strokeWidth={1.8} />
            View site
          </a>
          <div className="px-3 py-2 text-xs text-mist-dim font-mono truncate">{session.email}</div>
          <SignOutButton />
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <div className="max-w-5xl mx-auto px-8 py-10">{children}</div>
      </div>
    </div>
  );
}
