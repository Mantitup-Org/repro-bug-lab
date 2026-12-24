import { describe, expect, it } from "vitest";
import { RecentCache } from "@/lib/cache";

describe("recent cache", () => {
  it("returns what was stored", () => {
    const cache = new RecentCache<number>(2);
    cache.set("a", 1);
    expect(cache.get("a")).toBe(1);
  });
  it("never grows past its limit", () => {
    const cache = new RecentCache<number>(3);
    for (let i = 0; i < 10; i++) cache.set(`page-${i}`, i);
    expect(cache.size).toBe(3);
  });
  it("keeps a page that was just read", () => {
    const cache = new RecentCache<string>(2);
    cache.set("scan", "one");
    cache.set("reduce", "two");
    cache.get("scan");
    cache.set("bisect", "three");
    expect(cache.get("scan")).toBe("one");
  });
});
