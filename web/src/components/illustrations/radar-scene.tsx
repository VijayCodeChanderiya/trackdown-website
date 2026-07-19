// A motion illustration standing in for stock/demo video: an animated radar
// sweep with pinging geofence rings and vehicle "blips" — built from CSS/SVG
// only, no video file, so it ships without any external media dependency.
const blips = [
  { top: "28%", left: "62%", delay: "0s", label: "TRK-014" },
  { top: "58%", left: "30%", delay: "1.1s", label: "TRK-032" },
  { top: "68%", left: "70%", delay: "2.2s", label: "TRK-007" },
  { top: "38%", left: "22%", delay: "0.6s", label: "TRK-019" },
];

// Note: callers must include a position utility ("absolute" or "relative")
// in `className` — it's intentionally not defaulted here so it can't
// collide with a caller's own positioning class (Tailwind resolves same-
// property class conflicts by internal stylesheet order, not by where the
// class appears in the string, so hardcoding one here would silently win
// or lose regardless of what a caller passes).
export function RadarScene({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden radar-grid ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-[68%] aspect-square max-w-[420px]">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, color-mix(in srgb, var(--td-purple) 55%, transparent) 26deg, transparent 78deg)",
              animation: "td-sweep 4.5s linear infinite",
            }}
          />

          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="absolute inset-0 rounded-full border border-purple-strong/50"
              style={{ animation: "td-ping 3.6s ease-out infinite", animationDelay: `${i * 1.2}s` }}
            />
          ))}

          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-signal shadow-[0_0_18px_4px] shadow-signal/50" />
        </div>
      </div>

      {blips.map((b) => (
        <div
          key={b.label}
          className="absolute flex items-center gap-1.5"
          style={{ top: b.top, left: b.left, animation: "td-blip 4.4s ease-in-out infinite", animationDelay: b.delay }}
        >
          <span className="w-2 h-2 rounded-full bg-purple-strong shadow-[0_0_10px_2px] shadow-purple-strong/60" />
          <span className="font-mono text-[10px] text-purple-ink/90 whitespace-nowrap">{b.label}</span>
        </div>
      ))}
    </div>
  );
}
