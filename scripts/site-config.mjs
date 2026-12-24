// Prints the settings the feeds use.
import { readFileSync } from "node:fs";

function loadConfig(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

const config = loadConfig("scripts/data/site.config.json");
console.log(`${config.title}: ${config.origin}${config.feeds.releases}`);
