export interface SearchEntry {
  href: string;
  title: string;
  description: string;
  tag?: string;
}

export interface SearchResult extends SearchEntry {
  score: number;
}

export function tokenize(text: string): string[] {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

/** A title match counts more than one in the description. */
export function scoreEntry(entry: SearchEntry, query: string): number {
  const title = tokenize(entry.title);
  const description = tokenize(entry.description);
  let score = 0;
  for (const word of tokenize(query)) {
    if (title.includes(word)) score += 10;
    else if (title.some((other) => other.startsWith(word))) score += 6;
    if (description.includes(word)) score += 3;
    if (entry.tag?.toLowerCase() === word) score += 4;
  }
  return score;
}

/** The best matches first. Equal scores keep the order of the docs. */
export function search(entries: SearchEntry[], query: string, limit = 5): SearchResult[] {
  return entries
    .map((entry) => ({ ...entry, score: scoreEntry(entry, query) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => a.score - b.score)
    .slice(0, limit);
}

/** Split text into matching and other parts, to draw matches in bold. */
export function highlight(text: string, query: string): { text: string; match: boolean }[] {
  const words = tokenize(query);
  if (words.length === 0) return [{ text, match: false }];
  return text
    .split(new RegExp(`(${words.join("|")})`, "gi"))
    .filter((part) => part !== "")
    .map((part) => ({ text: part, match: words.includes(part.toLowerCase()) }));
}
