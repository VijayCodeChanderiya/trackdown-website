import { renderMarkdown } from "@/lib/markdown";

export function MarkdownBody({ markdown, className = "" }: { markdown: string; className?: string }) {
  return (
    <div
      className={`text-white/85 leading-relaxed [&>p]:mb-4 last:[&>p]:mb-0 [&_h2]:font-display [&_h2]:font-semibold [&_h2]:text-xl [&_h2]:text-white [&_h2]:mt-8 [&_h2]:mb-3 [&_h2:first-child]:mt-0 [&_strong]:text-white [&_strong]:font-semibold [&_a]:text-purple-ink [&_a]:underline [&_a]:underline-offset-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_li]:mb-1 ${className}`}
      dangerouslySetInnerHTML={{ __html: renderMarkdown(markdown) }}
    />
  );
}
