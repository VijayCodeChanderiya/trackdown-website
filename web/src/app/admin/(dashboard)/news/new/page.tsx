import { NewsForm } from "@/components/admin/news-form";

export default function NewNewsPage() {
  return (
    <div>
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">News</span>
      <h1 className="font-display font-semibold text-2xl mt-2 mb-8">New news item</h1>
      <NewsForm />
    </div>
  );
}
