// Fails when a docs page links to a page that does not exist.
import { allPages, findPage } from "./lib/pages.mjs";

class BrokenLinkError extends Error {
  name = "BrokenLinkError";
}

function linksIn(source) {
  return [...source.matchAll(/\]\((\/(?:docs|guides)\/[a-z0-9-]+)/g)].map((match) => match[1]);
}

function checkPage(pages, page) {
  for (const href of linksIn(page.source)) {
    if (!findPage(pages, href)) throw new BrokenLinkError(`${page.href} links to ${href}, which does not exist`);
  }
}

const pages = allPages();
pages.forEach((page) => checkPage(pages, page));
console.log(`Checked the links of ${pages.length} pages.`);
