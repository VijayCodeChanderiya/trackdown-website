import { Star } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { db } from "@/lib/db";

export async function ReviewsSection() {
  const reviews = await db.review.findMany({
    where: { published: true, productId: null },
    orderBy: { createdAt: "desc" },
    take: 6,
  });

  if (reviews.length === 0) return null;

  return (
    <section className="py-20 md:py-24 border-b border-line">
      <Container>
        <SectionHeading eyebrow="From fleets on the platform" title="What customers say" />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <div key={r.id} className="border border-line rounded-sm p-6 bg-black-raised flex flex-col">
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
      </Container>
    </section>
  );
}
