import { describe, expect, it } from "vitest";
import { mapLimit, retry } from "@/lib/async";

const tick = () => new Promise<void>((resolve) => setImmediate(resolve));

describe("async helpers", () => {
  it("keeps the order of the results", async () =>
    expect(await mapLimit([1, 2, 3, 4], 2, async (n) => n * 10)).toEqual([10, 20, 30, 40]));
  it("never runs more than the limit at once", async () => {
    let running = 0;
    let most = 0;
    await mapLimit(Array.from({ length: 12 }), 3, async () => {
      most = Math.max(most, ++running);
      await tick();
      running--;
    });
    expect(most).toBe(3);
  });
  it("tries again after a failure", async () => {
    let calls = 0;
    expect(await retry(async () => (++calls < 3 ? Promise.reject(new Error("busy")) : "done"), 3)).toBe("done");
  });
  it("gives up with the last error", async () =>
    expect(retry(() => Promise.reject(new Error("offline")), 2)).rejects.toThrow("offline"));
});
