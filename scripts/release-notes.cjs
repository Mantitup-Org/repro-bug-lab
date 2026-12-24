// Prints the release notes in color.
const { readFileSync } = require("node:fs");
const chalk = require("chalk");

function printRelease(release) {
  console.log(chalk.green(`v${release.version}`));
  for (const note of release.notes) console.log(`  - ${note}`);
}

JSON.parse(readFileSync("scripts/data/releases.json", "utf8")).forEach(printRelease);
