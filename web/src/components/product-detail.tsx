import Link from "next/link";
import { Star } from "lucide-react";
import { Container } from "@/components/ui/container";
import { FinalCta } from "@/components/final-cta";
import { SpecTable } from "@/components/spec-table";
import { Button } from "@/components/ui/button";
import { IconArrow, IconShield } from "@/components/icons";
import { FaqAccordion } from "@/components/faq-accordion";
import { ProductGallery } from "@/components/product-gallery";
import { site } from "@/lib/site";
import { parseSpecsJson } from "@/lib/specs";
import { parseFaqsJson } from "@/lib/faqs";
import { parseImagesJson } from "@/lib/images";
import { db } from "@/lib/db";
import type { Product } from "@/generated/prisma/client";

export async function ProductDetail({
  product,
  backHref,
  backLabel,
}: {
  product: Product;
  backHref: string;
  backLabel: string;
}) {
  const specs = parseSpecsJson(product.specs);
  const faqs = parseFaqsJson(product.faqs);
  const images = parseImagesJson(product.images);
  const reviews = await db.review.findMany({
    where: { productId: product.id, published: true },
    orderBy: { createdAt: "desc" },
  });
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

          <ProductGallery
            images={images}
            alt={product.name}
            fallback={<IconShield className="w-20 h-20 text-purple-strong" />}
          />

          {specs.length > 0 ? (
            <div className="mt-10">
              <h2 className="font-display font-semibold text-lg mb-4">Specifications</h2>
              <SpecTable columns={["Value"]} rows={specs.map((s) => [s.label, s.value])} />
            </div>
          ) : null}

          {faqs.length > 0 ? (
            <div className="mt-10">
              <h2 className="font-display font-semibold text-lg mb-4">Frequently asked questions</h2>
              <FaqAccordion items={faqs} />
            </div>
          ) : null}

          {reviews.length > 0 ? (
            <div className="mt-10">
              <h2 className="font-display font-semibold text-lg mb-4">Customer reviews</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                {reviews.map((r) => (
                  <div key={r.id} className="border border-line rounded-sm p-5 bg-black-raised flex flex-col">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-signal fill-signal" strokeWidth={0} />
                      ))}
                    </div>
                    <p className="mt-3 text-sm text-white/85 leading-relaxed flex-1">&ldquo;{r.quote}&rdquo;</p>
                    <div className="mt-4 pt-4 border-t border-line-soft">
                      <span className="block text-sm font-semibold text-white">{r.authorName}</span>
                      {r.authorRole ? <span className="block text-xs text-mist-dim mt-0.5">{r.authorRole}</span> : null}
                    </div>
                  </div>
                ))}
              </div>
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
