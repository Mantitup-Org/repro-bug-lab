// Prints the depth of the navigation tree.
import { readFileSync } from "node:fs";

const root = JSON.parse(readFileSync("scripts/data/navigation.json", "utf8"));

function resolveChildren(node) {
  return node.children.map((child) => (child.ref ? find(root, child.ref) : child));
}

function find(node, id) {
  if (node.id === id) return node;
  for (const child of node.children ?? []) {
    const found = find(child, id);
    if (found) return found;
  }
}

function depth(node) {
  return 1 + Math.max(0, ...resolveChildren(node).map(depth));
}

console.log(`The navigation is ${depth(root)} levels deep.`);
