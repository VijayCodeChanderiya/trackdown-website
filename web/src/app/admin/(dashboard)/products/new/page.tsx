import { ProductForm } from "@/components/admin/product-form";

export default function NewProductPage() {
  return (
    <div>
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">Products</span>
      <h1 className="font-display font-semibold text-2xl mt-2 mb-8">New product</h1>
      <ProductForm />
    </div>
  );
}
