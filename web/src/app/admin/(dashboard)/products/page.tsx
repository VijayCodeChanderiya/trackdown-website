import Link from "next/link";
import { db } from "@/lib/db";
import { deleteProduct } from "@/app/actions/products";
import { DeleteButton } from "@/components/admin/delete-button";
import { Plus, Pencil } from "lucide-react";

const categoryLabels: Record<string, string> = {
  TRACKER: "GPS Tracker",
  DASHCAM: "Dash Cam",
  SOFTWARE: "Software Plan",
};

export default async function AdminProductsListPage() {
  const products = await db.product.findMany({ orderBy: [{ category: "asc" }, { sortOrder: "asc" }] });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">Products</span>
          <h1 className="font-display font-semibold text-2xl mt-2">{products.length} product{products.length === 1 ? "" : "s"}</h1>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 font-display font-semibold tracking-wide uppercase text-xs bg-purple text-white hover:bg-purple-strong px-5 py-3 transition-colors"
        >
          <Plus className="w-4 h-4" strokeWidth={2} />
          New product
        </Link>
      </div>

      <div className="mt-8 border border-line rounded-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line bg-black-raised">
              <th className="text-left font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim px-4 py-3">Name</th>
              <th className="text-left font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim px-4 py-3">Category</th>
              <th className="text-left font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim px-4 py-3">Price</th>
              <th className="text-left font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim px-4 py-3">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-line-soft last:border-b-0">
                <td className="px-4 py-3.5 text-white/90 font-medium">{p.name}</td>
                <td className="px-4 py-3.5 text-mist">{categoryLabels[p.category]}</td>
                <td className="px-4 py-3.5 text-mist">{p.priceLabel}</td>
                <td className="px-4 py-3.5">
                  <span
                    className={`font-mono text-[11px] uppercase tracking-wide px-2 py-1 rounded-sm ${
                      p.published ? "text-signal bg-signal/10" : "text-mist-dim bg-white/5"
                    }`}
                  >
                    {p.published ? "Published" : "Hidden"}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-1 justify-end">
                    <Link href={`/admin/products/${p.id}`} className="p-1.5 text-mist-dim hover:text-white transition-colors">
                      <Pencil className="w-4 h-4" strokeWidth={1.8} />
                    </Link>
                    <DeleteButton
                      action={deleteProduct.bind(null, p.id)}
                      confirmMessage={`Delete "${p.name}"? This can't be undone.`}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {products.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-mist-dim text-sm">
                  No products yet.{" "}
                  <Link href="/admin/products/new" className="text-purple-ink underline underline-offset-2">
                    Add your first one
                  </Link>
                  .
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
