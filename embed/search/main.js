import { docs } from "../../src/config/docs.ts";
import { renderResults } from "./render.js";

export function mount(element, query) {
  const items = docs.flatMap((group) => group.items);
  element.innerHTML = renderResults(items.filter((item) => item.title.toLowerCase().includes(query)));
}
