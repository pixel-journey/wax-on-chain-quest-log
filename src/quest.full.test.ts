import { describe, expect, it } from "vitest";
import { complete, isFullLog } from "./quest";

describe("isFullLog", () => {
  it("is true at 20 ids and the next append is refused", () => {
    const done = Array.from({ length: 20 }, (_, i) => `quest-${i + 1}`);
    expect(isFullLog(done)).toBe(true);
    expect(complete(done, "quest-21").ok).toBe(false);
    expect(isFullLog(done.slice(0, 19))).toBe(false);
  });
});
