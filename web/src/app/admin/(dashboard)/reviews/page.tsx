import Link from "next/link";
import { db } from "@/lib/db";
import { deleteReview } from "@/app/actions/reviews";
import { DeleteButton } from "@/components/admin/delete-button";
import { Plus, Pencil, Star } from "lucide-react";

export default async function AdminReviewsListPage() {
  const reviews = await db.review.findMany({
    orderBy: { createdAt: "desc" },
    include: { product: { select: { name: true } } },
  });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">Reviews</span>
          <h1 className="font-display font-semibold text-2xl mt-2">{reviews.length} review{reviews.length === 1 ? "" : "s"}</h1>
        </div>
        <Link
          href="/admin/reviews/new"
          className="inline-flex items-center gap-2 font-display font-semibold tracking-wide uppercase text-xs bg-purple text-white hover:bg-purple-strong px-5 py-3 transition-colors"
        >
          <Plus className="w-4 h-4" strokeWidth={2} />
          Add review
        </Link>
      </div>

      <div className="mt-8 flex flex-col gap-4">
        {reviews.map((r) => (
          <div key={r.id} className="border border-line rounded-sm p-5 bg-black-raised flex items-start justify-between gap-6">
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <span className="font-display font-semibold text-white">{r.authorName}</span>
                {r.authorRole ? <span className="text-xs text-mist-dim">{r.authorRole}</span> : null}
                <span className="flex items-center gap-0.5">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-signal fill-signal" strokeWidth={0} />
                  ))}
                </span>
                <span
                  className={`font-mono text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-sm ${
                    r.published ? "text-signal bg-signal/10" : "text-mist-dim bg-white/5"
                  }`}
                >
                  {r.published ? "Published" : "Hidden"}
                </span>
                {r.product ? (
                  <span className="font-mono text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-sm text-purple-ink bg-purple/10">
                    {r.product.name}
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-sm text-mist leading-relaxed">{r.quote}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <Link href={`/admin/reviews/${r.id}`} className="p-1.5 text-mist-dim hover:text-white transition-colors">
                <Pencil className="w-4 h-4" strokeWidth={1.8} />
              </Link>
              <DeleteButton
                action={deleteReview.bind(null, r.id)}
                confirmMessage={`Delete this review from ${r.authorName}?`}
              />
            </div>
          </div>
        ))}
        {reviews.length === 0 ? (
          <div className="border border-line rounded-sm p-10 text-center text-mist-dim text-sm">
            No reviews yet.{" "}
            <Link href="/admin/reviews/new" className="text-purple-ink underline underline-offset-2">
              Add your first one
            </Link>
            .
          </div>
        ) : null}
      </div>
    </div>
  );
}
