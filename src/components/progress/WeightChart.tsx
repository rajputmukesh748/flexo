"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatShort } from "@/lib/dates";
import type { ProgressEntry } from "@/types";

export function WeightChart({ entries }: { entries: ProgressEntry[] }) {
  // Entries are stored newest first; the chart reads oldest to newest.
  const data = [...entries].reverse().map((e) => ({ date: formatShort(e.date), weight: e.weightKg }));

  return (
    <div className="h-64" role="img" aria-label="Body weight in kilograms over time">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="#e5e5e5" />
          <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#737373" }} />
          <YAxis
            domain={["dataMin - 1", "dataMax + 1"]}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: "#737373" }}
            unit=" kg"
            width={56}
          />
          <Tooltip
            formatter={(value) => [`${value} kg`, "Weight"]}
            contentStyle={{ borderRadius: 12, border: "1px solid #e5e5e5", fontSize: 12 }}
          />
          <Line
            type="monotone"
            dataKey="weight"
            isAnimationActive={false}
            stroke="#e76f51"
            strokeWidth={2.5}
            dot={{ r: 3, fill: "#e76f51" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
