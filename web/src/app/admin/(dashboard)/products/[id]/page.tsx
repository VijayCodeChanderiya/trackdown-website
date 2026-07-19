import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ProductForm } from "@/components/admin/product-form";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await db.product.findUnique({ where: { id } });
  if (!product) notFound();

  return (
    <div>
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">Products</span>
      <h1 className="font-display font-semibold text-2xl mt-2 mb-8">Edit product</h1>
      <ProductForm product={product} />
    </div>
  );
}
