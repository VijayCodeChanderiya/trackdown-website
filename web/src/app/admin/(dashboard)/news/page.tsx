import Link from "next/link";
import { db } from "@/lib/db";
import { deleteNews } from "@/app/actions/news";
import { DeleteButton } from "@/components/admin/delete-button";
import { Plus, Pencil } from "lucide-react";

export default async function AdminNewsListPage() {
  const items = await db.newsItem.findMany({ orderBy: { publishedAt: "desc" } });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">News</span>
          <h1 className="font-display font-semibold text-2xl mt-2">{items.length} item{items.length === 1 ? "" : "s"}</h1>
        </div>
        <Link
          href="/admin/news/new"
          className="inline-flex items-center gap-2 font-display font-semibold tracking-wide uppercase text-xs bg-purple text-white hover:bg-purple-strong px-5 py-3 transition-colors"
        >
          <Plus className="w-4 h-4" strokeWidth={2} />
          New item
        </Link>
      </div>

      <div className="mt-8 border border-line rounded-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line bg-black-raised">
              <th className="text-left font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim px-4 py-3">Title</th>
              <th className="text-left font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim px-4 py-3">Status</th>
              <th className="text-left font-mono text-[11px] uppercase tracking-[0.08em] text-mist-dim px-4 py-3">Date</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {items.map((n) => (
              <tr key={n.id} className="border-b border-line-soft last:border-b-0">
                <td className="px-4 py-3.5 text-white/90 font-medium">{n.title}</td>
                <td className="px-4 py-3.5">
                  <span
                    className={`font-mono text-[11px] uppercase tracking-wide px-2 py-1 rounded-sm ${
                      n.published ? "text-signal bg-signal/10" : "text-mist-dim bg-white/5"
                    }`}
                  >
                    {n.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-mist-dim text-xs">{n.publishedAt.toLocaleDateString("en-IN")}</td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-1 justify-end">
                    <Link href={`/admin/news/${n.id}`} className="p-1.5 text-mist-dim hover:text-white transition-colors">
                      <Pencil className="w-4 h-4" strokeWidth={1.8} />
                    </Link>
                    <DeleteButton
                      action={deleteNews.bind(null, n.id)}
                      confirmMessage={`Delete "${n.title}"? This can't be undone.`}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-mist-dim text-sm">
                  No news items yet.{" "}
                  <Link href="/admin/news/new" className="text-purple-ink underline underline-offset-2">
                    Publish your first one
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
