import type { ContentGroup } from "@/types/content";

/** The sidebar list of one collection. The first page is also its home. */
export function ContentNav({ groups }: { groups: ContentGroup[] }) {
  const first = groups[0]?.pages[0]?.slug;
}
