"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { FormField, inputClass } from "@/components/ui/FormField";
import { progressEntries } from "@/data/progress";
import { DEMO_TODAY, daysAgo, formatShort } from "@/lib/dates";
import { cn, uid } from "@/lib/utils";
import type { ProgressEntry } from "@/types";
import { WeightChart } from "./WeightChart";

const ranges = [
  { label: "4 weeks", days: 28 },
  { label: "8 weeks", days: 56 },
  { label: "12 weeks", days: 84 },
];

export function ProgressView() {
  const [entries, setEntries] = useState<ProgressEntry[]>(progressEntries);
  const [rangeDays, setRangeDays] = useState(84);
  const [weight, setWeight] = useState("");
  const [date, setDate] = useState(DEMO_TODAY.toISOString().slice(0, 10));

  const cutoff = daysAgo(rangeDays).toISOString().slice(0, 10);
  const visible = entries.filter((e) => e.date >= cutoff);

  function addEntry(e: React.FormEvent) {
    e.preventDefault();
    const kg = Number(weight);
    if (!kg) return;
    setEntries((prev) => [{ id: uid("p"), date, weightKg: kg }, ...prev].sort((a, b) => b.date.localeCompare(a.date)));
    setWeight("");
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <CardTitle>Body weight (kg)</CardTitle>
            <div role="group" aria-label="Date range" className="flex gap-1 rounded-control bg-sidebar p-1">
              {ranges.map((r) => (
                <button
                  key={r.days}
                  type="button"
                  aria-pressed={rangeDays === r.days}
                  onClick={() => setRangeDays(r.days)}
                  className={cn(
                    "rounded-[9px] px-3 py-1 text-xs font-medium",
                    rangeDays === r.days ? "bg-white shadow-sm" : "text-muted hover:text-ink",
                  )}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {visible.length > 0 ? (
            <WeightChart entries={visible} />
          ) : (
            <EmptyState title="No entries in this range" description="Add a measurement to see your trend." />
          )}
        </Card>

        <Card>
          <CardTitle>Add entry</CardTitle>
          <form onSubmit={addEntry} className="mt-4 space-y-4">
            <FormField label="Date" htmlFor="entry-date">
              <input
                id="entry-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={inputClass}
                required
              />
            </FormField>
            <FormField label="Weight (kg)" htmlFor="entry-weight">
              <input
                id="entry-weight"
                type="number"
                step="0.1"
                min="20"
                max="400"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="e.g. 76.5"
                className={inputClass}
                required
              />
            </FormField>
            <Button type="submit" className="w-full">
              Save entry
            </Button>
          </form>
        </Card>
      </div>

      <Card>
        <CardTitle>History</CardTitle>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-xs text-muted">
              <tr>
                <th className="py-2 font-medium">Date</th>
                <th className="py-2 font-medium">Weight</th>
                <th className="py-2 font-medium">Waist</th>
                <th className="py-2 font-medium">Chest</th>
                <th className="py-2 font-medium">Arm</th>
                <th className="py-2" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {entries.map((e) => (
                <tr key={e.id}>
                  <td className="py-3">{formatShort(e.date)}</td>
                  <td className="py-3 font-medium">{e.weightKg} kg</td>
                  <td className="py-3">{e.waistCm ? `${e.waistCm} cm` : "–"}</td>
                  <td className="py-3">{e.chestCm ? `${e.chestCm} cm` : "–"}</td>
                  <td className="py-3">{e.armCm ? `${e.armCm} cm` : "–"}</td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      aria-label={`Delete entry from ${formatShort(e.date)}`}
                      onClick={() => setEntries((prev) => prev.filter((x) => x.id !== e.id))}
                      className="rounded-lg p-1.5 text-muted hover:text-danger"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
