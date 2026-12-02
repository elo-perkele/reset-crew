import { describe, expect, it } from "vitest";
import type { Checkin } from "./schema";
import { computeStreaks } from "./streaks";

const asOf = "2026-12-02";

function checkin(
  user: string,
  date: string,
  habit: Checkin["habit"] = "walk",
): Checkin {
  return { user, habit, date };
}

describe("computeStreaks", () => {
  it("returns an empty list when there are no check-ins", () => {
    expect(computeStreaks([], asOf)).toEqual([]);
  });

  it("counts a single check-in today as a one-day streak", () => {
    expect(computeStreaks([checkin("maya", "2026-12-02")], asOf)).toEqual([
      { user: "maya", days: 1 },
    ]);
  });

  it("counts consecutive days ending today", () => {
    const rows = [
      checkin("maya", "2026-11-30"),
      checkin("maya", "2026-12-01"),
      checkin("maya", "2026-12-02"),
    ];
    expect(computeStreaks(rows, asOf)).toEqual([{ user: "maya", days: 3 }]);
  });

  it("keeps a streak that last landed yesterday", () => {
    const rows = [
      checkin("jules", "2026-11-30"),
      checkin("jules", "2026-12-01"),
    ];
    expect(computeStreaks(rows, asOf)).toEqual([{ user: "jules", days: 2 }]);
  });

  it("resets when the last check-in is two or more days old", () => {
    expect(
      computeStreaks([checkin("rio", "2026-11-29", "lift")], asOf),
    ).toEqual([{ user: "rio", days: 0 }]);
  });

  it("starts the current streak after a gap", () => {
    const rows = [
      checkin("maya", "2026-11-20"),
      checkin("maya", "2026-11-21"),
      checkin("maya", "2026-12-01"),
      checkin("maya", "2026-12-02"),
    ];
    expect(computeStreaks(rows, asOf)).toEqual([{ user: "maya", days: 2 }]);
  });

  it("counts multiple habits on the same day as one day", () => {
    const rows = [
      checkin("maya", "2026-12-01", "sunlight"),
      checkin("maya", "2026-12-01", "walk"),
      checkin("maya", "2026-12-02", "lift"),
    ];
    expect(computeStreaks(rows, asOf)).toEqual([{ user: "maya", days: 2 }]);
  });

  it("computes each user independently and sorts by name", () => {
    const rows = [
      checkin("rio", "2026-12-02"),
      checkin("maya", "2026-12-01"),
      checkin("maya", "2026-12-02"),
      checkin("jules", "2026-11-28"),
    ];
    expect(computeStreaks(rows, asOf)).toEqual([
      { user: "jules", days: 0 },
      { user: "maya", days: 2 },
      { user: "rio", days: 1 },
    ]);
  });

  it("ignores future dates past asOf when walking the streak", () => {
    const rows = [
      checkin("maya", "2026-12-01"),
      checkin("maya", "2026-12-02"),
      checkin("maya", "2026-12-08"),
    ];
    expect(computeStreaks(rows, asOf)).toEqual([{ user: "maya", days: 2 }]);
  });
});
