import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/page-hero";
import { FinalCta } from "@/components/final-cta";
import { db } from "@/lib/db";
import { IconArrow } from "@/components/icons";

export const metadata: Metadata = {
  title: "Blog & Resources",
  description:
    "Guides on AIS-140 compliance, fleet fuel efficiency, dash-cams and choosing fleet management software — from the Trackdown team.",
};

export default async function BlogIndexPage() {
  const posts = await db.blogPost.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <PageHero
        eyebrow="Blog & Resources"
        title="Compliance and fleet operations, explained plainly"
        subtitle="Guides written for fleet owners and administrators — not search engines. New posts added regularly."
      />

      <section className="py-20">
        <Container>
          {posts.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group border border-line rounded-sm p-7 bg-black-raised hover:border-purple transition-colors flex flex-col"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-signal">
                    {post.tag} · {post.readTime}
                  </span>
                  <h2 className="font-display font-semibold text-lg mt-3 text-balance">{post.title}</h2>
                  <p className="mt-3 text-sm text-mist leading-relaxed flex-1">{post.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-display uppercase tracking-wide text-purple-ink">
                    Read
                    <IconArrow className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-mist text-sm">New posts are on the way — check back soon.</p>
          )}
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
