// Loads every page the way a prerender would, a few at a time.
import { readFile } from "node:fs/promises";
import { allPages } from "./lib/pages.mjs";

async function loadPage(page) {
  const source = await readFile(`src/content/${page.section}/${page.slug}.mdx`, "utf8");
  return { href: page.href, size: source.length };
}

async function main() {
  const loaded = await Promise.all(allPages().map(loadPage));
  console.log(`Loaded ${loaded.length} pages, ${loaded.reduce((sum, page) => sum + page.size, 0)} characters.`);
}

main();
