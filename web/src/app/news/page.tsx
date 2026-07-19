import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/page-hero";
import { FinalCta } from "@/components/final-cta";
import { db } from "@/lib/db";
import { IconArrow } from "@/components/icons";

export const metadata: Metadata = {
  title: "News",
  description: "Company news and updates from Trackdown — new certifications, coverage areas, and product launches.",
};

export default async function NewsIndexPage() {
  const items = await db.newsItem.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <>
      <PageHero
        eyebrow="News"
        title="What's new at Trackdown"
        subtitle="Certifications, coverage expansion, and product updates as they happen."
      />

      <section className="py-20">
        <Container>
          {items.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {items.map((item) => (
                <Link
                  key={item.slug}
                  href={`/news/${item.slug}`}
                  className="group border border-line rounded-sm p-7 bg-black-raised hover:border-purple transition-colors flex flex-col"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-signal">
                    {item.publishedAt.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                  <h2 className="font-display font-semibold text-lg mt-3 text-balance">{item.title}</h2>
                  <p className="mt-3 text-sm text-mist leading-relaxed flex-1">{item.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-display uppercase tracking-wide text-purple-ink">
                    Read
                    <IconArrow className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-mist text-sm">No news yet — check back soon.</p>
          )}
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
