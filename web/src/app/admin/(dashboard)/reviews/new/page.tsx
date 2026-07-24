import { db } from "@/lib/db";
import { ReviewForm } from "@/components/admin/review-form";

export default async function NewReviewPage() {
  const products = await db.product.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">Reviews</span>
      <h1 className="font-display font-semibold text-2xl mt-2 mb-8">Add review</h1>
      <ReviewForm products={products} />
    </div>
  );
}
