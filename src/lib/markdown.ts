export interface Heading {
  depth: number;
  text: string;
}

/** Remove fenced code, so its comments are not read as headings. */
export function withoutCode(source: string): string {
  return source.replace(/^```[\s\S]*?^```/gm, "");
}

export function headings(source: string): Heading[] {
  return [...withoutCode(source).matchAll(/^(#{1,6})\s+(.+?)\s*$/gm)].map((match) => ({
    depth: match[1].length,
    text: match[2],
  }));
}

export function links(source: string): string[] {
  return [...withoutCode(source).matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)].map((match) => match[1]);
}

export function plainText(source: string): string {
  return withoutCode(source)
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#*`_>|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Minutes to read a page, at least one. */
export function readingTime(source: string, wordsPerMinute = 220): number {
  const words = plainText(source).split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / wordsPerMinute));
}
