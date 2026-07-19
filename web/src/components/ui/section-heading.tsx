export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "light",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dim";
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow ? (
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">{eyebrow}</span>
      ) : null}
      <h2
        className={`text-balance font-display font-semibold text-3xl md:text-4xl mt-3 ${
          tone === "dim" ? "text-white/90" : "text-white"
        }`}
      >
        {title}
      </h2>
      {subtitle ? <p className="mt-4 text-mist leading-relaxed">{subtitle}</p> : null}
    </div>
  );
}
