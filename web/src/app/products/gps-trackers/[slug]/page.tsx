import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ProductDetail } from "@/components/product-detail";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await db.product.findUnique({ where: { slug } });
  if (!product || !product.published || product.category !== "TRACKER") return {};
  return { title: `${product.name} — GPS Tracker`, description: product.description };
}

export default async function TrackerDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await db.product.findUnique({ where: { slug } });
  if (!product || !product.published || product.category !== "TRACKER") notFound();

  return <ProductDetail product={product} backHref="/products/gps-trackers" backLabel="All GPS trackers" />;
}
