export interface SearchableDoc {
  id: string;
  /** Primary display title. */
  label: string;
  /** Secondary description shown under the title. */
  summary?: string;
  /** Extra search terms (synonyms, translations, keywords). */
  keywords?: string;
  /** Category label shown at the right of the result row. */
  group?: string;
  /** Original order; used as the tie-breaker after relevance. */
  order?: number;
}

export interface SearchOptions {
  /** When true, do not return anything for an empty query. */
  requireQuery?: boolean;
}

/**
 * Lightweight fuzzy/substring scoring for the docs search and command palette.
 * All whitespace-separated tokens must match either across the combined text or
 * as an in-order subsequence of the label (so "bt" finds Button).
 */
export function searchDocs<T extends SearchableDoc>(
  docs: readonly T[],
  query: string,
  options: SearchOptions = {}
): T[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return options.requireQuery ? [] : [...docs];

  const tokens = trimmed.split(/\s+/).filter(Boolean);
  const scored: Array<{ doc: T; score: number; order: number }> = [];

  docs.forEach((doc, index) => {
    const label = doc.label.toLowerCase();
    const keywords = (doc.keywords ?? "").toLowerCase();
    const summary = (doc.summary ?? "").toLowerCase();
    const group = (doc.group ?? "").toLowerCase();
    const haystack = `${label} ${keywords} ${summary} ${group}`;

    let score = 0;
    const everyTokenFound = tokens.every((token) => haystack.includes(token));

    if (label === trimmed) score += 1000;
    else if (label.startsWith(trimmed)) score += 500;
    else if (label.includes(trimmed)) score += 300;
    if (keywords.includes(trimmed)) score += 120;
    if (summary.includes(trimmed)) score += 60;
    if (group.includes(trimmed)) score += 40;

    if (everyTokenFound) {
      for (const token of tokens) {
        if (label === token) score += 220;
        else if (label.startsWith(token)) score += 150;
        else if (label.includes(token)) score += 90;
        if (keywords.includes(token)) score += 30;
        if (summary.includes(token)) score += 15;
        if (group.includes(token)) score += 10;
      }
    } else if (!trimmed.includes(" ") && tokens.length === 1) {
      const fuzzy = subsequenceScore(label, trimmed);
      if (fuzzy > 0) score += fuzzy;
    }

    if (score > 0) scored.push({ doc, score, order: doc.order ?? index });
  });

  scored.sort((a, b) => b.score - a.score || a.order - b.order);
  return scored.map((entry) => entry.doc);
}

/** In-order character match with a small bonus for consecutive characters. */
function subsequenceScore(label: string, query: string): number {
  if (query.length < 2) return 0;
  let cursor = 0;
  let consecutive = 0;
  let bonus = 0;
  for (const char of query) {
    const found = label.indexOf(char, cursor);
    if (found === -1) return 0;
    if (found === cursor) {
      consecutive += 1;
      bonus += consecutive * 4;
    } else {
      consecutive = 0;
    }
    cursor = found + 1;
  }
  return 30 + bonus;
}
