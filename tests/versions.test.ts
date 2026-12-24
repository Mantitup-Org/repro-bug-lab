import { describe, expect, it } from "vitest";
import { compareVersions, newest, parseVersion } from "@/lib/versions";

describe("versions", () => {
  it("reads a tag", () => expect(parseVersion("v1.20.3")).toEqual([1, 20, 3]));
  it("sorts 1.10 after 1.9", () => expect(compareVersions("1.10.0", "1.9.0")).toBeGreaterThan(0));
  it("treats equal versions as equal", () => expect(compareVersions("v2.0.0", "2.0.0")).toBe(0));
  it("finds the newest release", () => expect(newest(["0.9.0", "0.10.1", "0.2.8"])).toBe("0.10.1"));
  it("refuses other text", () => expect(() => parseVersion("latest")).toThrow("Not a version: latest"));
});
