import { MapPin } from "lucide-react";
import { site } from "@/lib/site";

// A brand monogram card standing in for a founder portrait — we don't have
// a real photo of Vijay Chanderiya to publish, and a stock photo of a
// stranger would misrepresent who founded the company. Swap this for an
// actual photo whenever one is available.
export function FounderMark({ className = "" }: { className?: string }) {
  const initials = site.founder
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <div className={`relative overflow-hidden rounded-sm border border-line bg-gradient-to-b from-purple-deep/50 to-black-raised radar-grid ${className}`}>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-display font-semibold text-[7rem] leading-none text-white/10 select-none">{initials}</span>
      </div>

      <svg viewBox="0 0 300 60" className="absolute bottom-14 left-0 w-full h-auto opacity-40" preserveAspectRatio="none" aria-hidden="true">
        <rect x="10" y="20" width="18" height="40" fill="var(--td-purple-strong)" />
        <rect x="34" y="8" width="22" height="52" fill="var(--td-purple-strong)" opacity="0.8" />
        <rect x="62" y="28" width="16" height="32" fill="var(--td-purple-strong)" opacity="0.6" />
        <rect x="84" y="0" width="20" height="60" fill="var(--td-purple-strong)" />
        <rect x="110" y="24" width="18" height="36" fill="var(--td-purple-strong)" opacity="0.7" />
        <rect x="134" y="14" width="24" height="46" fill="var(--td-purple-strong)" opacity="0.85" />
        <rect x="164" y="30" width="16" height="30" fill="var(--td-purple-strong)" opacity="0.55" />
        <rect x="186" y="6" width="20" height="54" fill="var(--td-purple-strong)" />
        <rect x="212" y="22" width="18" height="38" fill="var(--td-purple-strong)" opacity="0.7" />
        <rect x="236" y="34" width="16" height="26" fill="var(--td-purple-strong)" opacity="0.5" />
        <rect x="258" y="16" width="22" height="44" fill="var(--td-purple-strong)" opacity="0.8" />
      </svg>

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black to-transparent pt-10 pb-5 px-6">
        <span className="font-display font-semibold text-lg text-white block">{site.founder}</span>
        <span className="mt-1 flex items-center gap-1.5 text-xs text-mist font-mono uppercase tracking-wide">
          <MapPin className="w-3.5 h-3.5 text-signal" strokeWidth={1.8} />
          Founder, Trackdown — {site.city}
        </span>
      </div>
    </div>
  );
}
