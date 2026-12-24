import { formatCount, formatResult } from "./format.js";

export function renderResults(items) {
  return `<p>${formatCount(items.length)}</p><ul>${items.map((item) => `<li>${formatResult(item)}</li>`).join("")}</ul>`;
}
