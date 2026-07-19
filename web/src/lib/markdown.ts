import { marked } from "marked";

// Admin-authored content only (single trusted admin user, see src/lib/dal.ts)
// — rendered via dangerouslySetInnerHTML in blog/news detail pages. If this
// ever accepts content from anyone other than the admin portal, add
// sanitization (e.g. isomorphic-dompurify) before rendering.
export function renderMarkdown(markdown: string): string {
  return marked.parse(markdown, { breaks: true, async: false }) as string;
}
