// Prints the depth of the navigation tree.
import { readFileSync } from "node:fs";

const root = JSON.parse(readFileSync("scripts/data/navigation.json", "utf8"));

function resolveChildren(node) {
  return node.children;
}

function depth(node) {
  return 1 + Math.max(0, ...resolveChildren(node).map(depth));
}

console.log(`The navigation is ${depth(root)} levels deep.`);
