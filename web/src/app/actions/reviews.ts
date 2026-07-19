"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { verifySession } from "@/lib/dal";

const ReviewSchema = z.object({
  authorName: z.string().min(1, "Author name is required."),
  authorRole: z.string().optional(),
  rating: z.coerce.number().int().min(1).max(5),
  quote: z.string().min(1, "Quote is required."),
  published: z.coerce.boolean().default(false),
});

export type ReviewFormState = { error?: string } | undefined;

function parseForm(formData: FormData) {
  return ReviewSchema.safeParse({
    authorName: formData.get("authorName"),
    authorRole: formData.get("authorRole") || undefined,
    rating: formData.get("rating") || 5,
    quote: formData.get("quote"),
    published: formData.get("published") === "on",
  });
}

function revalidateReviews() {
  revalidatePath("/admin/reviews");
  revalidatePath("/");
  revalidatePath("/case-studies");
}

export async function createReview(_prevState: ReviewFormState, formData: FormData): Promise<ReviewFormState> {
  await verifySession();

  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  await db.review.create({ data: parsed.data });
  revalidateReviews();
  redirect("/admin/reviews");
}

export async function updateReview(
  id: string,
  _prevState: ReviewFormState,
  formData: FormData
): Promise<ReviewFormState> {
  await verifySession();

  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  await db.review.update({ where: { id }, data: parsed.data });
  revalidateReviews();
  redirect("/admin/reviews");
}

export async function deleteReview(id: string) {
  await verifySession();
  await db.review.delete({ where: { id } });
  revalidateReviews();
}
