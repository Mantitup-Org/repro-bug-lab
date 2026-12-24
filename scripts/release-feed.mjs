// Prints the release feed.
import { readFileSync } from "node:fs";

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function isoDate(release) {
  return new Date(`${release.date}T00:00:00Z`).toISOString();
}

function entry(release) {
  return `<item><title>${release.version}</title><pubDate>${isoDate(release)}</pubDate></item>`;
}

console.log(readJson("scripts/data/releases.json").map(entry).join("\n"));
