import { describe, expect, it } from "vitest";
import { CheckinSchema, StreakSchema } from "./schema";

describe("CheckinSchema", () => {
  it("accepts a complete check-in", () => {
    const parsed = CheckinSchema.parse({
      user: "maya",
      habit: "walk",
      date: "2026-12-02",
      note: "around the block",
    });
    expect(parsed).toEqual({
      user: "maya",
      habit: "walk",
      date: "2026-12-02",
      note: "around the block",
    });
  });

  it("trims fields and allows a missing note", () => {
    const parsed = CheckinSchema.parse({
      user: "  maya  ",
      habit: "lift",
      date: "2026-12-02",
    });
    expect(parsed.user).toBe("maya");
    expect(parsed.note).toBeUndefined();
  });

  it("rejects an unknown habit", () => {
    const result = CheckinSchema.safeParse({
      user: "maya",
      habit: "scroll",
      date: "2026-12-02",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a non-ISO date", () => {
    const result = CheckinSchema.safeParse({
      user: "maya",
      habit: "walk",
      date: "12/02/2026",
    });
    expect(result.success).toBe(false);
  });
});

describe("StreakSchema", () => {
  it("accepts a non-negative integer day count", () => {
    expect(StreakSchema.parse({ user: "jules", days: 0 })).toEqual({
      user: "jules",
      days: 0,
    });
  });

  it("rejects a fractional or negative count", () => {
    expect(StreakSchema.safeParse({ user: "jules", days: -1 }).success).toBe(
      false,
    );
    expect(StreakSchema.safeParse({ user: "jules", days: 1.5 }).success).toBe(
      false,
    );
  });
});
