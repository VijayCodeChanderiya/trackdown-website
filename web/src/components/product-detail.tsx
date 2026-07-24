import Link from "next/link";
import { Container } from "@/components/ui/container";
import { FinalCta } from "@/components/final-cta";
import { SpecTable } from "@/components/spec-table";
import { Button } from "@/components/ui/button";
import { IconArrow, IconShield } from "@/components/icons";
import { site } from "@/lib/site";
import { parseSpecsJson } from "@/lib/specs";
import type { Product } from "@/generated/prisma/client";

export function ProductDetail({
  product,
  backHref,
  backLabel,
}: {
  product: Product;
  backHref: string;
  backLabel: string;
}) {
  const specs = parseSpecsJson(product.specs);
  const whatsappHref = `https://wa.me/${site.whatsappHref.match(/\d+/)?.[0] ?? ""}?text=${encodeURIComponent(
    `Hi Trackdown, I'd like pricing and availability for the ${product.name}.`
  )}`;

  return (
    <>
      <article className="py-16 md:py-24 border-b border-line">
        <Container className="max-w-[860px]">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-sm text-purple-ink font-display uppercase tracking-wide"
          >
            <IconArrow className="w-3.5 h-3.5 rotate-180" /> {backLabel}
          </Link>

          <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-signal mt-6">
            {product.tagline}
          </span>
          <h1 className="font-display font-semibold text-3xl md:text-4xl mt-3 text-balance">{product.name}</h1>
          <p className="mt-4 text-lg text-mist leading-relaxed">{product.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className="font-mono text-sm text-white">{product.priceLabel}</span>
            <Button href="/contact" size="md">
              Check availability
            </Button>
            <Button href={whatsappHref} size="md" variant="outline" external>
              Enquire on WhatsApp
            </Button>
          </div>

          {product.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image} alt={product.name} className="mt-10 w-full rounded-sm border border-line" />
          ) : (
            <div className="mt-10 border border-line rounded-sm bg-black-raised flex justify-center py-14">
              <IconShield className="w-20 h-20 text-purple-strong" />
            </div>
          )}

          {specs.length > 0 ? (
            <div className="mt-10">
              <h2 className="font-display font-semibold text-lg mb-4">Specifications</h2>
              <SpecTable columns={["Value"]} rows={specs.map((s) => [s.label, s.value])} />
            </div>
          ) : null}
        </Container>
      </article>
      <FinalCta
        title={`Get pricing for the ${product.name}`}
        subtitle="Tell us your fleet size and city — we'll confirm pricing, AIS-140 fit and installation timelines."
      />
    </>
  );
}
