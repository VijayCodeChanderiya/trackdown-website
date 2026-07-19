import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { NewsForm } from "@/components/admin/news-form";

export default async function EditNewsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await db.newsItem.findUnique({ where: { id } });
  if (!item) notFound();

  return (
    <div>
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">News</span>
      <h1 className="font-display font-semibold text-2xl mt-2 mb-8">Edit news item</h1>
      <NewsForm item={item} />
    </div>
  );
}
