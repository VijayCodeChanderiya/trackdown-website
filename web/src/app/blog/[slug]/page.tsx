import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { FinalCta } from "@/components/final-cta";
import { MarkdownBody } from "@/components/markdown-body";
import { db } from "@/lib/db";
import { IconArrow } from "@/components/icons";

// No generateStaticParams here on purpose — posts are now managed from the
// admin portal at runtime, so this renders per-request rather than only
// picking up whatever existed at the last build.

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await db.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) return {};
  return { title: post.title, description: post.description };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await db.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();

  return (
    <>
      <article className="py-16 md:py-24 border-b border-line">
        <Container className="max-w-[720px]">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-purple-ink font-display uppercase tracking-wide">
            <IconArrow className="w-3.5 h-3.5 rotate-180" /> All posts
          </Link>
          <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-signal mt-6">
            {post.tag} · {post.readTime}
          </span>
          <h1 className="font-display font-semibold text-3xl md:text-4xl mt-3 text-balance">{post.title}</h1>
          <p className="mt-4 text-lg text-mist leading-relaxed">{post.description}</p>

          {post.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={post.coverImage} alt="" className="mt-8 w-full rounded-sm border border-line" />
          ) : null}

          <div className="mt-10">
            <MarkdownBody markdown={post.body} />
          </div>
        </Container>
      </article>
      <FinalCta />
    </>
  );
}
