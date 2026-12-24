import { describe, expect, it } from "vitest";
import { diffLines } from "@/lib/diff";

const text = (before: string, after: string) =>
  diffLines(before.split(" "), after.split(" ")).map((l) => ({ same: " ", removed: "-", added: "+" })[l.kind] + l.text);

describe("line diff", () => {
  it("marks a removed line", () => expect(text("a b c", "a c")).toEqual([" a", "-b", " c"]));
  it("marks an added line at the end", () => expect(text("a b", "a b c")).toEqual([" a", " b", "+c"]));
  it("shows a change as removed, then added", () => expect(text("a x c", "a y c")).toEqual([" a", "-x", "+y", " c"]));
  it("keeps equal files unchanged", () => expect(text("a b", "a b")).toEqual([" a", " b"]));
});
