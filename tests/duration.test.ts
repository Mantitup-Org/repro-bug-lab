import { describe, expect, it } from "vitest";
import { exampleResults } from "@/data/examples";
import { parseDuration, shortDuration } from "@/lib/duration";

describe("durations", () => {
  it("shows seconds", () => expect(shortDuration(45)).toBe("45s"));
  it("shows minutes and seconds", () => expect(shortDuration(73)).toBe("1m 13s"));
  it("leaves out empty seconds", () => expect(shortDuration(120)).toBe("2m"));
  it("shows hours and minutes", () => expect(shortDuration(7500)).toBe("2h 5m"));
  it("reads days for share links", () => expect(parseDuration("7d")).toBe(604800));
  it("refuses unknown units", () => expect(() => parseDuration("3 weeks")).toThrow(RangeError));
  it("every example has a time", () => {
    for (const example of exampleResults) expect(shortDuration(Number(example.seconds))).toMatch(/^\d+[ms]/);
  });
});
