import { useEffect, useMemo, useState } from "react";
import { computeStreaks, todayUtc, type Checkin, type Streak } from "@reset-crew/shared";
import { StreakChart } from "./StreakChart";
import { StreakTable } from "./StreakTable";
import { loadCheckins } from "./load-checkins";

export function App() {
  const [checkins, setCheckins] = useState<Checkin[] | null>(null);
  const [source, setSource] = useState<"mock" | "tracker">("mock");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadCheckins()
      .then((result) => {
        if (cancelled) return;
        setCheckins(result.checkins);
        setSource(result.source);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Could not load check-ins");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const streaks: Streak[] = useMemo(() => {
    if (!checkins) return [];
    const asOf = source === "mock" ? "2026-12-02" : todayUtc();
    return computeStreaks(checkins, asOf);
  }, [checkins, source]);

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">Energy, Strength &amp; Reset</p>
        <h1>Reset Crew streaks</h1>
        <p className="lede">
          Current streaks from daily check-ins. The habit plan is opt-in, and
          supplements are a personal choice to talk through with a doctor.
        </p>
      </header>

      {error ? <p className="banner error">{error}</p> : null}
      {!checkins && !error ? <p className="banner">Loading check-ins…</p> : null}

      {checkins ? (
        <>
          <p className="source">
            {source === "mock"
              ? "Showing sample data (set VITE_TRACKER_URL to use a live tracker)."
              : `Loaded ${checkins.length} check-ins from the tracker.`}
          </p>
          <section className="grid">
            <div className="panel">
              <h2>Current streaks</h2>
              <StreakTable streaks={streaks} />
            </div>
            <div className="panel">
              <h2>At a glance</h2>
              <StreakChart streaks={streaks} />
            </div>
          </section>
        </>
      ) : null}
    </main>
  );
}
