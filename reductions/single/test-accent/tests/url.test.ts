import { describe, expect, it } from "vitest";
import { isExternal, joinPath, withQuery } from "@/lib/url";

describe("urls", () => {
  it("joins parts with one slash", () => expect(joinPath("/docs/", "/scan/")).toBe("/docs/scan"));
  it("returns the home page for no parts", () => expect(joinPath("", "/")).toBe("/"));
  it("leaves out empty query values", () => expect(withQuery("/docs", { q: "scan", page: undefined })).toBe("/docs?q=scan"));
  it("keeps a zero in the query", () => expect(withQuery("/docs", { page: 0 })).toBe("/docs?page=0"));
  it("escapes the query", () => expect(withQuery("/docs", { q: "a&b" })).toBe("/docs?q=a%26b"));
  it("knows mail links are external", () => expect(isExternal("mailto:a@b.c")).toBe(true));
});
