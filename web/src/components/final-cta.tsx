import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function FinalCta({
  title = "Ready to see Trackdown on your own fleet?",
  subtitle = "Get a free walkthrough of the dashboard, a device recommendation, and a quote for your fleet size — no obligation.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-line">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-deep via-black to-black" />
      <div className="absolute inset-0 radar-grid opacity-20" />
      <Container className="relative py-20 text-center">
        <h2 className="text-balance font-display font-semibold text-3xl md:text-4xl max-w-2xl mx-auto">{title}</h2>
        <p className="mt-4 text-mist max-w-xl mx-auto">{subtitle}</p>
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <Button href="/contact" size="lg">Get a Free Fleet Demo</Button>
          <Button href="/pricing" size="lg" variant="outline">See Pricing</Button>
        </div>
      </Container>
    </section>
  );
}
