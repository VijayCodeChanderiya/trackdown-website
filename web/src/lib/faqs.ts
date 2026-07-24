import type { Faq } from "@/components/faq-accordion";

export type { Faq };

// Admin edits FAQs as Q:/A: line pairs, one FAQ per pair, blank lines
// between them optional — simpler to build and use than a dynamic
// add/remove-row UI, and still round-trips cleanly to/from the JSON
// stored in the DB.
export function parseFaqsText(text: string): Faq[] {
  const lines = text.split("\n").map((l) => l.trim());
  const faqs: Faq[] = [];
  let currentQ: string | null = null;

  for (const line of lines) {
    if (line.toLowerCase().startsWith("q:")) {
      currentQ = line.slice(2).trim();
    } else if (line.toLowerCase().startsWith("a:") && currentQ) {
      faqs.push({ q: currentQ, a: line.slice(2).trim() });
      currentQ = null;
    }
  }
  return faqs;
}

export function faqsToText(faqs: Faq[]): string {
  return faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n");
}

export function parseFaqsJson(json: string | null | undefined): Faq[] {
  if (!json) return [];
  try {
    const parsed = JSON.parse(json);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
