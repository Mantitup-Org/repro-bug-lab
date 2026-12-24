import { findItem, } from "@/lib/content";
import type { Collection } from "@/types/content";

/** One page of a collection: its title, its MDX and links onward. */
export async function ContentPage({ collection, slug }: { collection: Collection; slug: string }) {
  const item = findItem(collection, slug);
  return (
    <article>
      <header>
        <p>{item.description}</p>
      </header>
    </article>
  );
}
