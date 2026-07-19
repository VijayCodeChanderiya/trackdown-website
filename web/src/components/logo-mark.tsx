export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.4" />
      <circle cx="16" cy="16" r="9.5" fill="none" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.4" />
      <circle cx="16" cy="16" r="3.4" fill="currentColor" />
    </svg>
  );
}
