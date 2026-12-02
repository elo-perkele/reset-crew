import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Streak } from "@reset-crew/shared";

export function StreakChart({ streaks }: { streaks: Streak[] }) {
  return (
    <div className="chart-frame" role="img" aria-label="Bar chart of current streaks">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={streaks} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="rgba(255, 244, 230, 0.08)" vertical={false} />
          <XAxis dataKey="user" stroke="#c8b8a2" tickLine={false} axisLine={false} />
          <YAxis
            allowDecimals={false}
            stroke="#c8b8a2"
            tickLine={false}
            axisLine={false}
            width={32}
          />
          <Tooltip
            cursor={{ fill: "rgba(255, 244, 230, 0.06)" }}
            contentStyle={{
              background: "#1c1712",
              border: "1px solid #3a3128",
              borderRadius: 8,
              color: "#fff4e6",
            }}
            formatter={(value) => [`${value as number} day streak`, "Streak"]}
          />
          <Bar dataKey="days" fill="#e8a54b" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
