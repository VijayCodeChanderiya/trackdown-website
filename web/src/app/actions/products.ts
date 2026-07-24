"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { verifySession } from "@/lib/dal";
import { Prisma } from "@/generated/prisma/client";
import { parseSpecsText } from "@/lib/specs";
import { parseFaqsText } from "@/lib/faqs";
import { parseImagesJson } from "@/lib/images";

const CATEGORY_PATHS: Record<string, string> = {
  TRACKER: "/products/gps-trackers",
  DASHCAM: "/products/dash-cams",
  SOFTWARE: "/products/fleet-software",
};

const ProductSchema = z.object({
  slug: z
    .string()
    .min(1, "Slug is required.")
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers and hyphens."),
  category: z.enum(["TRACKER", "DASHCAM", "SOFTWARE"]),
  name: z.string().min(1, "Name is required."),
  tagline: z.string().min(1, "Tagline is required."),
  description: z.string().min(1, "Description is required."),
  priceLabel: z.string().min(1, "Price label is required."),
  specsText: z.string().optional(),
  faqsText: z.string().optional(),
  images: z.string().optional(),
  published: z.coerce.boolean().default(false),
  sortOrder: z.coerce.number().int().default(0),
});

export type ProductFormState = { error?: string } | undefined;

function parseForm(formData: FormData) {
  const result = ProductSchema.safeParse({
    slug: formData.get("slug"),
    category: formData.get("category"),
    name: formData.get("name"),
    tagline: formData.get("tagline"),
    description: formData.get("description"),
    priceLabel: formData.get("priceLabel"),
    specsText: formData.get("specsText") || "",
    faqsText: formData.get("faqsText") || "",
    images: formData.get("images") || "[]",
    published: formData.get("published") === "on",
    sortOrder: formData.get("sortOrder") || 0,
  });
  if (!result.success) return result;

  const { specsText, faqsText, images, ...rest } = result.data;
  return {
    success: true as const,
    data: {
      ...rest,
      specs: JSON.stringify(parseSpecsText(specsText ?? "")),
      faqs: JSON.stringify(parseFaqsText(faqsText ?? "")),
      images: JSON.stringify(parseImagesJson(images)),
    },
  };
}

function revalidateProducts(category?: string, slug?: string) {
  revalidatePath("/admin/products");
  if (category && CATEGORY_PATHS[category]) {
    revalidatePath(CATEGORY_PATHS[category]);
    if (slug) revalidatePath(`${CATEGORY_PATHS[category]}/${slug}`);
  }
}

export async function createProduct(_prevState: ProductFormState, formData: FormData): Promise<ProductFormState> {
  await verifySession();

  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  try {
    await db.product.create({ data: parsed.data });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return { error: "That slug is already in use — choose a different one." };
    }
    throw err;
  }

  revalidateProducts(parsed.data.category, parsed.data.slug);
  redirect("/admin/products");
}

export async function updateProduct(
  id: string,
  _prevState: ProductFormState,
  formData: FormData
): Promise<ProductFormState> {
  await verifySession();

  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  try {
    await db.product.update({ where: { id }, data: parsed.data });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return { error: "That slug is already in use — choose a different one." };
    }
    throw err;
  }

  revalidateProducts(parsed.data.category, parsed.data.slug);
  redirect("/admin/products");
}

export async function deleteProduct(id: string) {
  await verifySession();
  const product = await db.product.delete({ where: { id } });
  revalidateProducts(product.category);
}
