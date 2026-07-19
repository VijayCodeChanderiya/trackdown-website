export type Spec = { label: string; value: string };

// Admin edits specs as plain lines of "Label: Value" text rather than a
// dynamic add/remove-row UI — simpler to build and to use for a handful of
// rows, and still round-trips cleanly to/from the JSON stored in the DB.
export function parseSpecsText(text: string): Spec[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const idx = line.indexOf(":");
      if (idx === -1) return { label: line, value: "" };
      return { label: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim() };
    });
}

export function specsToText(specs: Spec[]): string {
  return specs.map((s) => (s.value ? `${s.label}: ${s.value}` : s.label)).join("\n");
}

export function parseSpecsJson(json: string): Spec[] {
  try {
    const parsed = JSON.parse(json);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
