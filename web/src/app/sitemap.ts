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

  const [posts, newsItems] = await Promise.all([
    db.blogPost.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
    db.newsItem.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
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

  return [...staticEntries, ...postEntries, ...newsEntries];
}
