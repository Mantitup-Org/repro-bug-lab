import { describe, expect, it } from "vitest";
import { slugify, } from "@/lib/slug";

describe("slugs", () => {
  it("drops accents from headings", () => expect(slugify("Café à la carte")).toBe("cafe-a-la-carte"));
});
