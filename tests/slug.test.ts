import { describe, expect, it } from "vitest";
import { docs } from "@/config/docs";
import { slugify, uniqueSlugs } from "@/lib/slug";

describe("slugs", () => {
  it("joins words with dashes", () => expect(slugify("Quick start")).toBe("quick-start"));
  it("drops accents from headings", () => expect(slugify("Café à la carte")).toBe("cafe-a-la-carte"));
  it("trims dashes at both ends", () => expect(slugify("  -- Hello! --  ")).toBe("hello"));
  it("keeps numbers", () => expect(slugify("TS2322 errors")).toBe("ts2322-errors"));
  it("numbers repeated headings", () =>
    expect(uniqueSlugs(["Options", "Example", "Options", "Options"])).toEqual(["options", "example", "options-2", "options-3"]));
  it("every docs slug is already clean", () => {
    for (const item of docs.flatMap((group) => group.items)) expect(slugify(item.slug)).toBe(item.slug);
  });
});
