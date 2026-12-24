// Prints an id for this build from the size of the content.
import { allPages } from "./lib/pages.mjs";

function checksum(text) {
  let hash = 7n;
  for (const char of text) hash = (hash * 31n + BigInt(char.codePointAt(0))) % 1000000007n;
  return hash;
}

function buildId(pages) {
  return pages.reduce((total, page) => total + checksum(page.source), 0n).toString(36);
}

console.log(buildId(allPages()));
