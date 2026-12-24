import { colors } from "./colors.js";
import { exampleResults } from "../../src/data/examples.ts";

export function badge(name) {
  const example = exampleResults.find((result) => result.name === name);
  const color = example ? colors.verified : colors.unverified;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="20"><rect width="120" height="20" fill="${color}"/></svg>`;
}
