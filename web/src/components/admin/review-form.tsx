"use client";

import { useActionState } from "react";
import { AdminField, AdminTextarea, AdminSelect, AdminCheckbox, AdminSubmitButton } from "@/components/admin/fields";
import { createReview, updateReview, type ReviewFormState } from "@/app/actions/reviews";
import type { Review, Product } from "@/generated/prisma/client";

const ratingOptions = [5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: `${n} star${n === 1 ? "" : "s"}` }));

export function ReviewForm({ review, products }: { review?: Review; products: Product[] }) {
  const action = review ? updateReview.bind(null, review.id) : createReview;
  const [state, formAction, pending] = useActionState<ReviewFormState, FormData>(action, undefined);
  const productOptions = [
    { value: "", label: "General (homepage / case studies)" },
    ...products.map((p) => ({ value: p.id, label: p.name })),
  ];

  return (
    <form action={formAction} className="flex flex-col gap-5 max-w-xl">
      <div className="grid grid-cols-2 gap-5">
        <AdminField label="Author name" name="authorName" required defaultValue={review?.authorName} placeholder="e.g. Rohan Mehta" />
        <AdminField label="Author role (optional)" name="authorRole" defaultValue={review?.authorRole ?? ""} placeholder="e.g. Fleet Manager, ABC Logistics" />
      </div>
      <AdminSelect label="Rating" name="rating" defaultValue={String(review?.rating ?? 5)} options={ratingOptions} />
      <AdminTextarea label="Quote" name="quote" required rows={4} defaultValue={review?.quote} placeholder="What they said about Trackdown." />
      <AdminSelect
        label="Attach to a product (optional)"
        name="productId"
        defaultValue={review?.productId ?? ""}
        options={productOptions}
      />
      <AdminCheckbox label="Published (visible on the live site)" name="published" defaultChecked={review?.published ?? false} />

      {state?.error ? <p className="text-sm text-alert">{state.error}</p> : null}

      <div>
        <AdminSubmitButton pending={pending} label={review ? "Save changes" : "Add review"} />
      </div>
    </form>
  );
}
