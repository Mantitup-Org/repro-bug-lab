import { describe, expect, it } from "vitest";
import { exampleResults } from "@/data/examples";
import { groupBy, mean, median, sum } from "@/lib/stats";

describe("stats", () => {
  it("adds numbers", () => expect(sum([1, 2, 3.5])).toBe(6.5));
  it("averages nothing as zero", () => expect(mean([])).toBe(0));
  it("takes the middle of an even list", () => expect(median([10, 2, 4, 8])).toBe(6));
  it("sorts by value, not by text", () => expect(median([100, 9, 20])).toBe(20));
  it("does not change its input", () => {
    const values = [3, 1, 2];
    median(values);
    expect(values).toEqual([3, 1, 2]);
  });
  it("groups the examples by kind", () => {
    const groups = groupBy(exampleResults, (example) => example.kind);
    expect(sum(Object.values(groups).map((list) => list.length))).toBe(exampleResults.length);
  });
});
