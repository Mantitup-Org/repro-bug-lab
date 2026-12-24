// Prints the address used when a page is shared.
import { allPages } from "./lib/pages.mjs";

function readable(url) {
  return decodeURIComponent(url);
}

function shareUrl(page) {
  return `https://x.com/intent/post?text=${encodeURIComponent(page.title)}`;
}

for (const page of allPages()) console.log(readable(shareUrl(page)));
