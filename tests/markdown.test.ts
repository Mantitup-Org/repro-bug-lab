import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { headings, links, plainText, readingTime } from "@/lib/markdown";

const page = "# Title\n\nSome *bold* text and a [link](/docs/scan).\n\n```sh\n# not a heading\n```\n\n## Options\n\n### Deep one\n";

describe("markdown", () => {
  it("finds headings with their depth", () =>
    expect(headings(page)).toEqual([
      { depth: 1, text: "Title" },
      { depth: 2, text: "Options" },
      { depth: 3, text: "Deep one" },
    ]));
  it("ignores comments inside code blocks", () => expect(headings(page).map((h) => h.text)).not.toContain("not a heading"));
  it("collects link targets", () => expect(links(page)).toEqual(["/docs/scan"]));
  it("removes markup from text", () => expect(plainText(page)).toBe("Title Some bold text and a link. Options Deep one"));
  it("rounds reading time up", () => expect(readingTime("word ".repeat(230))).toBe(2));
  it("reads a short page in one minute", () => expect(readingTime("Hello")).toBe(1));
  it("reads the bisect page", () =>
    expect(headings(readFileSync("src/content/docs/bisect.mdx", "utf8")).map((h) => h.text)).toEqual([
      "Read the result",
      "Check the packages too",
    ]));
});
