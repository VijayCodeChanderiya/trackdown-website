import { type ComponentType } from "react";

type Feature = { icon: ComponentType<{ className?: string }>; title: string; copy: string };

export function FeatureGrid({ features, columns = 3 }: { features: Feature[]; columns?: 2 | 3 | 4 }) {
  const colClass = columns === 2 ? "md:grid-cols-2" : columns === 4 ? "md:grid-cols-4" : "md:grid-cols-3";
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${colClass} gap-6`}>
      {features.map(({ icon: Icon, title, copy }) => (
        <div key={title} className="border border-line-soft rounded-sm p-6 bg-black-raised">
          <Icon className="w-7 h-7 text-purple-strong" />
          <h3 className="font-display font-semibold text-base mt-4">{title}</h3>
          <p className="mt-2 text-sm text-mist leading-relaxed">{copy}</p>
        </div>
      ))}
    </div>
  );
}
