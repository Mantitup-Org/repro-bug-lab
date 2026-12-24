import Link from "next/link";
import { hrefFor } from "@/lib/content";
import { guidesCollection } from "@/lib/collections";
import type { ContentItem } from "@/types/content";

function StarterGuide({ item }: { item: ContentItem }) {
  return (
    <Link
      href={hrefFor(guidesCollection, item)}
    >
      <p>
        {item.description}
      </p>
    </Link>
  );
}
