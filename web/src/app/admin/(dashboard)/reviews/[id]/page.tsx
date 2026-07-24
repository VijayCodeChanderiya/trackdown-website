import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ReviewForm } from "@/components/admin/review-form";

export default async function EditReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [review, products] = await Promise.all([
    db.review.findUnique({ where: { id } }),
    db.product.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!review) notFound();

  return (
    <div>
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">Reviews</span>
      <h1 className="font-display font-semibold text-2xl mt-2 mb-8">Edit review</h1>
      <ReviewForm review={review} products={products} />
    </div>
  );
}
