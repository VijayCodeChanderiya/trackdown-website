// Route/path illustration standing in for stock photography of "a truck on
// the road" — an animated SVG route with a marker travelling it live.
const PATH = "M 20 170 C 90 170 70 90 140 90 S 210 40 260 60 S 340 130 380 40";

export function RouteMap({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <svg viewBox="0 0 400 200" className="w-full h-full" fill="none" aria-hidden="true">
        <path d={PATH} stroke="var(--td-line)" strokeWidth="3" strokeLinecap="round" />
        <path
          d={PATH}
          stroke="var(--td-purple-strong)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="620"
          strokeDashoffset="620"
          style={{ animation: "td-dash 3.2s ease-out forwards" }}
        />
        <circle cx="20" cy="170" r="6" fill="var(--td-signal)" />
        <circle cx="380" cy="40" r="6" fill="var(--td-purple-strong)" />
        <circle r="5" fill="white">
          <animateMotion dur="5s" repeatCount="indefinite" path={PATH} rotate="auto" />
        </circle>
      </svg>
    </div>
  );
}
