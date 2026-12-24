import { readFileSync } from "node:fs";
import { docs } from "../../src/config/docs.ts";
import { guides } from "../../src/config/guides.ts";

/** Every page of the docs and guides, with its MDX source. */
export function allPages() {
  return [...pagesOf("docs", docs), ...pagesOf("guides", guides)];
}

function pagesOf(section, groups) {
  return groups.flatMap((group) =>
    group.items.map((item) => ({
      ...item,
      section,
      group: group.title,
      href: `/${section}/${item.slug}`,
      source: readFileSync(`src/content/${section}/${item.slug}.mdx`, "utf8"),
    })),
  );
}

export function findPage(pages, href) {
  return pages.find((page) => page.href === href);
}
