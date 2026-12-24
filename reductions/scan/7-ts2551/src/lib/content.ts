import type { Collection, ContentItem } from "@/types/content";

export function hrefFor(collection: Collection, item: ContentItem): string { throw 0; }

/** The pages before and after `slug`, in reading order. */
export function neighbours(
  collection: Collection,
  slug: string,
): { previous?: ContentItem; } { throw 0; }
