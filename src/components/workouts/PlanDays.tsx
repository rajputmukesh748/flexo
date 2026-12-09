"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock } from "lucide-react";
import { ExerciseFigure } from "@/components/exercises/ExerciseFigure";
import { Badge } from "@/components/ui/Badge";
import { getExercise } from "@/data/exercises";
import { dayMinutes } from "@/lib/plans";
import { cn, formatReps, formatRest } from "@/lib/utils";
import type { PlanDay } from "@/types";

export function PlanDays({ days }: { days: PlanDay[] }) {
  const [index, setIndex] = useState(0);
  const day = days[index];

  return (
    <div>
      <div role="tablist" aria-label="Training days" className="flex gap-2 overflow-x-auto pb-1">
        {days.map((d, i) => (
          <button
            key={d.name}
            role="tab"
            aria-selected={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              "shrink-0 rounded-control border px-4 py-2 text-left transition-colors",
              i === index ? "border-primary bg-primary text-white" : "border-line bg-white hover:border-primary",
            )}
          >
            <span className="block text-sm font-semibold">{d.name}</span>
            <span className={cn("block text-xs", i === index ? "text-white/80" : "text-muted")}>{d.focus}</span>
          </button>
        ))}
      </div>

      <div className="mb-3 mt-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold">
          {day.name} <span className="font-normal text-muted">· {day.focus}</span>
        </h2>
        <span className="flex items-center gap-1.5 text-sm text-muted">
          <Clock className="size-4" aria-hidden /> ~{dayMinutes(day)} min
        </span>
      </div>

      <ol className="space-y-3">
        {day.exercises.map((item, i) => {
          const exercise = getExercise(item.exerciseId);
          if (!exercise) return null;

          return (
            <li
              key={`${item.exerciseId}-${i}`}
              className="flex flex-wrap items-center gap-4 rounded-card border border-line bg-white p-3 shadow-sm sm:flex-nowrap"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-canvas text-xs font-semibold text-muted">
                {i + 1}
              </span>

              <ExerciseFigure
                exerciseId={exercise.id}
                muscle={exercise.muscle}
                label={exercise.name}
                className="h-20 w-28 shrink-0 rounded-control bg-linear-to-br from-primary-soft to-white"
              />

              <div className="min-w-0 flex-1">
                <Link href={`/exercises/${exercise.id}`} className="font-semibold hover:text-primary">
                  {exercise.name}
                </Link>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  <Badge tone="primary">{exercise.muscle}</Badge>
                  <Badge>{exercise.equipment}</Badge>
                </div>
              </div>

              <div className="flex w-full justify-between gap-6 border-t border-line pt-3 text-sm sm:w-auto sm:border-0 sm:pt-0 sm:text-right">
                <div>
                  <p className="font-semibold">{item.sets} sets</p>
                  <p className="text-muted">{formatReps(item.repMin, item.repMax, item.timed)}</p>
                </div>
                <div>
                  <p className="font-semibold">{formatRest(item.restSeconds)}</p>
                  <p className="text-muted">rest</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
