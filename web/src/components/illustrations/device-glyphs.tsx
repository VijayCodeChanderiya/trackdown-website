// Line-art product illustrations standing in for device photography —
// original vector art, on-brand, no external image assets required.

export function TrackerGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 320" className={className} fill="none" aria-hidden="true">
      <circle cx="160" cy="160" r="120" stroke="var(--td-line)" strokeWidth="1.5" strokeDasharray="4 6" />
      <g style={{ animation: "td-blip 3.6s ease-in-out infinite" }}>
        <path d="M198 118c14 8 22 22 22 38" stroke="var(--td-purple-strong)" strokeWidth="3" strokeLinecap="round" />
        <path d="M198 100c24 10 38 32 38 56" stroke="var(--td-purple-strong)" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
      </g>
      <rect x="118" y="118" width="84" height="120" rx="16" stroke="var(--td-purple-ink)" strokeWidth="3" />
      <line x1="134" y1="150" x2="186" y2="150" stroke="var(--td-purple-ink)" strokeWidth="3" strokeLinecap="round" />
      <line x1="134" y1="168" x2="176" y2="168" stroke="var(--td-purple-ink)" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      <circle cx="160" cy="205" r="10" stroke="var(--td-purple-ink)" strokeWidth="3" />
      <circle cx="196" cy="122" r="5" fill="var(--td-signal)" />
      <line x1="196" y1="122" x2="212" y2="100" stroke="var(--td-purple-ink)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="212" cy="100" r="4" fill="var(--td-purple-ink)" />
    </svg>
  );
}

export function DashcamGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 320" className={className} fill="none" aria-hidden="true">
      <path
        d="M60 210 L160 130 L260 210"
        stroke="var(--td-line)"
        strokeWidth="1.5"
        strokeDasharray="5 6"
      />
      <line x1="60" y1="210" x2="260" y2="210" stroke="var(--td-line)" strokeWidth="1.5" strokeDasharray="5 6" />
      <rect x="100" y="120" width="120" height="70" rx="14" stroke="var(--td-purple-ink)" strokeWidth="3" />
      <line x1="150" y1="120" x2="150" y2="98" stroke="var(--td-purple-ink)" strokeWidth="3" />
      <line x1="130" y1="98" x2="170" y2="98" stroke="var(--td-purple-ink)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="145" cy="155" r="22" stroke="var(--td-purple-ink)" strokeWidth="3" />
      <circle cx="145" cy="155" r="9" fill="var(--td-purple-ink)" opacity="0.35" />
      <circle cx="196" cy="134" r="5" fill="var(--td-alert)" style={{ animation: "td-blip 1.8s ease-in-out infinite" }} />
      <text x="204" y="139" fontFamily="var(--font-mono)" fontSize="11" fill="var(--td-alert)">REC</text>
    </svg>
  );
}
