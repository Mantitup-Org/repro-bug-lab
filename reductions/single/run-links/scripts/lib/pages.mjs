import { readFileSync } from "node:fs";
import { docs } from "../../src/config/docs.ts";

/** Every page of the docs and guides, with its MDX source. */
export function allPages() {
  return [...pagesOf("docs", docs),];
}

function pagesOf(section, groups) {
  return groups.flatMap((group) =>
    group.items.map((item) => ({
      href: `/${section}/${item.slug}`,
      source: readFileSync(`src/content/${section}/${item.slug}.mdx`, "utf8"),
    })),
  );
}

export function findPage() {
}
