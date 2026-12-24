// Builds the search index the docs sidebar would load.
import { allPages } from "./lib/pages.mjs";
import { table } from "./lib/report.mjs";

function keywords(page) {
  const tag = (page.tag ?? "").toLowerCase();
  return [...new Set([tag, ...page.title.toLowerCase().split(/\W+/)])].filter(Boolean);
}

const index = allPages().map((page) => ({ href: page.href, keywords: keywords(page) }));
console.log(table([["page", "keywords"], ...index.map((entry) => [entry.href, entry.keywords.join(" ")])]));
