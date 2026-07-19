"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { verifySession } from "@/lib/dal";
import { Prisma } from "@/generated/prisma/client";

const BlogPostSchema = z.object({
  slug: z
    .string()
    .min(1, "Slug is required.")
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers and hyphens."),
  title: z.string().min(1, "Title is required."),
  description: z.string().min(1, "Description is required."),
  tag: z.string().min(1, "Tag is required."),
  readTime: z.string().min(1, "Read time is required."),
  body: z.string().min(1, "Body is required."),
  coverImage: z.string().optional(),
  published: z.coerce.boolean().default(false),
});

export type BlogFormState = { error?: string } | undefined;

function parseForm(formData: FormData) {
  return BlogPostSchema.safeParse({
    slug: formData.get("slug"),
    title: formData.get("title"),
    description: formData.get("description"),
    tag: formData.get("tag"),
    readTime: formData.get("readTime"),
    body: formData.get("body"),
    coverImage: formData.get("coverImage") || undefined,
    published: formData.get("published") === "on",
  });
}

function revalidateBlog(slug?: string) {
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");
  if (slug) revalidatePath(`/blog/${slug}`);
}

export async function createBlogPost(_prevState: BlogFormState, formData: FormData): Promise<BlogFormState> {
  await verifySession();

  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  try {
    await db.blogPost.create({ data: parsed.data });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return { error: "That slug is already in use — choose a different one." };
    }
    throw err;
  }

  revalidateBlog(parsed.data.slug);
  redirect("/admin/blog");
}

export async function updateBlogPost(
  id: string,
  _prevState: BlogFormState,
  formData: FormData
): Promise<BlogFormState> {
  await verifySession();

  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  try {
    await db.blogPost.update({ where: { id }, data: parsed.data });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return { error: "That slug is already in use — choose a different one." };
    }
    throw err;
  }

  revalidateBlog(parsed.data.slug);
  redirect("/admin/blog");
}

export async function deleteBlogPost(id: string) {
  await verifySession();
  const post = await db.blogPost.delete({ where: { id } });
  revalidateBlog(post.slug);
}
