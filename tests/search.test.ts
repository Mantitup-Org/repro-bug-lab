import { describe, expect, it } from "vitest";
import { docs } from "@/config/docs";
import { guides } from "@/config/guides";
import { highlight, search, tokenize, type SearchEntry } from "@/lib/search";

const entries: SearchEntry[] = [
  ...docs.flatMap((group) => group.items.map((item) => ({ ...item, href: `/docs/${item.slug}` }))),
  ...guides.flatMap((group) => group.items.map((item) => ({ ...item, href: `/guides/${item.slug}` }))),
];

describe("search", () => {
  it("splits text into words", () => expect(tokenize("repro --run, TS2322!")).toEqual(["repro", "run", "ts2322"]));
  it("ranks a title match above a description match", () => expect(search(entries, "bisect")[0].href).toBe("/docs/bisect"));
  it("finds words by their start", () => expect(search(entries, "instal").map((r) => r.href)).toContain("/docs/installation"));
  it("uses the guide tag", () => expect(search(entries, "runtime")[0].href).toBe("/docs/runtime-errors"));
  it("limits the results", () => expect(search(entries, "a repro error", 3)).toHaveLength(3));
  it("returns nothing for an unknown word", () => expect(search(entries, "zebra")).toEqual([]));
  it("marks the matching part", () =>
    expect(highlight("Repro Scan", "scan")).toEqual([
      { text: "Repro ", match: false },
      { text: "Scan", match: true },
    ]));
});
