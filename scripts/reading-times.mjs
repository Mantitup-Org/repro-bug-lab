// Draws a bar for the reading time of each page.
import { allPages } from "./lib/pages.mjs";

const WORDS_PER_MINUTE = 220;
const LONGEST = 2;

function minutes(page) {
  return Math.ceil(page.source.split(/\s+/).length / WORDS_PER_MINUTE);
}

function bar(value) {
  return "#".repeat(value) + ".".repeat(LONGEST - value);
}

for (const page of allPages()) console.log(`${bar(minutes(page)).padEnd(8)} ${page.title}`);
