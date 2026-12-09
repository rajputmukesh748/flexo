"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function WeeklyActivityChart({ data }: { data: { day: string; minutes: number }[] }) {
  return (
    <div className="h-56" role="img" aria-label="Training minutes for each day this week">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 0, left: -20, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="#e5e5e5" />
          <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#737373" }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#737373" }} unit="m" />
          <Tooltip
            cursor={{ fill: "#f5f5f4" }}
            formatter={(value) => [`${value} min`, "Training"]}
            contentStyle={{ borderRadius: 12, border: "1px solid #e5e5e5", fontSize: 12 }}
          />
          <Bar dataKey="minutes" isAnimationActive={false} fill="#e76f51" radius={[6, 6, 0, 0]} maxBarSize={36} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
