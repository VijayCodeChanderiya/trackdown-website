import { Plus } from "lucide-react";

export type Faq = { q: string; a: string };

export function FaqAccordion({ items }: { items: Faq[] }) {
  return (
    <div className="flex flex-col divide-y divide-line-soft border-t border-b border-line-soft">
      {items.map((item) => (
        <details key={item.q} className="group py-5">
          <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-sans font-semibold text-white">
            {item.q}
            <Plus className="w-4 h-4 shrink-0 text-purple-strong group-open:rotate-45 transition-transform" strokeWidth={2.2} />
          </summary>
          <p className="mt-3 text-mist leading-relaxed text-sm max-w-[65ch]">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
