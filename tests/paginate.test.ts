import { describe, expect, it } from "vitest";
import { pageNumbers, paginate } from "@/lib/paginate";

const all = Array.from({ length: 23 }, (_, i) => i + 1);

describe("pagination", () => {
  it("returns the first page", () => expect(paginate(all, 1, 10).items).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
  it("counts a partly filled last page", () => expect(paginate(all, 1, 10).pages).toBe(3));
  it("shows the range of the last page", () => expect(paginate(all, 3, 10)).toMatchObject({ from: 21, to: 23 }));
  it("stays inside the pages", () => expect(paginate(all, 99, 10).page).toBe(3));
  it("handles an empty list", () => expect(paginate([], 1, 10)).toMatchObject({ pages: 1, from: 0, to: 0 }));
  it("marks gaps between page numbers", () => expect(pageNumbers(5, 9)).toEqual([1, 0, 4, 5, 6, 0, 9]));
});
