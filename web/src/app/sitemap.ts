import type { MetadataRoute } from "next";
import { db } from "@/lib/db";

const base = "https://www.trackdown.in";

const staticRoutes = [
  "",
  "/about",
  "/products/gps-trackers",
  "/products/dash-cams",
  "/products/fleet-software",
  "/solutions",
  "/ais-140-compliance",
  "/how-it-works",
  "/pricing",
  "/case-studies",
  "/blog",
  "/news",
  "/faq",
  "/contact",
  "/partners",
  "/support",
  "/privacy",
  "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries = staticRoutes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const [posts, newsItems, products] = await Promise.all([
    db.blogPost.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
    db.newsItem.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
    db.product.findMany({ where: { published: true }, select: { slug: true, category: true, updatedAt: true } }),
  ]);

  const postEntries = posts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: p.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const newsEntries = newsItems.map((n) => ({
    url: `${base}/news/${n.slug}`,
    lastModified: n.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const categoryPaths: Record<string, string> = {
    TRACKER: "gps-trackers",
    DASHCAM: "dash-cams",
    SOFTWARE: "fleet-software",
  };

  const productEntries = products.map((p) => ({
    url: `${base}/products/${categoryPaths[p.category]}/${p.slug}`,
    lastModified: p.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...postEntries, ...newsEntries, ...productEntries];
}
