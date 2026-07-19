import Link from "next/link";
import { db } from "@/lib/db";
import { FileText, Package, Star, Newspaper } from "lucide-react";

export default async function AdminDashboardPage() {
  const [posts, products, reviews, news, pendingReviews, draftPosts] = await Promise.all([
    db.blogPost.count(),
    db.product.count(),
    db.review.count(),
    db.newsItem.count(),
    db.review.count({ where: { published: false } }),
    db.blogPost.count({ where: { published: false } }),
  ]);

  const cards = [
    { href: "/admin/blog", label: "Blog Posts", icon: FileText, count: posts, note: draftPosts ? `${draftPosts} draft` : "All published" },
    { href: "/admin/products", label: "Products", icon: Package, count: products, note: "Trackers, dash-cams, plans" },
    { href: "/admin/reviews", label: "Reviews", icon: Star, count: reviews, note: pendingReviews ? `${pendingReviews} awaiting review` : "All published" },
    { href: "/admin/news", label: "News", icon: Newspaper, count: news, note: "Company updates" },
  ];

  return (
    <div>
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">Dashboard</span>
      <h1 className="font-display font-semibold text-2xl mt-2">Welcome back</h1>
      <p className="mt-2 text-mist text-sm">Manage everything visitors see on the public site from here.</p>

      <div className="mt-10 grid sm:grid-cols-2 gap-5">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="border border-line rounded-sm p-6 bg-black-raised hover:border-purple transition-colors"
          >
            <div className="flex items-center justify-between">
              <c.icon className="w-6 h-6 text-purple-strong" strokeWidth={1.6} />
              <span className="font-display font-semibold text-3xl tabular-nums">{c.count}</span>
            </div>
            <h2 className="font-display font-semibold text-base mt-4">{c.label}</h2>
            <p className="mt-1 text-xs text-mist-dim">{c.note}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
