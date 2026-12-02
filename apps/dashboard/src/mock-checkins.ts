import type { Checkin } from "@reset-crew/shared";

/** Sample week ending 2026-12-02, used when no tracker URL is configured. */
export const mockCheckins: Checkin[] = [
  { user: "jules", habit: "sunlight", date: "2026-11-28" },
  { user: "jules", habit: "walk", date: "2026-11-30" },
  { user: "maya", habit: "sunlight", date: "2026-11-27" },
  { user: "maya", habit: "protein-breakfast", date: "2026-11-28" },
  { user: "maya", habit: "walk", date: "2026-11-29" },
  { user: "maya", habit: "lift", date: "2026-11-30" },
  { user: "maya", habit: "sunlight", date: "2026-12-01" },
  { user: "maya", habit: "protein-breakfast", date: "2026-12-01" },
  { user: "maya", habit: "walk", date: "2026-12-02" },
  { user: "maya", habit: "lights-out", date: "2026-12-02" },
  { user: "rio", habit: "walk", date: "2026-11-30" },
  { user: "rio", habit: "lift", date: "2026-12-01" },
  { user: "rio", habit: "sunlight", date: "2026-12-02" },
];
