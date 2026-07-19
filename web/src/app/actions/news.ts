"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { verifySession } from "@/lib/dal";
import { Prisma } from "@/generated/prisma/client";

const NewsSchema = z.object({
  slug: z
    .string()
    .min(1, "Slug is required.")
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers and hyphens."),
  title: z.string().min(1, "Title is required."),
  summary: z.string().min(1, "Summary is required."),
  body: z.string().min(1, "Body is required."),
  coverImage: z.string().optional(),
  published: z.coerce.boolean().default(false),
});

export type NewsFormState = { error?: string } | undefined;

function parseForm(formData: FormData) {
  return NewsSchema.safeParse({
    slug: formData.get("slug"),
    title: formData.get("title"),
    summary: formData.get("summary"),
    body: formData.get("body"),
    coverImage: formData.get("coverImage") || undefined,
    published: formData.get("published") === "on",
  });
}

function revalidateNews(slug?: string) {
  revalidatePath("/admin/news");
  revalidatePath("/news");
  revalidatePath("/sitemap.xml");
  if (slug) revalidatePath(`/news/${slug}`);
}

export async function createNews(_prevState: NewsFormState, formData: FormData): Promise<NewsFormState> {
  await verifySession();

  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  try {
    await db.newsItem.create({ data: parsed.data });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return { error: "That slug is already in use — choose a different one." };
    }
    throw err;
  }

  revalidateNews(parsed.data.slug);
  redirect("/admin/news");
}

export async function updateNews(
  id: string,
  _prevState: NewsFormState,
  formData: FormData
): Promise<NewsFormState> {
  await verifySession();

  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  try {
    await db.newsItem.update({ where: { id }, data: parsed.data });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return { error: "That slug is already in use — choose a different one." };
    }
    throw err;
  }

  revalidateNews(parsed.data.slug);
  redirect("/admin/news");
}

export async function deleteNews(id: string) {
  await verifySession();
  const item = await db.newsItem.delete({ where: { id } });
  revalidateNews(item.slug);
}
