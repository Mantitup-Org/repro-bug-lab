// Sums up the measured examples from the home page.
import { exampleResults } from "../src/data/examples.ts";
import { section, table } from "./lib/report.mjs";

function removedPackages(example) {
  return example.removed.join(", ") || "none";
}

function row(example) {
  return [example.name, `${example.before.lines} to ${example.after.lines}`, removedPackages(example)];
}

console.log(section("Results", table([["example", "lines", "removed"], ...exampleResults.map(row)])));
