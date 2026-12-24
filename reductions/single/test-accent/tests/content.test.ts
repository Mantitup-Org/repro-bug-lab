import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { docs } from "@/config/docs";
import { guides } from "@/config/guides";
import { allItems, findItem, groupOf, hrefFor, neighbours } from "@/lib/content";
import { count, fill, reduction } from "@/lib/format";
import { nextPreference } from "@/lib/theme";
import type { Collection } from "@/types/content";

const load = async () => ({ default: () => null });
const collection: Collection = { basePath: "/docs", groups: docs, load };

describe("content", () => {
  it("starts with the introduction", () => expect(allItems(collection)[0].slug).toBe("introduction"));
  it("finds a page by its slug", () => expect(findItem(collection, "scan")?.title).toBe("repro scan"));
  it("knows the group of a page", () => expect(groupOf(collection, "scan")?.title).toBe("Commands"));
  it("links to a page", () => expect(hrefFor(collection, allItems(collection)[1])).toBe("/docs/why-repro"));
  it("has no page before the first", () => expect(neighbours(collection, "introduction").previous).toBeUndefined());
  it("links to the page after this one", () => expect(neighbours(collection, "scan").next?.slug).toBe("reduce"));
  it("every guide has a file", () => {
    for (const item of guides.flatMap((group) => group.items)) expect(existsSync(`src/content/guides/${item.slug}.mdx`)).toBe(true);
  });
  it("fills names in copy", () => expect(fill("Step {step} of {total}", { step: 1, total: 4 })).toBe("Step 1 of 4"));
  it("uses the plural form", () => expect(count(0, ["file", "files"])).toBe("0 files"));
  it("shows how much was removed", () => expect(reduction(55, 18)).toBe(67));
  it("steps from dark back to system", () => expect(nextPreference("dark")).toBe("system"));
});
