import { StreakSchema, type Checkin, type Streak } from "./schema";

export function addUtcDays(isoDate: string, delta: number): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + delta);
  return date.toISOString().slice(0, 10);
}

export function diffUtcDays(later: string, earlier: string): number {
  const a = Date.parse(`${later}T00:00:00Z`);
  const b = Date.parse(`${earlier}T00:00:00Z`);
  return Math.round((a - b) / 86_400_000);
}

export function todayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Current streak per user: consecutive calendar days with at least one
 * check-in, ending today or yesterday (relative to `asOf`). A gap of two
 * or more days resets the streak to 0. Multiple habits on the same day
 * count as a single day.
 */
export function computeStreaks(
  checkins: readonly Checkin[],
  asOf: string = todayUtc(),
): Streak[] {
  const datesByUser = new Map<string, Set<string>>();

  for (const checkin of checkins) {
    const dates = datesByUser.get(checkin.user) ?? new Set<string>();
    dates.add(checkin.date);
    datesByUser.set(checkin.user, dates);
  }

  const streaks: Streak[] = [...datesByUser.keys()].sort().map((user) => {
    const dates = datesByUser.get(user)!;
    const latest = [...dates].sort().at(-1)!;

    let cursor: string | null = null;
    if (latest > asOf) {
      if (dates.has(asOf)) cursor = asOf;
      else if (dates.has(addUtcDays(asOf, -1))) cursor = addUtcDays(asOf, -1);
    } else if (diffUtcDays(asOf, latest) <= 1) {
      cursor = latest;
    }

    if (!cursor) {
      return StreakSchema.parse({ user, days: 0 });
    }

    let days = 0;
    while (dates.has(cursor)) {
      days += 1;
      cursor = addUtcDays(cursor, -1);
    }

    return StreakSchema.parse({ user, days });
  });

  return streaks;
}
