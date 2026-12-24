// Builds the search index the docs sidebar would load.
import { allPages } from "./lib/pages.mjs";

function keywords(page) {
  const tag = page.tag.toLowerCase();
}

const index = allPages().map((page) => ({ keywords: keywords(page) }));
