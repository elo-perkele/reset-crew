import { describe, expect, it } from "vitest";
import { loadCheckins } from "./load-checkins";
import { mockCheckins } from "./mock-checkins";

describe("loadCheckins", () => {
  it("returns mock data when no tracker URL is set", async () => {
    const result = await loadCheckins("");
    expect(result.source).toBe("mock");
    expect(result.checkins).toEqual(mockCheckins);
  });
});
