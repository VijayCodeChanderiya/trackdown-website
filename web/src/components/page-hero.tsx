import { type ReactNode } from "react";
import { Container } from "@/components/ui/container";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative border-b border-line overflow-hidden">
      <div className="absolute inset-0 radar-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="absolute -top-32 right-[-10%] w-[520px] h-[520px] rounded-full bg-purple-deep/40 blur-[120px]" />
      <Container className="relative py-20 md:py-24">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">{eyebrow}</span>
        <h1 className="text-balance font-display font-semibold text-4xl md:text-5xl mt-4 max-w-3xl">{title}</h1>
        {subtitle ? <p className="mt-5 text-lg text-mist max-w-2xl leading-relaxed">{subtitle}</p> : null}
        {children ? <div className="mt-8 flex flex-wrap gap-4">{children}</div> : null}
      </Container>
    </section>
  );
}
